# Days

One folder per day of the challenge. Each folder holds the analysis behind one plate:

```
dayNN-<theme>/
  dayNN.ipynb         pull → validate → transform → analyze → QA → export
  data/raw/           dated snapshots of the source data, committed when small
  data/processed/     intermediate files and caches (not committed)
  output/plate.json   the plate's data, numbers, finding and data ledger; the only file the website reads
```

Run a notebook from its own folder, after `uv sync` at the repository root:

```bash
cd days/day03-polygons
uv run jupyter nbconvert --execute --to notebook --inplace day03.ipynb
```

Every number in a plate's text is generated from its `plate.json`. Notebook outputs are stripped before
commit. Coordinates are Chicago address units (800 to the mile from State & Madison), converted with
`atlas.grid`.

| Day | Theme | Plate | Notebook | Raw files | Notes |
| --- | --- | --- | --- | --- | --- |
| 01 | Points | [I. The Doors](https://amitrm.github.io/2026-30d-maps/day01/) | [`day01-points/day01.ipynb`](day01-points/day01.ipynb) | 1 |  |
| 02 | Lines | [II. The Half-Mile Promise](https://amitrm.github.io/2026-30d-maps/day02/) | [`day02-lines/day02.ipynb`](day02-lines/day02.ipynb) | 1 |  |
| 03 | Polygons | [III. The Accessible City](https://amitrm.github.io/2026-30d-maps/day03/) | [`day03-polygons/day03.ipynb`](day03-polygons/day03.ipynb) | 1 |  |
| 04 | Clusters | [IV. Where It Keeps Happening](https://amitrm.github.io/2026-30d-maps/day04/) | [`day04-clusters/day04.ipynb`](day04-clusters/day04.ipynb) | 7 |  |
| 05 | Senses: Sight | [V. The Signal You Must See](https://amitrm.github.io/2026-30d-maps/day05/) | [`day05-sight/day05.ipynb`](day05-sight/day05.ipynb) | 6 |  |
| 06 | Vintage | [VI. Surface Lines, 1929](https://amitrm.github.io/2026-30d-maps/day06/) | [`day06-vintage/day06.ipynb`](day06-vintage/day06.ipynb) | 1 |  |
| 07 | 10 minute map | [VII. The Doors, Right Now](https://amitrm.github.io/2026-30d-maps/day07/) | [`day07-10min/day07.ipynb`](day07-10min/day07.ipynb) | 2 | [`run.sh`](day07-10min/run.sh) |
| 08 | Utopia | [VIII. Chicago, 2038](https://amitrm.github.io/2026-30d-maps/day08/) | [`day08-utopia/day08.ipynb`](day08-utopia/day08.ipynb) | 3 |  |
| 09 | Urban-rural | [IX. Where the Grid Frays](https://amitrm.github.io/2026-30d-maps/day09/) | [`day09-urban-rural/day09.ipynb`](day09-urban-rural/day09.ipynb) | – |  |
| 10 | Prompting only | [X. The Line Printer](https://amitrm.github.io/2026-30d-maps/day10/) | [`day10-prompting/day10.ipynb`](day10-prompting/day10.ipynb) | – | [`prompts.md`](day10-prompting/prompts.md) |
| 11 | Senses: Sound | [XI. What You Hear While You Wait](https://amitrm.github.io/2026-30d-maps/day11/) | [`day11-sound/day11.ipynb`](day11-sound/day11.ipynb) | 2 |  |
| 12 | Power | [XII. Who Fixes the Sidewalk](https://amitrm.github.io/2026-30d-maps/day12/) | [`day12-power/day12.ipynb`](day12-power/day12.ipynb) | 4 |  |
| 13 | Interactions | [XIII. Car or Train](https://amitrm.github.io/2026-30d-maps/day13/) | [`day13-interactions/day13.ipynb`](day13-interactions/day13.ipynb) | 2 |  |
| 14 | Borgesian map | [XIV. The Tattered Map](https://amitrm.github.io/2026-30d-maps/day14/) | [`day14-borgesian/day14.ipynb`](day14-borgesian/day14.ipynb) | 4 |  |
| 15 | Inside out | [XV. From the End of the Line](https://amitrm.github.io/2026-30d-maps/day15/) | [`day15-inside-out/day15.ipynb`](day15-inside-out/day15.ipynb) | – |  |
| 16 | Collaborative map | [XVI. Something in the Way](https://amitrm.github.io/2026-30d-maps/day16/) | [`day16-collaborative/day16.ipynb`](day16-collaborative/day16.ipynb) | 1 |  |
| 17 | Light & dark | [XVII. The 3 a.m. City](https://amitrm.github.io/2026-30d-maps/day17/) | [`day17-light-dark/day17.ipynb`](day17-light-dark/day17.ipynb) | – |  |
| 18 | NULL | [XVIII. Ghost Buses](https://amitrm.github.io/2026-30d-maps/day18/) | [`day18-null/day18.ipynb`](day18-null/day18.ipynb) | 1 |  |
| 19 | Senses: Smell | [XIX. What You Breathe While You Wait](https://amitrm.github.io/2026-30d-maps/day19/) | [`day19-smell/day19.ipynb`](day19-smell/day19.ipynb) | 1 |  |
| 20 | Hexagons | [XX. Jobs in 45 Minutes](https://amitrm.github.io/2026-30d-maps/day20/) | [`day20-hexagons/day20.ipynb`](day20-hexagons/day20.ipynb) | 2 |  |
| 21 | OpenStreetMap | [XXI. Does the Map Know the Curb?](https://amitrm.github.io/2026-30d-maps/day21/) | [`day21-osm/day21.ipynb`](day21-osm/day21.ipynb) | 1 |  |
| 22 | Projections | [XXII. The Chicago Projection](https://amitrm.github.io/2026-30d-maps/day22/) | [`day22-projections/day22.ipynb`](day22-projections/day22.ipynb) | 1 |  |
| 23 | Senses: Taste | [XXIII. The Walk Home with Groceries](https://amitrm.github.io/2026-30d-maps/day23/) | [`day23-taste/day23.ipynb`](day23-taste/day23.ipynb) | 2 |  |
| 24 | Network | [XXIV. The Network, Sitting Down](https://amitrm.github.io/2026-30d-maps/day24/) | [`day24-network/day24.ipynb`](day24-network/day24.ipynb) | – |  |
| 25 | Is this a map? | [XXV. Tree Rings](https://amitrm.github.io/2026-30d-maps/day25/) | [`day25-is-this-a-map/day25.ipynb`](day25-is-this-a-map/day25.ipynb) | 2 |  |
| 26 | Water | [XXVI. As Wide as the Walk](https://amitrm.github.io/2026-30d-maps/day26/) | [`day26-water/day26.ipynb`](day26-water/day26.ipynb) | – |  |
| 27 | New tool | [XXVII. What the Slime Mold Would Build](https://amitrm.github.io/2026-30d-maps/day27/) | [`day27-new-tool/day27.ipynb`](day27-new-tool/day27.ipynb) | – |  |
| 28 | Senses: Feeling | [XXVIII. Calm Islands](https://amitrm.github.io/2026-30d-maps/day28/) | [`day28-feeling/day28.ipynb`](day28-feeling/day28.ipynb) | 2 |  |
| 29 | Raster | [XXIX. Hot Ground, Long Walk](https://amitrm.github.io/2026-30d-maps/day29/) | [`day29-raster/day29.ipynb`](day29-raster/day29.ipynb) | 2 |  |
| 30 | Pen & paper | [XXX. Where It Began](https://amitrm.github.io/2026-30d-maps/day30/) | [`day30-pen-paper/day30.ipynb`](day30-pen-paper/day30.ipynb) | 1 |  |
