"""A slime-mold network grown on Chicago's arterial streets (Plate XXVII).

The model is the adaptive tube network of Tero et al., "Rules for Biologically Inspired Adaptive Network
Design", Science 327:439 (2010), which reproduced the Tokyo rail network from food placed at its cities.
Every street segment is a tube with a length L and a conductivity D. Each step, food sources are paired at
random, one source and one sink, and a flow I0 is pushed from one to the other through the network
(Kirchhoff's laws, flow Q = D / L * pressure difference). Tubes that carry flow thicken, the others shrink:

    dD/dt = f(|Q|) - D,    f(Q) = Q**gamma / (1 + Q**gamma)

Here each step averages f over ``pairs`` random pairs (one factorization, several right-hand sides), food is
chosen in proportion to its weight (or equally), and the network is the city's arterial streets instead of a
random mesh. Streets come from the OpenStreetMap extract (primary, secondary, tertiary, trunk and their
links), joined where they share a point, with chains of two-way points merged so every node is a corner.
"""

from __future__ import annotations

import json
import subprocess
import tempfile
from pathlib import Path

import networkx as nx
import numpy as np
import shapely
from scipy.sparse import coo_matrix, identity
from scipy.sparse.linalg import splu

from atlas.grid import miles_from_origin

ARTERIAL = 'primary,secondary,tertiary,trunk,primary_link,secondary_link,tertiary_link'

# The settings tried: the paper's typical run, the one that matched Tokyo, and one between.
SETTINGS = {'typical': (2.0, 1.8), 'tokyo': (0.2, 1.15), 'between': (1.0, 1.5)}


def _key(p) -> tuple[float, float]:
    return (round(float(p[0]), 5), round(float(p[1]), 5))


def arterial_graph(osm: Path, clip: shapely.Geometry) -> nx.Graph:
    """Arterial streets from an OSM file (needs ``osmium``), in miles from State & Madison, kept where a
    corner lies inside ``clip`` (miles), largest connected piece, two-way points merged."""
    with tempfile.TemporaryDirectory() as tmp:
        a, b = Path(tmp) / 'a.osm', Path(tmp) / 'a.geojsonseq'
        subprocess.run(['osmium', 'tags-filter', '-O', '-o', str(a), str(osm), f'w/highway={ARTERIAL}'], check=True, capture_output=True)
        subprocess.run(['osmium', 'export', '-O', '-f', 'geojsonseq', '-o', str(b), str(a)], check=True, capture_output=True)
        lines = [ln for ln in b.read_text().split('\n') if ln.strip('\x1e \r')]  # not splitlines(): it splits at \x1e too
    g = nx.Graph()
    for line in lines:
        f = json.loads(line.strip('\x1e'))
        if f['geometry']['type'] != 'LineString':
            continue
        c = np.array(f['geometry']['coordinates'])
        e, n = miles_from_origin(c[:, 1], c[:, 0])
        p = np.c_[e, n]
        pr = f['properties']
        for u, v in zip(p[:-1], p[1:]):
            ku, kv = _key(u), _key(v)
            if ku != kv:
                g.add_edge(ku, kv, L=float(np.hypot(*(v - u))), path=[list(u), list(v)], name=pr.get('name', ''), highway=pr.get('highway', ''))
    inside = shapely.contains_xy(clip, np.array([k[0] for k in g.nodes]), np.array([k[1] for k in g.nodes]))
    g = g.subgraph([k for k, i in zip(g.nodes, inside) if i]).copy()
    g = g.subgraph(max(nx.connected_components(g), key=len)).copy()
    changed = True
    while changed:
        changed = False
        for k in [k for k in list(g.nodes) if g.degree(k) == 2]:
            a, b = list(g.neighbors(k))
            if a == b or g.has_edge(a, b):
                continue
            e1, e2 = g[a][k], g[k][b]
            p1, p2 = np.array(e1['path']), np.array(e2['path'])
            if _key(p1[0]) == k:
                p1 = p1[::-1]
            if _key(p2[-1]) == k:
                p2 = p2[::-1]
            g.add_edge(a, b, L=e1['L'] + e2['L'], path=np.r_[p1, p2[1:]].tolist(), name=e1['name'] or e2['name'], highway=e1['highway'])
            g.remove_node(k)
            changed = True
    return g


class Mold:
    """The tube network on a graph: ``xy`` node positions (miles), ``edges`` index pairs, ``length`` per edge,
    ``food`` node index per food source, ``weight`` per food source."""

    def __init__(self, xy: np.ndarray, edges: np.ndarray, length: np.ndarray, food: np.ndarray, weight: np.ndarray):
        self.xy, self.edges, self.length, self.food, self.weight = xy, edges, length, food, weight
        e = edges
        self._r = np.r_[e[:, 0], e[:, 1], e[:, 0], e[:, 1]]
        self._c = np.r_[e[:, 0], e[:, 1], e[:, 1], e[:, 0]]

    def grow(self, seed: int, I0: float, gamma: float, weighted: bool = True, steps: int = 600, pairs: int = 8,
             dt: float = 0.05, keep: tuple[int, ...] = ()) -> tuple[np.ndarray, dict[int, np.ndarray]]:
        """Run the model; return the final conductivities and copies at the steps listed in ``keep``."""
        rng = np.random.default_rng(seed)
        n, m = len(self.xy), len(self.edges)
        D = 1 + rng.uniform(-0.1, 0.1, m)
        p = self.weight / self.weight.sum() if weighted else np.full(len(self.food), 1 / len(self.food))
        snaps = {}
        for t in range(steps):
            g = D / self.length
            A = coo_matrix((np.r_[g, g, -g, -g], (self._r, self._c)), (n, n)).tocsc() + 1e-9 * identity(n, format='csc')
            lu = splu(A)
            R = np.zeros((n, pairs))
            for k in range(pairs):
                s, q = rng.choice(len(self.food), 2, replace=False, p=p)
                R[self.food[s], k] += I0
                R[self.food[q], k] -= I0
            P = lu.solve(R)
            Q = np.abs(g[:, None] * (P[self.edges[:, 0]] - P[self.edges[:, 1]]))
            D = D + dt * ((Q ** gamma / (1 + Q ** gamma)).mean(1) - D)
            if t + 1 in keep:
                snaps[t + 1] = D.copy()
        return D, snaps


def kept(D: np.ndarray, share: float = 0.02) -> np.ndarray:
    """Tubes still open at the end: conductivity above ``share`` of the run's thickest tube. The rest shrink
    toward zero (a gap of several orders of magnitude), so the cut is not sensitive."""
    return D / D.max() > share


def toward(xy_a: np.ndarray, xy_b: np.ndarray, center=(0.0, 0.0), within: float = 45.0) -> np.ndarray:
    """True for segments that point at ``center`` (within ``within`` degrees of the line to it)."""
    mid = (xy_a + xy_b) / 2 - np.asarray(center)
    v = xy_b - xy_a
    cos = np.abs((v * mid).sum(1)) / np.maximum(np.hypot(*v.T) * np.hypot(*mid.T), 1e-12)
    return cos >= np.cos(np.radians(within))
