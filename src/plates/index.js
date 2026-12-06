// Registry of built plates. To publish a day: add its module + data here,
// then set "status": "published" in src/data/days.json.
//   render({ mode, variant })  'gray' | 'color'; 'plate' (print and download), or the day page's
//                              'map', 'chart' and 'inset' (with hover hooks; see the day page)
//   file, subtitle, finding    download name stem, page subtitle (also the landing page's problem
//                              statement), headline finding
//   story                      background, findings and plan paragraphs for the day page; or
//                              sections [heading, paragraphs, open?] in panel order (findings still
//                              needed: page description and the plate's findings column)
//   ledger                     [label, value, url?] rows for the Data and method section;
//                              value may be a list of [text, url] links
//   csv()                      the plotted data, offered as a download
//   page                       the day page's middle-column headings: chart { title, note, colorNote? },
//                              inset { title } (the page appends the inset's scale); without
//                              inset, the chart fills the middle column (Plate XIV)
// Story numbers are computed from each plate's data below, never typed, so the text cannot drift.
import cityBoundary from '../../reference/city-boundary.json';
import lineSequences from '../../reference/cta-line-sequences.json';
import day01Data from '../../days/day01-points/output/plate.json';
import { renderDay01 } from './day01.js';
import day02Data from '../../days/day02-lines/output/plate.json';
import { renderDay02, monthSpan, pct } from './day02.js';
import day03Data from '../../days/day03-polygons/output/plate.json';
import { renderDay03, CHART_NOTE as D3_CHART_NOTE, INSET_TITLE as D3_INSET } from './day03.js';
import day04Data from '../../days/day04-clusters/output/plate.json';
import { renderDay04, CHART_NOTE as D4_CHART_NOTE, INSET_TITLE as D4_INSET } from './day04.js';
import day05Data from '../../days/day05-sight/output/plate.json';
import { renderDay05, CHART_TITLE as D5_CHART_TITLE, CHART_NOTE as D5_CHART_NOTE, INSET_TITLE as D5_INSET } from './day05.js';
import day06Data from '../../days/day06-vintage/output/plate.json';
import { renderDay06, CHART_TITLE as D6_CHART_TITLE, CHART_NOTE as D6_CHART_NOTE, INSET_TITLE as D6_INSET } from './day06.js';
import day07Data from '../../days/day07-10min/output/plate.json';
import day08Data from '../../days/day08-utopia/output/plate.json';
import { renderDay08, CHART_NOTE as D8_CHART_NOTE, chartTitle as d8ChartTitle, insetTitle as d8InsetTitle } from './day08.js';
import day09Data from '../../days/day09-urban-rural/output/plate.json';
import { renderDay09, CHART_TITLE as D9_CHART_TITLE, CHART_NOTE as D9_CHART_NOTE, INSET_TITLE as D9_INSET, dayLong as d9Day } from './day09.js';
import day10Data from '../../days/day10-prompting/output/plate.json';
import { renderDay10, CHART_TITLE as D10_CHART_TITLE, CHART_NOTE as D10_CHART_NOTE, COLOR_NOTE as D10_COLOR_NOTE, dayLong as d10Day } from './day10.js';
import day11Data from '../../days/day11-sound/output/plate.json';
import { renderDay11, CHART_TITLE as D11_CHART_TITLE, CHART_NOTE as D11_CHART_NOTE, INSET_TITLE as D11_INSET } from './day11.js';
import day12Data from '../../days/day12-power/output/plate.json';
import { renderDay12, CHART_TITLE as D12_CHART_TITLE, CHART_NOTE as D12_CHART_NOTE, INSET_TITLE as D12_INSET } from './day12.js';
import day13Data from '../../days/day13-interactions/output/plate.json';
import { renderDay13, CHART_TITLE as D13_CHART_TITLE, INSET_TITLE as D13_INSET, hourName as d13Hour, hundreds as d13Hundreds, INSET_BANDS as D13_INSET_BANDS } from './day13.js';
import day14Data from '../../days/day14-borgesian/output/plate.json';
import { renderDay14, CHART_TITLE as D14_CHART_TITLE } from './day14.js';
import day15Data from '../../days/day15-inside-out/output/plate.json';
import { renderDay15, CHART_TITLE as D15_CHART_TITLE, CHART_NOTE as D15_CHART_NOTE, dayLong as d15Day } from './day15.js';
import day16Data from '../../days/day16-collaborative/output/plate.json';
import { renderDay16, CHART_TITLE as D16_CHART_TITLE, CHART_NOTE as D16_CHART_NOTE, blockPlace as d16Place, windowText as d16Window, reportClasses as d16Classes, MONTH_LONG as D16_MONTHS } from './day16.js';
import day17Data from '../../days/day17-light-dark/output/plate.json';
import { renderDay17, CHART_TITLE as D17_CHART_TITLE, CHART_NOTE as D17_CHART_NOTE, INSET_TITLE as D17_INSET, hourName as d17Hour, dayLong as d17Day } from './day17.js';
import day18Data from '../../days/day18-null/output/plate.json';
import { renderDay18, CHART_TITLE as D18_CHART_TITLE, chartNote as d18ChartNote, INSET_TITLE as D18_INSET, CHART_ROWS as D18_ROWS, dayShort as d18Day, monthRange as d18Range } from './day18.js';
import day19Data from '../../days/day19-smell/output/plate.json';
import { renderDay19, CHART_TITLE as D19_CHART_TITLE, CHART_NOTE as D19_CHART_NOTE, INSET_TITLE as D19_INSET, hourName as d19Hour, monthName as d19Month } from './day19.js';
import day20Data from '../../days/day20-hexagons/output/plate.json';
import { renderDay20, CHART_TITLE as D20_CHART_TITLE, CHART_NOTE as D20_CHART_NOTE, INSET_TITLE as D20_INSET, insetNote as d20InsetNote, jobsText as d20Jobs } from './day20.js';
import day21Data from '../../days/day21-osm/output/plate.json';
import day22Data from '../../days/day22-projections/output/plate.json';
import { renderDay22, CHART_TITLE as D22_CHART_TITLE, CHART_NOTE as D22_CHART_NOTE, INSET_TITLE as D22_INSET, INSET_NOTE as D22_INSET_NOTE, longDate as d22Date } from './day22.js';
import day23Data from '../../days/day23-taste/output/plate.json';
import { renderDay23, CHART_TITLE as D23_CHART_TITLE, CHART_NOTE as D23_CHART_NOTE, INSET_TITLE as D23_INSET, insetNote as d23InsetNote, areaText as d23Areas, monthYear as d23Month, longDate as d23Date } from './day23.js';
import { renderDay21, CHART_TITLE as D21_CHART_TITLE, CHART_NOTE as D21_CHART_NOTE, INSET_TITLE as D21_INSET, insetNote as d21InsetNote, longDate as d21Date } from './day21.js';
import day24Data from '../../days/day24-network/output/plate.json';
import { renderDay24, stationsOf as d24StationsOf, CHART_TITLE as D24_CHART_TITLE, CHART_NOTE as D24_CHART_NOTE, INSET_TITLE as D24_INSET, INSET_NOTE as D24_INSET_NOTE, longDate as d24Date } from './day24.js';
import day25Data from '../../days/day25-is-this-a-map/output/plate.json';
import { renderDay25, stationsOf as d25StationsOf, CHART_TITLE as D25_CHART_TITLE, CHART_NOTE as D25_CHART_NOTE, INSET_TITLE as D25_INSET, monthName as d25Month, span as d25Span } from './day25.js';
import day26Data from '../../days/day26-water/output/plate.json';
import day27Data from '../../days/day27-new-tool/output/plate.json';
import { renderDay27, streetName as d27Street, CHART_TITLE as D27_CHART_TITLE, CHART_NOTE as D27_CHART_NOTE, INSET_TITLE as D27_INSET, INSET_NOTE as D27_INSET_NOTE, longDate as d27Date } from './day27.js';
import day28Data from '../../days/day28-feeling/output/plate.json';
import { renderDay28, pc as d28Pc, pr as d28Pr, CHART_TITLE as D28_CHART_TITLE, CHART_NOTE as D28_CHART_NOTE, INSET_TITLE as D28_INSET, longDate as d28Date } from './day28.js';
import day29Data from '../../days/day29-raster/output/plate.json';
import { renderDay29, squaresOf as d29SquaresOf, CHART_TITLE as D29_CHART_TITLE, CHART_NOTE as D29_CHART_NOTE, INSET_TITLE as D29_INSET } from './day29.js';
import day30Data from '../../days/day30-pen-paper/output/plate.json';
import { renderDay30, CHART_TITLE as D30_CHART_TITLE, CHART_NOTE as D30_CHART_NOTE, INSET_TITLE as D30_INSET, INSET_NOTE as D30_INSET_NOTE, longDate as d30Date } from './day30.js';
import { renderDay26, stretchesOf as d26StretchesOf, stretchName as d26Name, CHART_TITLE as D26_CHART_TITLE, CHART_NOTE as D26_CHART_NOTE, INSET_TITLE as D26_INSET, longDate as d26Date } from './day26.js';
import { renderDay07, CHART_NOTE as D7_CHART_NOTE, chartTitle as d7ChartTitle, insetTitle as d7InsetTitle, clock as d7Clock, dayLong as d7Day, hundreds as d7Hundreds, sortOutages as d7Sort } from './day07.js';

// Grid ledger row, every map plate. South of Roosevelt the numbers are not 800 a mile (Plate XXII).
const GRID_NOTE = 'Each square is one mile, measured from State & Madison. Grid lines carry street numbers: south of Madison, 1200 S is Roosevelt, 2200 S Cermak, 3100 S 31st Street, then 800 a mile.';

// Correction of 1 December 2026 (atlas.walk): plates III, V, VII, VIII, X, XXIII and XXIV. The old values are
// as first published; the new ones come from the data.
const corrected = (was, redrawn = true) => ['Corrected', `1 December 2026. Some streets were counted at double their length, and where two streets join the same two corners their lengths were added together, so some walks came out too long. Every walk was measured again${redrawn ? ' and the plate redrawn' : '; the drawing did not change'}. ${was}`];

const csv = (rows) =>
  rows.map((r) => r.map((v) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : v)).join(',')).join('\n') + '\n';

const d1 = day01Data.summary;
const purple = day01Data.byLine.find((l) => l.line === 'Purple');
const d1Finding = day01Data.finding; // generated in the notebook from the counts

// Every CTA statement below is from the CTA pages linked in the ledger (ASAP page; releases of
// 31 Jul 2024 and 7 Aug 2026). Station counts come from the plotted data.
const d1Story = {
  background: [
    'When the Americans with Disabilities Act passed in 1990, fewer than 10 of CTA’s rail stations, about 6%, complied. CTA met the law’s “key station” requirements in December 2009, with the completion of the Brown Line Capacity Expansion Project.',
    'The map is drawn in miles from State & Madison, one square per mile, with no basemap: only the city limits, shaded, and grid lines labeled with address numbers. Stations outside the shading are in Wilmette, Evanston, Skokie, Rosemont, Oak Park, Forest Park and Cicero. Hover a station for its name and lines, or a line to show only its stations.',
  ],
  findings: [
    `In the City’s open data, ${d1.total - d1.noStepFree} of ${d1.total} ‘L’ stations are flagged accessible and ${d1.noStepFree} are not. The flag lags CTA’s own count: it still marks the Green Line’s Austin station, which reopened fully accessible in August 2026, as non-accessible.`,
    `The gaps cluster on one line. The Blue Line holds ${d1.blueNoStepFree} of the ${d1.noStepFree}, more than half of its ${d1.blueTotal} stations: 8 of 12 on the Forest Park branch, 6 of 8 in the subway from Division to LaSalle, and 5 of 13 on the branch to O’Hare, where the five stations nearest the airport are all accessible.`,
    `The Purple Line follows with ${purple.noStepFree} of ${purple.total}: six in Evanston and three shared Loop stations. No other line has more than seven.`,
  ],
  plan: [
    'In July 2018 CTA unveiled its All Stations Accessibility Program (ASAP), to make 100% of its rail stations vertically accessible by 2038. The 2024 update counted 42 non-accessible stations, averaging 75 years old, and put the cost at $4.9 billion (up from $2.1 billion in 2018), including rehabilitating or replacing all 162 existing station elevators.',
    'In August 2026, after Austin reopened, CTA reported 110 of its 146 rail stations (75%) accessible. It calls funding the biggest impediment to a fully accessible system.',
    'Phase One, fully funded at $423.5 million and due by 2027, includes Montrose, California and Racine on the Blue Line and State/Lake in the Loop. Phase Two lists Irving Park, Belmont, Pulaski, Cicero and Austin on the Blue Line, Oak Park and Ridgeland on the Green Line, and North/Clybourn on the Red Line; CTA has funding for five of those eight.',
  ],
};

const d2 = day02Data.summary;
const d2NotDrawn = day02Data.notScheduled;
const d2Top = day02Data.routes.slice(0, d2.halfRoutes);
const routeName = (r) => `${r.name} (${r.id})`;
const d2Above = d2Top.filter((r) => r.ridersBench && r.riders > r.ridersBench).map(routeName);
const fmt = (n) => Math.round(n).toLocaleString('en-US');
const list = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`);

// CTA's Frequent Network as listed on its page (24 routes by the end of 2026, #8 Halsted from December).
const FREQUENT_NETWORK = ['4', '8', '9', '12', 'J14', '20', '34', '35', '47', '49', '53', '54', '55', '60', '63', '66', '72', '74', '77', '79', '81', '82', '85', '95'];
const d2Routes = new Map(day02Data.routes.map((r) => [r.id, r]));
const d2Fn = FREQUENT_NETWORK.map((id) => d2Routes.get(id));
const d2FnShare = d2Fn.reduce((s, r) => s + r.riders, 0) / d2.riders;
const d2FnAll = d2Fn.every((r) => r.tier === 'frequent');
const d2FnPlus = day02Data.routes.filter((r) => r.tier === 'frequent' && !FREQUENT_NETWORK.includes(r.id)).map(routeName);

// Every number below is computed from the plotted data (days/day02-lines/output/plate.json); every
// CTA statement in the plan is from the CTA pages linked in the ledger.
const d2Story = {
  background: [
    'Chicago’s street grid puts a major street every half mile, and CTA runs a bus along most of them. On paper that means no one in the city is more than a quarter mile from a bus. This plate asks which of those routes actually carry the riders, and how often each bus comes.',
    'The map is drawn in miles from State & Madison, one square per mile, with no basemap. Each route is drawn on its own streets, heavier and darker where the bus comes more often at midday; where routes share a street, the most frequent shows on top. The ’L’ lines are drawn for context. The chart ranks the routes by weekday riders. Hover a route for its riders and frequency, or a row of the chart to show only that route.',
  ],
  findings: [
    `On an average weekday from ${monthSpan(day02Data.window)}, CTA buses carried ${fmt(d2.riders)} riders on ${d2.routesInData} routes. The busiest ${d2.halfRoutes} routes carried half of them; the top ten alone, led by ${list(d2Top.slice(0, 3).map(routeName))}, carried ${pct(d2.top10Share)}.`,
    `${d2.tiers.frequent.routes} routes come every 10 minutes or better at midday, and they carry ${pct(d2.tiers.frequent.share)} of riders. ${d2.tiers.basic.routes} routes come less often than every 15 minutes; together they carry ${pct(d2.tiers.basic.share)}.`,
    `Measured in a straight line, ${pct(day02Data.coverage.anyShare)} of the city lies within a quarter mile of a bus route, but only ${pct(day02Data.coverage.frequentShare)} within a quarter mile of one that comes every 10 minutes.`,
    `Weekday riders are at ${pct(d2.recovery)} of ${day02Data.benchmarkYear}. Among the busiest routes, ${list(d2Above)} now carry more riders than in ${day02Data.benchmarkYear}.`,
  ],
  plan: [
    'In March 2025 CTA launched its Frequent Network: bus routes that come every 10 minutes or better from 6 a.m. to 9 p.m. on weekdays and 9 a.m. to 9 p.m. on weekends. It reached 20 routes in December 2025. The 31st/35th (35), Fullerton (74) and Central (85) routes joined on 23 August 2026, and Halsted (8) joins in December, for 24. CTA credits the added service to funding under the Northern Illinois Transit Authority (NITA) Act, and estimates that by the end of 2026, 75% of its service area will be within a half mile of a Frequent route.',
    `In the schedule mapped here, ${d2FnAll ? 'all 24 already come' : 'the 24 come'} every 10 minutes or better at midday, and they carry ${pct(d2FnShare)} of weekday riders. ${list(d2FnPlus)} also do at midday, but are not on the network, which holds that standard all day.`,
    'Frequency is half the promise; the other half is a bus that is not stuck in traffic. In November 2023 CTA and the Chicago Department of Transportation (CDOT) published Better Streets for Buses, the City’s first citywide framework for improving streets for buses. Its Bus Priority Corridor Study, funded by an Invest in Cook grant, covers Pulaski, Western, Cottage Grove, Fullerton and 55th Street, which carry nearly 74,000 riders on an average weekday across ten routes. Updated designs are expected for public comment in 2027.',
    'In September 2026 CDOT began installing a bus lane of nearly 1.5 miles on northbound Michigan Avenue, from Roosevelt Road to Wacker Drive. CTA counts 21 routes using at least part of it, and an estimated 22,000 bus riders through the segment every weekday.',
  ],
};

// Every number below is computed from the plotted data (days/day03-polygons/output/plate.json);
// CTA statements are from the ASAP page and the Austin release linked in the ledger.
const d3 = day03Data.summary;
const d3Sens = day03Data.sensitivity;
const d3Line = new Map(day03Data.byLine.map((l) => [l.line, l]));
const d3Blue = d3Line.get('Blue');
const d3Top = [...day03Data.stations].sort((a, b) => b.nearNonAccessible - a.nearNonAccessible).slice(0, 10);
const d3Name = (s) => `${s.short} (${s.lines.join('/')})`;
const hundreds = (n) => fmt(Math.round(n / 100) * 100);
const thousands = (n) => fmt(Math.round(n / 1000) * 1000);
const miles1 = (v) => v.toFixed(2).replace(/0$/, '');
const mi2 = (v) => `${v.toFixed(2)} mile`;
// ASAP Phase One and Phase Two stations, as listed on CTA's ASAP page
const D3_PHASES = new Set(['Montrose (Blue)', 'California (Blue)', 'Racine (Blue)', 'State/Lake', 'Irving Park (Blue)', 'Belmont (Blue)', 'Pulaski (Blue)', 'Cicero (Blue)', 'Austin (Blue)', 'Oak Park (Green)', 'Ridgeland (Green)', 'North/Clybourn (Red)']);
const d3InPhase = (s) => D3_PHASES.has(d3Name(s)) || D3_PHASES.has(s.short);
const d3Unphased = d3Top.filter((s) => !d3InPhase(s));
const d3Phase2 = d3Top.filter((s) => d3InPhase(s) && !day03Data.phaseOne.includes(s.short));
const d3Net = day03Data.network;
const d3RedNorth = ['Morse', 'Jarvis', 'Sheridan'].reduce((n, k) => n + day03Data.stations.find((s) => s.short === k && s.lines.includes('Red')).nearNonAccessible, 0);
const d3Slow = d3Sens['ten minutes at 0.8 m/s'];
// Shares said in words where they are close to a simple fraction, else as a percentage.
const share = (v) => {
  const words = [[1 / 4, 'a quarter'], [1 / 3, 'one in three'], [1 / 2, 'half'], [2 / 3, 'two in three'], [3 / 4, 'three in four']];
  const [f, w] = words.find(([f]) => Math.abs(v - f) < 0.02) ?? [];
  if (!w) return pct(v);
  return Math.abs(v - f) < 0.007 ? w : v < f ? `nearly ${w}` : `just over ${w}`;
};
const walkMi = (v) => (Math.abs(v - 0.75) < 0.05 ? 'about three-quarters of a mile' : `${miles1(v)} mile`);
const d3Story = {
  background: [
    `The usual way to judge transit access is to count how many people live within a half mile of a station. By that measure, ${pct(d3.crowNearShare)} of Chicagoans live close to the ‘L’. But the count treats every station as equal, and they are not. At ${day01Data.summary.noStepFree} of ${day01Data.summary.total} ‘L’ stations, at least one platform can be reached only by stairs. For a wheelchair user, a parent with a stroller or an older rider who cannot manage stairs, such a station is not really an option. A vertically accessible station has an elevator or ramp from the street to every platform.`,
    `This map corrects the count in two ways. First, it walks the half mile instead of drawing a circle: distance runs along OpenStreetMap’s streets and paths, around blocks, and across the river, expressways and rail lines only where there is a way over or under. Circles would claim ${pct(d3.crowNearShare)} of residents; walking gives ${pct(d3.nearShare)}. Second, it walks the half mile again on a step-free copy of the network, to accessible stations only. The copy drops ${fmt(d3Net.stairs)} mapped stair segments and keeps the ${d3Net.elevators} mapped elevators and every ramp. That leaves ${pct(d3.nearAccessibleShare)}.`,
    'The map is drawn in miles from State & Madison, one square per mile, with no basemap. Solid tone is a step-free half-mile walk to an accessible station; hatching is a half-mile walk that reaches non-accessible stations only. Hover a station or its walkshed for the residents it serves, or a line in the chart to shade its stations’ walksheds.',
  ],
  findings: [
    `About ${thousands(d3.nearNonAccessible)} people live near the non-accessible ‘L’ stations. For half of them, the closest accessible station is ${walkMi(d3.nonAccessibleMedianWalkMi)} or more away. For ${share(d3.nonAccessibleBeyondMileShare)} of them, it is more than a mile.`,
    `${pct(d3Blue.nearNonAccessible / d3.nearNonAccessible)} of these people living near the non-accessible stations live along the Blue Line. The biggest group, ${thousands(day03Data.inset.residents)} people, lives along Milwaukee Avenue in West Town and Wicker Park, near the Division, Chicago and Damen stations. Another ${thousands(d3RedNorth)} live in Rogers Park and Uptown, near the Morse, Jarvis and Sheridan stations on the Red Line.`,
    'Counting everyone who lives near a station makes the ‘L’ look easier to reach than it is, most of all for people who need an elevator or a ramp.',
  ],
  gap: [
    `The American Community Survey counts about ${thousands(d3.ambulatory)} Chicagoans with serious difficulty walking or climbing stairs. About ${thousands(d3.ambulatoryNear)} live within a half-mile walk of the ‘L’, and about ${hundreds(d3.ambulatoryNonAccessible)} of them near non-accessible stations only, ${hundreds(d3.ambulatoryNonAccessibleOver65)} of those aged 65 or older. These are estimates: tract counts spread over blocks by population.`,
    `Half a mile is about ten minutes at an average walking pace. At 0.8 m/s, slower than the 3 feet per second (0.9 m/s) that U.S. signal timing allows for slower pedestrians, ten minutes covers 480 m: ${pct(d3Slow.nearShare)} of Chicagoans live that close to a station, and ${pct(d3Slow.nearAccessibleShare)} that close to an accessible one.`,
  ],
  limits: [
    'The map measures the gap; it does not close it.',
    `It cannot see broken elevators, missing curb ramps or bad sidewalks, so ${pct(d3.nearAccessibleShare)} is a best case: an accessible station is accessible only while its elevators run.`,
    'It covers the ‘L’ only, not buses.',
  ],
  plan: [
    `Where the gap is points to the stations that would help the most people. CTA’s All Stations Accessibility Program (ASAP) aims to make every rail station vertically accessible by 2038. Phase One, fully funded at $423.5 million and due by 2027, includes Montrose, California and Racine on the Blue Line and State/Lake in the Loop. On this network it would bring the residents near non-accessible stations only from ${thousands(d3.nearNonAccessible)} to ${thousands(d3Sens['ASAP Phase One done'].nearNonAccessible)}.`,
    `Of the ten non-accessible stations whose walksheds hold the most such residents, ${list(d3Phase2.map((s) => s.short))} are in Phase Two, which CTA reports as 45% funded and projected for 2028. ${list(d3Unphased.map((s) => s.short))} are in neither of the first two phases; CTA has no funding yet for Phases Three and Four.`,
    `The City’s data still flags Austin (Green), reopened fully accessible in August 2026, as non-accessible. Counted as accessible, it would put ${hundreds(d3.nearNonAccessible - d3Sens['Austin (Green) as accessible'].nearNonAccessible)} more residents within a step-free walk of an accessible station.`,
  ],
};
d3Story.sections = [['Background', d3Story.background], ['Findings', d3Story.findings, true], ['Who lives in the gap', d3Story.gap], ['What the map cannot see', d3Story.limits], ['The plan', d3Story.plan]];

// Every number below is computed from the plotted data (days/day04-clusters/output/plate.json); CDOT
// statements are from its Chicago Traffic Crashes Annual Report (Fall 2025), linked in the ledger.
const CDOT_REPORT = day04Data.sources.report;
const d4 = day04Data.summary;
const d4Top = day04Data.clusters.slice(0, 10);
const d4Place = (c) => `${c.name} in ${c.community}`;
const d4Off = d4Top.filter((c) => !c.onHin).map(d4Place);
const d4First = day04Data.clusters[0];
const words = (n) => (n < 10 ? ['None', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'][n] : String(n));
const titleCase = (str) => str.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
const d4Story = {
  background: [
    'Every bus or train trip starts and ends on foot. This map shows where that walk, or a ride on a bike, ended in a death or a serious injury on a Chicago street from 2021 to 2025, and where those places bunch together.',
    `The map is drawn in miles from State & Madison, one square per mile, with no basemap. Each dot is one person: large dots were killed, small dots seriously injured. The dark bands with a pencil edge are clusters: places where the dots are packed much closer together than around them, drawn along the streets that join them. A cluster is kept only if it still shows up when the analysis is rerun on random samples of the data. The pale bands are the City’s High Injury Network, about 100 miles of major streets. Hover a cluster, or a row of the chart, for its numbers.`,
  ],
  findings: [
    `Of the ${fmt(d4.killed)} people who died, ${d4.walkKilled} were walking and ${d4.bikeKilled} were on a bike.`,
    `The largest cluster, along ${titleCase(D4_INSET).replace(', ', ' in ')}, holds ${d4First.people} people; ${d4First.killed} of them were killed.`,
    `${words(d4.top10OnHin)} of the ten largest clusters lie on the City’s High Injury Network. ${list(d4Off)} do not.`,
    `${share(d4.walkNearStop).replace(/^./, (c) => c.toUpperCase())} of the people hurt while walking were within 100 feet of a CTA bus stop. Only ${pct(d4.streetNearStop)} of the city’s streets are that close to one.`,
  ],
  how: [
    `${share(d4.night).replace(/^./, (c) => c.toUpperCase())} were hurt after dark. For ${pct(d4.hitRun)}, the driver who hit them drove away.`,
    `Of the people hurt while walking, ${pct(d4.walk65)} were 65 or older. CDOT reports that Chicagoans over 70 are killed or seriously hurt while walking at the highest rate of any age group.`,
    'CDOT’s review of 2024 found that 38% of the people killed while walking were struck in a crosswalk, and 44% were hit less than a mile from home.',
  ],
  limits: [
    'The map counts people; it does not measure risk. The City has no street-by-street counts of people walking or biking, so a busy street can hold many dots and still be safer per trip than a quiet one.',
    'It shows only crashes reported to the Chicago Police on city streets, not on expressways.',
    `Police set the injury at the scene, and the record is not always updated. ${d4.deathsCodedSerious} of the deaths here are still recorded as serious injuries, so the map takes deaths from CDOT’s reviewed Vision Zero list instead.`,
  ],
  plan: [
    'In 2025 CDOT named a High Injury Network: the 100 miles of major streets with the highest crash scores from 2022 to 2024, with more weight on deaths, serious injuries and people walking or biking. CDOT will use it to guide which projects it chooses and how they are designed.',
    `The network is 10% of the city’s major street miles. Of the people on this map who were hurt on a major street, ${pct(d4.onHinOfMajor)} were on the network. CDOT notes that 44% of its miles are state roads, run by IDOT.`,
    'CDOT’s toolbox includes bus boarding islands, curb bump-outs, pedestrian refuge islands, raised crosswalks and left-turn traffic calming. In Austin, Garfield Park and North Lawndale, where CDOT has added safety improvements since its 2019 West Side Vision Zero plan, the number of people killed or seriously hurt fell 39% from 2021 to 2024, more than twice the citywide drop of 18.5%.',
  ],
};
d4Story.sections = [['Background', d4Story.background], ['Findings', d4Story.findings, true], ['When and how', d4Story.how], ['What the map cannot see', d4Story.limits], ['The plan', d4Story.plan]];

// Every number below is computed from the plotted data (days/day05-sight/output/plate.json). Court
// terms are from the Remedial Plan Order (Dkt. 365, 29 May 2025); counts of APS and of signalized
// intersections from CDOT's June 2026 Semi-Annual Report and ChicagoAPS.org; compliance from the
// court monitor's Plan Year 1 report. All are linked in the ledger.
const d5 = day05Data.summary;
const d5Src = day05Data.sources;
const d5Date = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
const d5Thousands = (n) => fmt(Math.round(n / 1000) * 1000);
const d5Mile = (m) => {
  const mi = m / 1609.344;
  return Math.abs(mi - 1) < 0.05 ? 'about a mile' : Math.abs(mi - 0.5) < 0.05 ? 'about half a mile' : `${mi.toFixed(1)} miles`;
};
const d5Min = d5.order.minimums;
const d5Story = {
  background: [
    'A walk sign only helps if you can see it. An accessible pedestrian signal (APS) also tells you when to cross out loud, and with an arrow on the push button that vibrates. A person who is blind or has low vision can then cross with the walk sign, not by guessing.',
    'In 2023 a federal court ruled that Chicago’s lack of these signals breaks the Americans with Disabilities Act. In 2025 it ordered the City to add them across the city.',
    `The map is drawn in miles from State & Madison, one square per mile, with no basemap. Each small dot is a signalized crossing where you must see the walk sign; a large dot has an APS. The pale squares are ‘L’ stations, filled where the station is vertically accessible. One block is the court order’s 1/8 mile, walked. Hover a large dot or a station for its details, or a row of the chart to show only that line.`,
  ],
  findings: [
    `At ${fmt(d5.seenOnly)} of the ${fmt(d5.signals)} signalized crossings mapped here, you must see the signal to know when to walk. The City lists ${d5.listedNow} crossings with an APS, about ${pct(d5.listedNow / d5.cdot.signals)} of its ${fmt(d5.cdot.signals)}.`,
    `Of the ${d5.stations} ‘L’ stations in the city, ${d5.stationsAps} have a crossing with an APS within one block. ${d5.accessibleSeenOnly} of the ${d5.accessible} vertically accessible stations do not: the elevator reaches the platform, but at the corner you must see the signal.`,
    `About ${d5Thousands(d5.vision)} Chicagoans have a vision difficulty. ${pct(d5.visionFarShare)} of them live more than a block’s walk from a crossing with an APS. Half live ${d5Mile(d5.visionMedianM)} or more from one.`,
    `The court put crossings within one block of transit first. There are ${fmt(d5.priority)} of them here, and ${pct(d5.priorityAps / d5.priority)} have an APS. Elsewhere, ${pct(d5.otherAps / d5.other)} do.`,
  ],
  why: [
    'Without an APS, a person who cannot see the signal listens for the traffic beside them to start moving, and crosses with it. That works at a busy, simple corner. It fails where traffic is light, where the walk sign comes on a few seconds before the cars move, and where every car stops at once so people can cross in all directions.',
    'The court’s order names those places. The City must first add APS where all traffic stops for people on foot, at mid-block crossings, at T-shaped corners and where three or more streets meet.',
  ],
  limits: [
    `An APS that is installed is not always one that works as it should. The court’s monitor inspected ${d5.monitor.inspected} of them in the first year and found none in full compliance with the national standard for traffic signals; many had problems with where the button was, how it sounded or how it was kept up.`,
    `The City has no open list of its signals, so the map takes them from OpenStreetMap: ${fmt(d5.signals)}, against CDOT’s count of ${fmt(d5.cdot.signals)}.`,
    'The map does not show where the push button stands, whether the curb ramp lines up with the crosswalk, or how a station’s entrance meets the street. One block is measured from the station’s mapped point, so stations in an expressway median can show no crossing within a block.',
    'The number of people with a vision difficulty is a Census survey estimate, spread over blocks by population.',
  ],
  plan: [
    `The court’s order of ${d5Date(d5.order.entered)} requires APS at about ${pct(d5.order.phase1)} of signalized crossings with walk signals by the end of ${d5.order.phase1By}, and at all of them by the end of ${d5.order.allBy}. The yearly minimum rises from ${d5Min[0]} crossings in the first year to ${d5Min.at(-1)} in the last three.`,
    `In the first year the City added ${d5.cdot.year1}, ${d5.cdot.year1 - d5Min[0]} more than required. At that pace, reaching ${pct(d5.order.phase1)} would take about ${Math.round(d5.yearsAtYear1Pace)} years; the order requires the pace to reach about ${Math.round(d5Min.at(-1) / d5.cdot.year1)} times as many a year.`,
    'Anyone can ask for an APS at a crossing on ChicagoAPS.org. The City must answer within six months, and install it within a year where it can.',
  ],
};
d5Story.sections = [['Background', d5Story.background], ['Findings', d5Story.findings, true], ['Why it matters', d5Story.why], ['What the map cannot see', d5Story.limits], ['The plan', d5Story.plan]];

// Every number below is computed from the plotted data (days/day06-vintage/output/plate.json). CTA
// statements (accessible buses; the 1947 takeover and the last streetcar; the CSL's "a number of bus
// lines") are from the CTA pages linked in the ledger; the CSL's 1914 founding from WBEZ, also linked.
const d6 = day06Data.summary;
const d6Ring = (from) => day06Data.rings.find((r) => r.from === from);
const d6Far = day06Data.rings.filter((r) => r.from >= 10);
const d6FarShare = d6Far.reduce((n, r) => n + r.both, 0) / d6Far.reduce((n, r) => n + r.both + r.new, 0);
const d6Names = (rows, n) => list(rows.slice(0, n).map((r) => r.name));
const d6Qa = day06Data.qaRight;
const d6Story = {
  background: [
    'The Chicago Surface Lines (CSL) ran the city’s streetcars, and a number of bus lines, from 1914, when the street railways merged into one company, until 1 October 1947, when the new Chicago Transit Authority (CTA) took it over. The last streetcar ran on 21 June 1958.',
    'In 1929 the CSL printed a system map of its network, in red over the street grid. That map, now in the public domain, is the source here: 1929 is the date of the map, not of the network. This plate lays it over today’s CTA bus routes, street by street.',
    'The map is drawn in miles from State & Madison, one square per mile, with no basemap. The wide band is the CSL network as its 1929 map shows it; the thin line is a CTA bus today. Where the line runs in the band, the route stayed. A band alone is a CSL line with no CTA bus today; a line alone is a CTA bus on a street the map shows no CSL line on. Hover a street for its name, or a bar of the charts to show only that kind of street.',
  ],
  findings: [
    `${pct(d6.stillServed)} of the street-miles of the CSL network on its 1929 map still carry a CTA bus.`,
    `${pct(d6.onA1929Line)} of CTA bus street-miles today run on a CSL line. Most of the rest fill in between the CSL lines: only ${pct(d6.beyondShare)} lie more than half a mile from one.`,
    `The overlap is closest to the Loop and fades with distance: ${pct(d6Ring(2).onA1929Line)} of CTA bus miles between 2 and 4 miles from State & Madison run on a CSL line, and ${pct(d6FarShare)} beyond 10 miles.`,
    `The longest CTA bus streets with no CSL line include ${d6Names(day06Data.topNew, 5)}. The longest CSL lines with no CTA bus today include ${d6Names(day06Data.topOld, 3)}.`,
  ],
  ride: [
    'The CSL map shows where a rider could go; it says nothing about who could get on. CTA’s entire bus fleet has been accessible to people with disabilities since 2005, with a ramp at the front door of every bus.',
    'Where the route stayed, the same street now has a bus with a ramp.',
  ],
  limits: [
    `The 1929 map is the CSL’s own system map, drawn for riders, not an engineering plan, and it shows the network in that one year. It was read off the scan street by street; a check by eye of 80 random streets found ${d6Qa.only1929} of ${d6Qa.of} “CSL only” and ${d6Qa.todayOnly} of ${d6Qa.of} “CTA only” streets right. Where a line was drawn a little off its street, the next street can take it.`,
    `The plate counts streets, not service: a bus every 8 minutes and one every 30 count the same. ${Math.round(d6.offSheetMiles)} miles of city streets around O’Hare lie off the 1929 map and are left out.`,
  ],
};
d6Story.sections = [['Background', d6Story.background], ['Findings', d6Story.findings, true], ['The ride, then and now', d6Story.ride], ['What the map cannot see', d6Story.limits]];

// Day 07: every number and name below comes from the moment of the pull (plate.json), so the text
// holds for whatever the ten-minute run finds. CTA statements: ASAP page and the 2024 update (as Plate I).
const d7 = day07Data.summary;
const d7Run = day07Data.run;
const d7At = `${d7Clock(d7Run.pulledAt)} on ${d7Day(d7Run.pulledAt)}`;
const d7Out = d7Sort(day07Data.outages);
const d7Cut = d7Out.filter((o) => o.scope === 'station');
const d7Part = d7Out.filter((o) => o.scope === 'platform');
const d7Word = (n) => ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][n] ?? String(n);
const d7Oldest = [...day07Data.outages].sort((a, b) => b.ageHours - a.ageHours)[0];
const d7Today = day07Data.outages.filter((o) => o.start.slice(0, 10) === d7Run.pulledAt.slice(0, 10)).length;
const d7Story = {
  background: [
    'CTA counts a station as accessible when an elevator or ramp reaches every platform from the street (Plate I). That holds only while the elevators run. When one stops, CTA posts a customer alert that names the station and, in words, the elevator: the street elevator, or the platform it serves.',
    `This plate is the challenge’s ten-minute map. Everything that does not change by the minute was prepared beforehand: the map template, the platforms of every station, the step-free walk network and Plate III’s walksheds. The ten minutes held one pull of CTA’s alerts, at ${d7At}, the analysis and the map. It shows that moment only.`,
    'A full ring marks an accessible station with no working elevator to any train; a half ring, one with a platform out. Hover a station or a row for the elevator, how long it has been out and the residents it affects.',
  ],
  findings: [
    day07Data.finding,
    d7Cut.length
      ? `${d7Word(d7Cut.length)[0].toUpperCase() + d7Word(d7Cut.length).slice(1)} ${d7Cut.length === 1 ? 'station' : 'stations'} had no step-free way to any train: ${list(d7Cut.map((o) => o.short))}. Around them, about ${d7Hundreds(d7.lost)} residents lost the step-free half-mile walk to the ‘L’ that Plate III counts${d7Cut.filter((o) => o.inCity).length > 1 ? ` (${list(d7Cut.filter((o) => o.inCity).map((o) => `${o.short} about ${d7Hundreds(o.lost)}`))})` : ''}. About ${d7Hundreds(d7.lostAmbulatory)} of them have difficulty walking, by the Census estimate.`
      : 'No station had lost every step-free way to a train.',
    d7Part.length
      ? `At ${list(d7Part.map((o) => o.short))}, one platform was out, so a rider could go step-free in one direction only.${d7.oneDirection ? ` For about ${d7Hundreds(d7.oneDirection)} residents that station was the only accessible one within a step-free half mile.` : ''}`
      : '',
    `The oldest outage, at ${d7Oldest.short}, began on ${d7Day(d7Oldest.start)}, ${Math.round(d7Oldest.ageHours / 24)} days before the pull. ${d7Word(d7Today)[0].toUpperCase() + d7Word(d7Today).slice(1)} of the ${d7Word(d7.elevators)} elevators had gone out that same day.`,
  ].filter(Boolean),
  plan: [
    'ASAP, CTA’s All Stations Accessibility Program, aims to make every rail station vertically accessible by 2038. Its 2024 update includes rehabilitating or replacing all 162 existing station elevators.',
    ...(day07Data.outages.some((o) => o.estimatedReturn)
      ? [`CTA gave an estimated return for ${list(day07Data.outages.filter((o) => o.estimatedReturn).map((o) => `${o.short} (${d7Day(o.estimatedReturn + 'T12:00')}${o.reason ? `, ${o.reason}` : ''})`))}. For the others, its alerts said crews were assessing the repair time.`]
      : []),
  ],
};

// Day 08: every number below comes from days/day08-utopia/output/plate.json. CTA statements: the ASAP
// page, the 2024 Strategic Plan (Table 5), the Austin and Racine releases and the RLE FAQ (ledger).
const d8 = day08Data.summary;
const d8Step = new Map(day08Data.steps.map((s) => [s.key, s]));
const d8Dated = ['P1', 'P2f', 'RLE'].map((k) => d8Step.get(k));
const d8Undated = day08Data.stations.filter((s) => ['P2u', 'P3', 'P4', 'RPM'].includes(s.phase));
const d8Rle = day08Data.stations.filter((s) => s.phase === 'RLE');
const d8Top = [...day08Data.stations].filter((s) => s.phase !== 'today' && s.inCity).sort((a, b) => b.gain - a.gain).slice(0, 5);
const d8Name = (s) => `${s.short} (${s.lines.join('/')})`;
const d8Story = {
  background: [
    `In 2018 CTA set out to make every ‘L’ station vertically accessible by 2038: an elevator or ramp from the street to every platform. Today 110 of its 146 are, by CTA’s count of August 2026, and the Red Line is being extended four stations south to 130th Street, all of them accessible, to open in 2030. This plate draws the city that promise describes.`,
    `It starts from Plate III’s step-free half-mile walk to an accessible station and makes the remaining stations accessible in the order of CTA’s plan, rerunning the walk after each step. The walk becomes land: solid where it exists today, stippled where a step is funded and dated, hatched where it is promised without a date or without money. The rest of the city is sea, with a line for every eighth of a mile farther to walk.`,
    'The map is drawn in miles from State & Madison, one square per mile. Hover a station for its phase and the residents it adds, or a step in the chart to show its stations.',
  ],
  findings: [
    day08Data.finding,
    `The dated steps, Phase One in 2027, the funded half of Phase Two in 2028 and the Red Line Extension in 2030, add about ${thousands(d8.datedGain)} residents. The other ${thousands(d8.noDateGain)} depend on ${d8Undated.length} stations with no date or no money: three in Phase Two, all of Phases Three and Four, and ten Red and Purple stations on the far North Side and in Evanston.`,
    `The stations that would add the most residents are ${d8Top.slice(0, -1).map((s) => `${d8Name(s)}, about ${hundreds(s.gain)}`).join('; ')}; and ${d8Name(d8Top.at(-1))}, about ${hundreds(d8Top.at(-1).gain)}. The largest area with no date lies along the Blue Line subway, with about ${hundreds(day08Data.inset.residents)} residents.`,
    `The Red Line Extension adds about ${hundreds(d8.rleGain)} residents within a step-free half mile of its four stations. CTA plans bus connections and a park and ride at each of them.`,
    `Accessible doors do not shorten the walk. In 2038, ${pct(d8.beyondShare)} of Chicagoans would still live more than a half-mile step-free walk from a station, and ${pct(1 - d8.withinMileShare)} more than a mile.`,
  ],
  promise: [
    'CTA’s All Stations Accessibility Program (ASAP) counted 42 non-accessible stations in its 2024 update and put the cost at $4.9 billion. Its Table 5 assigns each to a phase. Since then Racine (Blue) reopened accessible in October 2025 and Austin (Green) in August 2026, leaving 36.',
    'Phase One is fully funded at $423.5 million and due by 2027: Montrose and California on the Blue Line, and State/Lake, closed since January 2026 for a rebuild led by the Chicago Department of Transportation and scheduled to reopen in 2029, so the plate dates it 2029. Phase Two is projected for 2028 and 45% funded: Irving Park, Belmont and Pulaski on the Blue Line and Oak Park and Ridgeland on the Green Line are funded; Cicero, Austin (Blue) and North/Clybourn are not.',
    'Phases Three and Four have no money and no date: the Blue Line subway from Division to LaSalle, the rest of the Forest Park branch, Damen on the O’Hare branch, Monroe and Harrison on the Red Line, and Adams/Wabash and LaSalle/Van Buren on the Loop. Ten Red and Purple stations wait for a future phase of the Red and Purple Modernization program. CTA calls funding the biggest impediment to a fully accessible system.',
  ],
  limits: [
    `The city of 2038 is drawn with the people of 2020 and today’s sidewalks. OpenStreetMap does not record every missing curb ramp or broken sidewalk, so the step-free walk is an upper bound. The new stations sit where the extension’s mapped alignment crosses their streets; the entrances may differ by a block.`,
    'The order of the undated steps is CTA’s table order. It changes how the gain is split between steps, not the total. Elevators break: Plate VII shows what one afternoon of outages takes away.',
  ],
};
d8Story.sections = [['Background', d8Story.background], ['Findings', d8Story.findings, true], ['The promise, dated', d8Story.promise], ['What the map cannot see', d8Story.limits]];

// Every number below is computed from the plotted data (days/day09-urban-rural/output/plate.json).
const d10 = day10Data.summary;
const d10Addr = (m) => (m >= 0 ? m * 800 : m >= -1 ? m * 1200 : -1200 + (m + 1) * 800);
const d10Walk = Math.round(day10Data.walkM / (day10Data.speedFtS * 0.3048) / 60);
const d10Side = (f) => day10Data.sides.reduce((a, b) => (f(b.over15, a.over15) ? b : a));
const d10Hi = d10Side((a, b) => a > b), d10Lo = d10Side((a, b) => a < b);
const d10Far = day10Data.sides.filter((s) => s.side.startsWith('Far')).map((s) => s.over15);
const d10Story = {
  sections: [
    ['Background', [
      'The theme for Day 10 asks for a map made from start to finish in a chat window or on the command line. This one was. The data, the analysis and the plate all came out of one command-line session with an AI assistant, and the prompts are published with the notebook.',
      'The look comes from the command line’s ancestor. In 1963, at a training session at Northwestern University in Evanston, Howard Fisher saw some of the first maps drawn by computer and set out to make better ones. With the programmer Betty Benson he built SYMAP, which printed maps on a line printer. Each character filled one cell, and darker places were struck two or four times, one character over another. Fisher took the work to Harvard, where he founded the Laboratory for Computer Graphics in 1965.',
      `Here each character is one city block, an eighth of a mile on Chicago’s address grid, so eight characters make a mile. Each block prints the minutes until a rider who cannot take the stairs is moving at 9 p.m. on a weekday. That is the step-free walk to the best bus, or to a train at an accessible station, within four blocks, plus the wait for it.`,
    ]],
    ['Findings', [
      day10Data.finding,
      `About ${thousands(d10.over15)} residents need more than 15 minutes, about ${thousands(d10.over15Amb)} of them with a difficulty walking. About ${thousands(d10.none)} have no bus or accessible train within four blocks at all.`,
      `At this hour the bus carries the city. A train at an accessible station is the quickest ride for only ${pct(d10.trainBest / d10.residents)} of residents. The pale lines on the map are the bus streets, most of them half a mile apart. The blocks between them print darker, because four blocks at 3 feet a second take about ${d10Walk} minutes.`,
      `The wait grows toward the edges of the city. On the three Far sides, ${pct(Math.min(...d10Far))} to ${pct(Math.max(...d10Far))} of residents need more than 15 minutes. On the ${d10Lo.side}, near the center, it is ${pct(d10Lo.over15)}.`,
    ], true],
    ['How the minutes are counted', [
      `The schedule is CTA’s for ${d10Day(day10Data.serviceDay)}, the challenge’s Day 10, with departures between 8:30 and 9:30 p.m. Every CTA bus route counts, and trains count only at accessible stations.`,
      'The walk follows the street and sidewalk network in OpenStreetMap with stairs taken out, from the center of each block to the nearest stop of each route. It is timed at 3 feet a second, the speed the federal traffic manual uses to time a whole crossing at a signal. Its usual walking speed is 3.5 feet a second.',
      'The wait is half the time between buses or trains at that stop, for a rider who arrives without checking the schedule. Each block keeps the route with the least walk plus wait.',
    ]],
    ['What the map cannot see', [
      'These are scheduled times, not real arrivals. A bus that never comes still counts.',
      'Every CTA bus is accessible, but the stop itself is not checked: a missing curb ramp, a snowbank or a broken sidewalk can still stop a rider.',
      'Three feet a second is a planning number. Many wheelchair users move faster, and many people with walkers or canes move slower.',
      'The wait counts one direction, at the nearest stop of each route. A rider headed the other way may wait longer.',
      'Where OpenStreetMap is missing a step-free link, a block near a stop can print as if nothing were within reach.',
    ]],
  ],
};
d10Story.findings = d10Story.sections[1][1];

// Day 11: every number below comes from days/day11-sound/output/plate.json. External facts: the BTS
// documentation (model), the CDA Midway report (monitors), EPA's 1974 levels document (70 dB), FAA
// Part 150 and HUD 24 CFR 51 (65 dB DNL), chicago-l.org (Orange Line on freight rights-of-way) and
// Phan & Jones 2017 (inside the train).
const d11 = day11Data.summary;
const d11St = day11Data.stations;
const d11Top = [...d11St].sort((a, b) => b.db - a.db);
const d11Find = (short, line) => d11St.find((s) => s.short === short && s.lines.includes(line));
const d11Mon = [...day11Data.monitors].filter((m) => m.measured != null).sort((a, b) => b.measured - a.measured)[0];
const d11Db = (v) => `${Math.round(v)} dB`;
const d11LoudNot = d11Top.filter((s) => s.db >= 65 && !s.ada);
const d11List = (a) => `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`;
const d11Story = {
  sections: [
    ['Background', [
      'Every ‘L’ platform and bus stop sits somewhere in the noise the city’s own systems make: expressway traffic, the ‘L’, freight trains, aircraft. A rider waiting there cannot move away from it. Plate V counted the crossings with an audible signal for riders who cannot see the walk sign; this plate maps the noise such sounds have to be heard over.',
      'The noise is a model, not a recording. The Bureau of Transportation Statistics’ National Transportation Noise Map estimates the average sound over a whole day from traffic counts on roads, rail timetables (the ‘L’ included) and flights, on squares 30 meters wide. Sound is measured in decibels: every 10 more is ten times the sound energy.',
      'Each dot is one city block, an eighth of a mile, and its area grows with the decibels above 45. Each station gets a ring for every 5 dB above 50 at its loudest platform; a filled center means the station is accessible. Hover a station for its level and loudest source, or a line in the chart to show only its stations.',
    ]],
    ['Findings', [
      day11Data.finding,
      `The two loudest stations are ${d11Top[0].short} (${d11Db(d11Top[0].db)}) and ${d11Top[1].short} (${d11Db(d11Top[1].db)}) on the Orange Line, which runs mostly along freight railroad rights-of-way. Next come the South Side Green Line and the Red Line in the Dan Ryan. ${d11.stationsEpa} stations reach 70 dB or more.`,
      `${d11.stationsLoudAccessible} of the ${d11.stationsLoud} are accessible, about the same share as across the city (${d11.stationsAccessible} of ${d11.stations}). The ${d11LoudNot.length} that are not are all on the Blue Line, in expressway medians: ${d11List(d11LoudNot.map((s) => s.short))}.`,
      `Away from the ‘L’ the city is quieter. ${fmt(d11.busLoud)} of ${fmt(d11.bus)} CTA bus stops (${pct(d11.busLoudShare, 1)}) and about ${thousands(d11.residentsLoud)} residents (${pct(d11.residentsBands['65'], 1)}) sit at 65 dB or more. For most of those residents, trains are the loudest source.`,
    ], true],
    ['How loud is loud', [
      'Federal rules draw a line at 65 dB. The FAA treats homes as compatible with aircraft noise below 65 dB, and HUD calls sites above 65 dB “normally unacceptable” for new housing. Both use the day-night average, which adds 10 dB to sound at night; the plate’s 24-hour average does not, so 65 here is the gentler test.',
      `In 1974 the EPA named 70 dB, averaged over a day, as the level that protects hearing over a lifetime. ${d11.stationsEpa} stations reach it. That describes the place across a whole day, not a rider’s few minutes on the platform.`,
    ]],
    ['Checking the model', [
      `Around Midway the Chicago Department of Aviation measures aircraft noise at 13 monitors. Over the 12 months to December 2025 the model sat between ${Math.abs(d11.monitorDiffRange[0])} dB below and ${d11.monitorDiffRange[1]} dB above the measured levels at the 12 that reported. The measurement is a day-night average, which adds 10 dB at night, so the model should read a little lower.`,
      `The loudest monitor, ${d11Mon.address.replace(' 1/2', '')}, measured ${d11Mon.measured.toFixed(1)} dB from aircraft alone. The model gives ${d11Mon.modelled.toFixed(1)}.`,
    ]],
    ['What the map cannot hear', [
      `Underground. The model has no tunnels, so subway platforms read quiet: Logan Square ${d11Db(d11Find('Logan Square', 'Blue').db)}, Belmont on the Blue Line ${d11Db(d11Find('Belmont', 'Blue').db)}. Inside the train it is the reverse: a 2017 study from the University of Illinois Chicago found the Blue Line toward O’Hare the loudest branch, and its loudest stretch in the tunnel between Chicago and Grand, at 88.9 dB inside the car.`,
      'Walls and buildings. The model lets sound travel as if nothing stood in the way, so streets lined with buildings read louder than they are, and the far side of a wall reads too loud.',
      'Small streets and the bus itself. Roads without traffic counts are left out, as is anything below 45 dB. The bus a rider is waiting for, sirens and construction are not in the model; freight and commuter train horns are.',
      `An average day. Each station reads the median within ${day11Data.thresholds.radiusM} m of its loudest platform, because the model puts the listener on the track or the roadway itself. When a train pulls in, the platform is far louder than any average.`,
    ]],
  ],
};
d11Story.findings = d11Story.sections[1][1];

// Day 12: every number below comes from days/day12-power/output/plate.json. External facts: the
// Shared Cost Sidewalk Program overview for 2026 (CDOT, as posted by the 19th Ward), the Inspector
// General's 2017 audit of the menu program, and Disability Rights Advocates on Lane v. City of Chicago.
const d12 = day12Data.summary;
const d12W = new Map(day12Data.wards.map((w) => [w.ward, w]));
const d12List = (a) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a.at(-1)}` : String(a[0]));
const d12M = (v) => `$${(v / 1e6).toFixed(v >= 1e8 ? 0 : 2).replace(/0$/, '')} million`;
const d12Ord = (n) => ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth'][n - 1] ?? `${n}th`;
const d12Num = (n) => ['none', 'one', 'two', 'three', 'four', 'five'][n] ?? String(n);
const d12LowPop = d12.low.reduce((a, w) => a + d12W.get(w).pop, 0) / d12.residents;
const d12Pulled = new Date(`${day12Data.pulled311}T12:00:00`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
const d12Story = {
  sections: [
    ['Background', [
      `The CTA runs the trains and the buses. The block between a rider’s front door and the stop belongs to the city, and in Chicago much of what gets fixed on it is chosen ward by ward. Each of the 50 aldermen gets the same sum of “menu” money every year (${d12M(d12.alloc['2019'])} in 2019, ${d12M(d12.alloc['2021'])} from 2021) and picks which streets, alleys, lights and sidewalks in the ward it pays for.`,
      `This plate maps those choices from ${d12.years[0]} to ${d12.years[1]}, the last four full years on one ward map. Each ward is shaded by the share of its menu money that went to sidewalks and crossings.`,
      'Residents have two other ways to get a sidewalk fixed: a 311 request for an inspection, or an application to the Shared Cost Sidewalk Program, in which the owner pays part of the repair. The Complaint and Wallet chart plots the two against each other, each ward a dot. Wards and Choices shows the ten wards at each end; every ward is on the map, with its numbers in the tooltip. Hover a ward on the map, a row or a dot for its numbers; the same ward lights up in all three.',
    ]],
    ['Findings', [
      day12Data.finding,
      `Streets and alleys took ${pct(d12.byCat.streets / d12.menu)} of the ${d12M(d12.menu)} spent through the menu in those four years; sidewalks and crossings took ${pct(d12.walkShare)}. Wards ${d12List(d12.zeroWards)} put less than 1% into them.`,
      `Those ${d12Num(d12.low.length)} wards rank ${d12List(d12.lowRank.filed.map(d12Ord))} in 311 sidewalk requests per resident, and ${d12List(d12.lowRank.shared.map(d12Ord))} in shared-cost applications. With ${pct(d12LowPop)} of the city’s residents, they sent ${pct(d12.lowSharedShare)} of the applications.`,
      `Requests and applications rise and fall together (a rank correlation of ${d12.corr.filed_shared.toFixed(2)} across the wards). Both are highest on the Northwest Side and the far South and Southwest Sides, and lowest along the north lakefront, on the inner South Side and on the West Side.`,
      `The alderman’s choice follows neither. The share spent on sidewalks has almost no relation to how many residents have a difficulty walking (rank correlation ${d12.corr.share_amb.toFixed(2)}) or to how many file requests (${d12.corr.share_filed.toFixed(2)}).`,
      `On ${d12Pulled}, ${fmt(d12.open)} sidewalk requests were still open, ${fmt(d12.open3)} of them for three years or more. Of the requests filed from ${d12.years[0]} to ${d12.years[1]} that have been closed, half took ${fmt(d12.closeDays[0])} days or less in Ward ${d12.closeWards[0]}, and ${fmt(d12.closeDays[2])} days or more in Ward ${d12.closeWards[1]}.`,
    ], true],
    ['Three kinds of power', [
      'The alderman’s. Menu money is the same for every ward, whatever its size or the state of its streets. In 2017 the city’s Inspector General found that the sum is set without regard to what each ward needs, and that, with needs priced at 2015 costs, it left the city’s residential streets, alleys and sidewalks about $228.8 million a year short.',
      'The complaint. Anyone can ask 311 for a sidewalk inspection. In Lane v. City of Chicago, filed in September 2025, four residents with mobility disabilities argue that the city relies on such complaints instead of a plan, and count more than 20,000 sidewalk requests left open for a year or more. The city has moved to dismiss the case, arguing that the plaintiffs lack standing; when this plate was made the case was still open.',
      'The wallet. Through the Shared Cost Sidewalk Program an owner pays part of the repair, about $1,000 to $2,400 for an average mid-block lot, and owners who are seniors or have a disability and live in the home may qualify for half off. Applications open through 311 on one day each January and are taken first come, first served, as far as the year’s budget allows.',
    ]],
    ['What the map cannot see', [
      'Who asked. A 311 request records a place, not a person: it cannot say whether the caller owns the house, rents, or walks with difficulty. An application is not a repair.',
      'Other budgets. The city also repairs sidewalks and builds curb ramps through its own programs and street projects, which are not part of the menu and are not on this map.',
      `Plans, not invoices. Menu costs are as listed in the city’s menu reports, compiled by Ward Wise. ${d12.years[0] + 1} was a short year: half the wards listed less than ${d12M(d12.alloc['2020'])}.`,
      'Old wards. The map uses the wards of 2015–2023, in force for all four years; the city redrew them in 2023.',
    ]],
  ],
};
d12Story.findings = d12Story.sections[1][1];

const d9 = day09Data.summary;
const d9Place = new Map(day09Data.inset.places.map((p) => [p.name, p]));
const d9Ring = (r) => day09Data.rings.find((d) => d.ring === r);
const d9Num = (v) => (v >= 10 ? String(Math.round(v)) : v.toFixed(1).replace(/\.0$/, ''));
const d9List = (a) => `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`;
const d9Round = (n) => (n >= 1e6 ? `${(n / 1e6).toFixed(1)} million` : thousands(Math.round(n / 1000) * 1000));
const d9Hours = `${day09Data.window[0]} a.m. and ${day09Data.window[1] - 12} p.m.`;
const d9Dens = ['Cicero', 'Berwyn', 'Chicago'].map((n) => d9Place.get(n).density);
const d9Story = {
  background: [
    'Chicago’s main streets are laid out one mile apart, and this pattern does not stop at the city limit. The same mile grid continues through the suburbs and out into the farmland at the edge of the region. This map asks a simple question: does bus and train service continue along with it?',
    `To answer it, the map counts the buses and trains that stop near the home of each of the ${fmt(d9.residents)} people who live in the six counties of the Chicago region. The count is based on the CTA, Metra and Pace schedules for an ordinary weekday, ${d9Day(day09Data.serviceDay)}, between ${d9Hours} A home counts as near a bus stop if it is within a quarter mile, which is about a five-minute walk, and near a train station if it is within half a mile. Each bus or train is counted in one direction only, so the numbers show how often a rider can catch one going their way.`,
    'Each square on the map stands for one square mile, and its color shows two things at once: how many people live there and how often a bus or train comes. Red squares have many residents but little service, blue squares have good service but few residents, and purple squares have both. In the grayscale version, a darker square means more residents, and the black square inside it grows larger as service improves. You can hover over any square to see its numbers.',
  ],
  findings: [
    day09Data.finding,
    `The gap is sharpest at the city limit, not in the countryside. There are ${d9.thinSquares} square miles in the suburbs where at least 5,000 people live, yet each of them gets fewer than four buses and trains an hour. About ${d9Round(d9.thinResidents)} people live in these places, which are as crowded as parts of Chicago but have far less transit.`,
    `The near west side shows how sudden the change can be. Cicero and Berwyn are about as crowded as the Chicago neighborhoods next to them, with between ${hundreds(Math.min(...d9Dens))} and ${hundreds(Math.max(...d9Dens))} people per square mile in all three places. Even so, the Chicago side gets about ${d9Num(d9Place.get('Chicago').tph)} buses and trains an hour, Cicero gets ${d9Num(d9Place.get('Cicero').tph)}, and Berwyn gets only ${d9Num(d9Place.get('Berwyn').tph)}.`,
    `Service also drops much faster than population as you travel out from the Loop. About ${d9Ring(24).ring} miles out, a square mile has ${Math.round(d9.density25)}% as many residents as a square mile near the Loop, but ${d9.service25 < 1 ? 'less than 1%' : `${Math.round(d9.service25)}%`} as many buses and trains. From about ${Math.round(d9.halfChicagoMile - 1)} miles out, most residents live in the suburbs rather than in Chicago.`,
    `Across the whole region, about ${d9Round(d9.frequentResidents)} people have a bus or train at least every 15 minutes near their home. Only about ${d9Round(d9.frequentSuburbResidents)} of them live in the suburbs, even though ${d9Round(d9.suburbResidents)} people live there.`,
  ],
  edge: [
    'The black line on the map surrounds the places where a bus or train comes at least every 15 minutes, which means four or more an hour. Service this frequent lets people walk to a stop and expect a short wait without checking the schedule first.',
    `Inside Chicago, the line stays close to the city limit and includes ${pct(d9.frequentChicago)} of residents. In the suburbs, it reaches only into the towns that border the city, such as Cicero, Evanston and Oak Park, along with a few small areas in Elgin, Aurora, Waukegan and Joliet.`,
    `Outside the line, people have to plan their trips around the schedule, and many have no transit option nearby at all. For ${pct(d9.noneShare)} of the region’s residents, no bus or train stops near home between ${d9Hours}`,
  ],
  limits: [
    'Distances are measured in a straight line from each home to the nearest stop, so the actual walk along the streets is often longer than the map suggests.',
    'The count is based on published schedules for a single weekday, so it cannot show buses that run late or never arrive.',
    'Pace On Demand and Dial-a-Ride are not included, because riders must book those trips in advance instead of catching a scheduled bus.',
    'Small areas of frequent service, under half a square mile, are left off the black line to keep the map readable, but they are still included in every number.',
    'Population figures come from the 2020 Census. The map covers only the six Illinois counties of the region, so it does not include the South Shore Line in Indiana or the buses in Kenosha, Wisconsin.',
  ],
};
d9Story.sections = [['Background', d9Story.background], ['Findings', d9Story.findings, true], ['Every 15 minutes', d9Story.edge], ['What the map cannot see', d9Story.limits]];

// Day 13: every number below comes from days/day13-interactions/output/plate.json. External fact: the
// CTA fare ($2.50, transitchicago.com/fares, unchanged for 2026).
const d13 = day13Data.summary;
const d13H = day13Data.hours;
const d13PeakTrains = d13H.trains.indexOf(Math.max(...d13H.trains));
// the Blue Line's O'Hare branch from Logan Square into the Loop, to Jackson (the inset), in route order from the Loop
const d13BlueSeq = lineSequences.lines.Blue[0];
const d13BlueStairs = d13BlueSeq.slice(d13BlueSeq.indexOf(day13Data.stations.find((s) => s.short === 'Logan Square').id), d13BlueSeq.indexOf(day13Data.stations.find((s) => s.short === 'Jackson' && s.lines.includes('Blue')).id) + 1)
  .map((id) => day13Data.stations.find((s) => s.id === id)).filter((s) => !s.ada).reverse().map((s) => s.short);
const d13Words = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const d13List = (a) => `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`;
const d13Lines = Object.entries(d13.lineDay).sort((a, b) => b[1] - a[1]);
const d13Story = {
  sections: [
    ['Background', [
      'Every day the ‘L’ and the ride-hail car carry people between the same places. A ride-hail trip copies the ‘L’ when it starts and ends near stations on one line, so a single train ride, with no change, could have made it. Chicago publishes every ride-hail trip, most with the census tracts where it starts and ends, so the copies can be counted and drawn on the track the train would have run.',
      'Some of these trips are about comfort, luggage or a late night out. Some are about the train itself: it comes less often at night, and at some stations a rider who cannot take the stairs cannot board it at all.',
      'The map shows a whole day. Hover or tap an hour in the chart to see that hour on the map. Bands are measured per 1,000 ride-hail trips, so a quiet hour and a busy hour compare.',
    ]],
    ['Findings', [
      day13Data.finding,
      `In September 2026, ${fmt(d13.tripsDay)} ride-hail trips a day carried both census tracts. About ${thousands(d13.copyDay)} of them (${pct(d13.copyShare)}) copied a one-seat ‘L’ ride. They averaged ${d13.milesCopy.toFixed(1)} miles, ${Math.round(d13.minsCopy)} minutes and about $${Math.round(d13.fareCopy)} in fare: about $${thousands(d13.farePaid)} a day for rides the train would carry for about $${thousands(d13.fareTrain)}.`,
      `The Red Line carries ${share(d13.lineDay.Red / d13.copyDay)} of the copies, about ${thousands(d13.lineDay.Red)} a day. The ${d13Lines[1][0]} and ${d13Lines[2][0]} lines follow with about ${d13Hundreds(d13Lines[1][1])} and ${d13Hundreds(d13Lines[2][1])}.`,
      `At midday about one ride-hail trip in five copies the ‘L’ (${pct(d13.midShare)}). The share climbs through the evening. Between 1 and 3 a.m. it is ${share(d13.nightShare) === 'one in three' ? 'a third' : share(d13.nightShare)}, while ${Math.round(d13H.trains[1])} and then ${Math.round(d13H.trains[2])} trains an hour leave their first stop, against ${Math.round(d13H.trains[d13PeakTrains])} in the ${d13Hour(d13PeakTrains)} hour. The Red and Blue lines run all night, yet the car copies them most when they run least.`,
      `For ${pct(d13.stairsShare)} of the copies, the train ride needs stairs: no accessible station on the line is within half a mile of one end. The Blue Line holds ${share(d13.blueStairsOfAll)} of them; on that line, ${pct(d13.lineStairs.Blue)} of the copies need stairs. Between the Loop and Logan Square (the inset), ${d13Words[d13BlueStairs.length] ?? d13BlueStairs.length} stations are non-accessible: ${d13List(d13BlueStairs)}.`,
    ], true],
    ['What the map cannot see', [
      'Who rode. The data has no riders, so it cannot say whether a car trip was taken by someone who cannot use the stairs. It says only which train ride existed, and it does not record whether the car was wheelchair accessible.',
      `Missing tracts. ${pct(1 - d13.knownShare)} of the month’s ${fmt(d13.tripsAll)} trips have no census tract at one end, because it lies outside the city or is hidden for privacy. They are left out, and more of them are missing at night. A tract is larger than a station’s reach, so each trip counts by the share of its tracts’ residents within half a mile of the stations.`,
      `The half-mile edge. The test draws a straight half mile. Give accessible stations a little more, ${d13.stairsWide.reachMi} mile, and the copies that need stairs fall from ${pct(d13.stairsShare)} to ${pct(d13.stairsWide.share)}, and on the Blue Line from ${pct(d13.lineStairs.Blue)} to ${pct(d13.stairsWide.byLine.Blue)}. The Blue Line still holds most of them.`,
      `A train ride, not a faster one. A copy is a trip the train could have made: the test leaves out the walk to the station, the wait and the reasons people choose a car. Trips that need two lines are not counted. Counting only rides of two stops or more, ${pct(d13.twoStopsShare)} of trips copy the ‘L’.`,
    ]],
  ],
};
d13Story.findings = d13Story.sections[1][1];

// Day 14: every number below comes from days/day14-borgesian/output/plate.json.
const d14 = day14Data.summary;
const d14Areas = [...day14Data.areas].sort((a, b) => b.share - a.share);
const d14Top = d14Areas.filter((a) => a.share >= 0.9).map((a) => a.name);
const d14Low = d14Areas.filter((a) => a.share < 0.05).map((a) => a.name);
const d14List = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`);
const d14Mile = (t, sd) => d14.mile.counts[t]?.[sd] ?? 0;
const d14Both = (t) => d14Mile(t, 'W') + d14Mile(t, 'E');
const d14Full = [1, 2, 3].map((i) => d14.kmByYear[day14Data.asOf.slice(0, 4) - i] ?? 0);
const d14Pace3 = d14Full.reduce((a, b) => a + b, 0) / 3;
const d14Story = {
  sections: [
    ['Background', [
      'In a story one paragraph long, Jorge Luis Borges imagines an empire whose cartographers draw a map the size of the empire, matching it point for point. Later generations find the map useless and leave it to sun and winter. Tattered pieces of it still lie in the western deserts.',
      'A rider who uses a wheelchair needs a map close to that one. On Plate I, a filled dot says a station is accessible. The walk to it is a list of small things: a curb ramp or none, a pole in the middle of the sidewalk, a raised slab.',
      `Project Sidewalk, from the University of Washington, asks volunteers to walk streets in street-level imagery and label what they see. Other users then check each label. This map draws every street the volunteers have walked as a thin dark line. Each community area is shaded by the share of its street length mapped, darker where more is done. Hover an area for its numbers.`,
      'The chart reads one of those streets at the scale of the address grid: one mile of Cicero Avenue, from Madison at the bottom to Chicago Avenue at the top, 800 address numbers, every label at its number. Hover a mark for its label.',
    ]],
    ['Findings', [
      day14Data.finding,
      `The map is patchy. In ${d14.areasHalf} of the city’s ${d14.areas} community areas, more than half the street length is mapped. In ${d14.areasTenth}, less than a tenth is. ${d14List(d14Top)} are nearly complete; ${d14List(d14Low)} have under 5%.`,
      `One mile of Cicero Avenue, from Madison Street to Chicago Avenue, has ${fmt(d14.mile.confirmed)} confirmed labels. ${share(d14Mile('Obstacle', 'W') / d14Both('Obstacle')).replace(/^./, (c) => c.toUpperCase())} of its ${d14Both('Obstacle')} confirmed obstacles stand on the west sidewalk, and ${d14Mile('NoCurbRamp', 'E')} of its ${d14Both('NoCurbRamp')} missing curb ramps are on the east side.`,
    ], true],
    ['What the map cannot see', [
      `The picture, not the street. Volunteers label images, and half of those images were more than ${d14.imageAge.toFixed(0)} years old when the labels were placed. A ramp built since then, or a slab repaired, does not appear.`,
      `Checked, not certain. ${fmt(d14.unchecked)} labels have not yet been checked by another user; they are drawn faint. ${fmt(d14.rejected)} were rejected and are left out. Missing curb ramps are hard to see in an image: ${fmt(d14.noCurb.rejected)} of the ${fmt(d14.noCurb.rejected + d14.noCurb.confirmed)} such labels in the city were rejected. The findings count only confirmed labels.`,
      `Walked or not. A street counts as mapped once a volunteer finishes a virtual walk along it; a label placed on a side street while walking past does not count it. ${fmt(d14.noImageryKm)} km of streets have no imagery and are not counted. The pace is uncertain too: at the average of the three full years before the last, about ${fmt(d14Pace3)} km a year, the rest would take about ${Math.round(d14.yearsLeft3)} years instead of ${Math.round(d14.yearsLeft)}.`,
    ]],
  ],
};
d14Story.findings = d14Story.sections[1][1];

const d15 = day15Data.summary;
const d15Min = (v) => Math.round(v);
const d15Story = {
  background: [
    'Most maps of Chicago put the Loop at the center. The address grid counts out from State and Madison, and the ‘L’ lines run out from downtown. This map turns that view inside out. Its center is 130th Street on the far South Side, where the Red Line Extension will end.',
    'Distance here is time by bus and train, not miles. The main map shades every quarter mile by how long the trip from 130th Street takes. The middle column redraws the city around the start: each place keeps its direction, but its distance from the center is its travel time. The same drawing from the Loop sits below, at the same scale. Hover a block for its times.',
  ],
  findings: [
    day15Data.finding,
    `On the grid, the Loop is about ${Math.round(d15.startMiles)} miles from 130th Street. By bus and train it is ${d15Min(d15.startToLoop)} minutes away. A trip to Northwestern Memorial Hospital, just north of the Loop, takes ${d15Min(d15.startToHosp)} minutes from 130th Street and ${d15Min(d15.loopToHosp)} from the Loop.`,
    `Seen from 130th Street, the city is far away: half of Chicagoans live more than ${d15Min(d15.median.start)} minutes from it. Seen from the Loop, half live within ${d15Min(d15.median.loop)} minutes.`,
  ],
  plan: [
    'The Red Line Extension will carry the Red Line from 95th Street to 130th Street, with four new, fully accessible stations near 103rd Street, 111th Street, Michigan Avenue and 130th Street. CTA expects it to open in 2030.',
    'This map shows today’s buses and trains, before the extension opens.',
  ],
};

const d16 = day16Data.summary;
const d16Win = d16Window(d16.window);
const d16Br = day16Data.reportBreaks;
const d16Y = (grp) => Object.entries(d16.yearTotals[grp]);
const d16SnowSorted = d16Y('snow').slice(0, -1).sort((a, b) => b[1] - a[1]); // complete years only
const d16Story = {
  sections: [
    ['Background', [
      'This map was made with Chicago residents. Each block’s color comes from the reports they sent to 311, the city’s service line, about something in the way on the sidewalk: a scooter or a Divvy bike parked across it, or snow nobody cleared. For a wheelchair user, a parent with a stroller or anyone who cannot step around it, either one can end the walk.',
      `From ${d16Win} they sent ${fmt(d16.reports)} such reports. The map cuts the city into half-mile blocks and shades each one twice: by how many reports it got, and by the share sent in December to February. In color, ochre blocks heard mostly about scooters and bikes, slate blocks mostly about snow, dark gray blocks about both; darker means more reports. In grayscale, darker means more reports and a larger ink square means more of them came in winter. The two tables in the middle give every month of every year, darker where there were more reports. Hover a block or a cell for its counts.`,
    ]],
    ['Findings', [
      day16Data.finding,
      `The sidewalk is blocked in every season, by different things. ${pct(d16.snowWinterShare)} of the snow reports came from December to February; ${pct(d16.wheelsAprNovShare)} of the scooter and bike reports came from April to November.`,
      `The busiest blocks split in two. Of the blocks with ${d16Br[1]} or more reports, ${d16.warm.blocks} heard mostly about scooters and bikes, most of them in ${list(d16.warm.areas.slice(0, 3))}. Another ${d16.cold.blocks} heard mostly about snow, most of them in ${list(d16.cold.areas.slice(0, 3))}.`,
      `Scooter and bike reports grow every year: ${list(d16Y('wheels').slice(0, -1).map(([y, v]) => `${fmt(v)} in ${y}`))}, and ${fmt(d16Y('wheels').at(-1)[1])} in the first ten months of ${d16Y('wheels').at(-1)[0]}. Snow reports follow the winter: ${fmt(d16SnowSorted[0][1])} in ${d16SnowSorted[0][0]}, ${fmt(d16SnowSorted.at(-1)[1])} in ${d16SnowSorted.at(-1)[0]}.`,
      `Reports gather where people send them. ${share(d16.topAreaShare).replace(/^./, (c) => c.toUpperCase())} of the scooter and bike reports came from ${d16.topArea}, and the ten busiest community areas sent ${pct(d16.top10Share)}. ${fmt(d16.quietBlocks)} of the ${fmt(d16.blocks)} blocks sent fewer than ${d16Br[0]} reports in almost five years.`,
      `The same residents asked the city ${fmt(d16.dibs)} times to remove the chairs that hold a shoveled parking space, and reported ${d16.sunk} Divvy bikes and scooters in the lake or the river.`,
    ], true],
    ['What the map cannot see', [
      'Reports, not obstacles. A block’s color shows where residents report as much as where things block the way. Some streets have neighbors who report every scooter; others have none, or have stopped reporting. A pale block is not proof of a clear sidewalk.',
      `Only what was reported, and only since it could be. 311 took its first scooter report in ${D16_MONTHS[Number(d16.scooterFirst.slice(5, 7)) - 1]} ${d16.scooterFirst.slice(0, 4)}. ${pct(d16.webApp)} of these reports came by website or phone app. The city flags repeat reports of the same problem as duplicates; ${fmt(d16.duplicates)} were left out. Broken sidewalks, missing curb ramps and cars on the sidewalk are other request types and are not counted.`,
    ]],
  ],
};
d16Story.findings = d16Story.sections[1][1];

// Day 17: every number below comes from days/day17-light-dark/output/plate.json.
const d17 = day17Data.summary;
const d17H = day17Data.hours;
const d17N = day17Data.night, d17P = day17Data.peak;
const d17Side = Object.fromEntries(d17.sides.map(([n, v]) => [n, v]));
const d17Pct = (v) => (v < 0.01 ? 'under 1%' : pct(v));
const d17About = (v, n) => fmt(Math.round(v / n) * n);
const d17Ratio = d17H.departures[d17N] / d17H.departures[d17P];
const d17List = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`);
const d17Story = {
  sections: [
    ['Background', [
      `Chicago’s address grid puts a main street every half mile, and nearly every one carries a bus. By day, that promise holds: at ${d17Hour(d17P)}, ${(d17H.within[d17P] * 100).toFixed(1)}% of residents live within a half mile of a bus or train leaving that hour.`,
      'This map is made of light and shadow only. Each quarter-mile block of the grid is lit by the buses that leave its stops in an hour: the more buses, the brighter. Each block also stands up toward a light in the northwest, so the busiest blocks cast a shadow. Behind the city, the background follows the sky over Chicago that day: dark from dusk to dawn, light while the sun is up. The map shows 3 a.m. on an ordinary weekday.',
      'Hover or tap an hour in the chart to light the city at that hour. Hover a block for its whole day of buses.',
    ]],
    ['Findings', [
      day17Data.finding,
      `On a weekday, buses leave city stops about ${(d17.departuresDay / 1e6).toFixed(1)} million times. At ${d17Hour(d17P)}, about ${d17About(d17H.departures[d17P], 1000)} leave in the hour; at 3 a.m., ${d17Ratio < 0.1 ? 'less than a tenth' : `about ${pct(d17Ratio)}`} as many. Half of the blocks lit at 3 a.m. see ${d17.medianLit[d17N]} buses or fewer in the hour, both directions together. At ${d17Hour(d17P)}, half see ${d17.medianLit[d17P]} or more.`,
      `Through the night, ${day17Data.routes.allNight.length} bus routes keep running, and so do the ${d17List(['Red', 'Blue'].filter((l) => day17Data.routes.railAllNight.includes(l)))} Lines. Together they keep the inner city lit. The dark is at the edges. At 3 a.m., ${pct(d17Side['Far Southwest Side'])} of residents of the Far Southwest Side live more than a half mile from a bus or train leaving that hour, ${pct(d17Side['Far North Side'])} on the Far North Side and ${pct(d17Side['Far Southeast Side'])} on the Far Southeast Side. On the North Side, ${d17Pct(d17Side['North Side'])} do.`,
      `About ${d17About(d17.nightCommuters, 1000)} Chicagoans leave home for work between midnight and 5 a.m. About ${pct(d17.dark.nightShare)} of them, some ${d17About(d17.dark.night, 100)} people, live more than a half mile from a bus or train leaving at 3 a.m.`,
    ], true],
    ['What the map cannot see', [
      'A timetable, not a ride. The map counts the buses the schedule promises. It cannot tell whether they come.',
      'A straight half mile. At night the walk is longer than the line: dark underpasses, closed shortcuts and, for a rider who cannot take stairs, the long way around to a ramp. The half mile here is drawn straight, so it is the best case.',
      `Not the wait. At 3 a.m., a lit block may see one bus an hour in each direction. The map shows where buses leave, not how long the wait is.`,
    ]],
  ],
};
d17Story.findings = d17Story.sections[1][1];

// Every number below is computed from the plotted data (days/day18-null/output/plate.json).
const d18 = day18Data.summary;
const d18Pct = (v) => pct(v, v < 0.1 ? 1 : 0);
const d18Top = day18Data.routes.slice(0, 3);
const d18Route = (r) => `${r.name} (${r.id})`;
const d18Never = day18Data.never.map((r) => r.id);
const d18Story = {
  background: [
    'CTA keeps two records of its buses. The schedule lists every trip a bus should make. Bus Tracker reports where each bus actually is. Since 2022 the Ghost Buses project, started at Chi Hack Night and now kept by the Mansueto Institute, has saved those reports every five minutes.',
    `This map joins the two records for the weekdays of ${d18Range(day18Data.window)}. A trip in the schedule with no bus behind it in Bus Tracker is a NULL: a row that should be there and is not. Each hollow ring is one such bus on an average weekday, placed along its route. Hover a route or a row of the chart for its numbers.`,
  ],
  findings: [
    day18Data.finding,
    `${pct(d18.southStops)} of the buses due at a Chicago bus stop are due south of Roosevelt Road, but ${pct(d18.southGhosts)} of the missing ones were.`,
    `${d18Route(d18Top[0])} lost the most, about ${fmt(d18Top[0].miss)} buses a weekday (${pct(d18Top[0].share)} of its trips). Then came ${d18Route(d18Top[1])} with ${fmt(d18Top[1].miss)} (${pct(d18Top[1].share)}) and ${d18Route(d18Top[2])} with ${fmt(d18Top[2].miss)} (${pct(d18Top[2].share)}). Express routes lost ${d18Pct(d18.expressShare)} of their trips; local routes, ${d18Pct(d18.localShare)}.`,
    `Some days were worse than others: ${d18Pct(d18.worstShare)} of trips went missing on ${d18Day(d18.worstDay)}, ${d18Pct(d18.bestShare)} on ${d18Day(d18.bestDay)}.`,
  ],
  limits: [
    `The record has holes of its own. On ${d18.blankDays} of ${fmt(d18.routeDays)} route-days, Bus Tracker saw fewer than half of a route’s buses, often for several days in a row. Those days are treated as gaps in the record, not as missing buses. Counted as missing, they would raise the total to about ${fmt(Math.round(d18.rawMiss / 10) * 10)} a weekday (${d18Pct(d18.rawShare)}).`,
    `Routes ${list(d18Never)} are in the schedule every weekday but never appear in Bus Tracker under their own number, so they are left out. ${list(day18Data.missingDays.map(d18Day))} are missing from the archive.`,
    'A bus whose tracker is switched off counts as missing, and a bus that ran only part of its trip counts as seen. Bus Tracker is still the only public record of where the buses are.',
  ],
};
d18Story.sections = [['Background', d18Story.background], ['Findings', d18Story.findings, true], ['What the record cannot see', d18Story.limits]];

// Every number below is computed from the plotted data (days/day19-smell/output/plate.json).
const d19 = day19Data.summary;
const d19Side = Object.fromEntries(d19.sides.map((r) => [r.side, r]));
const d19One = (v) => Number(v).toFixed(1);
const d19Far = ['Far North Side', 'Far Southeast Side', 'Far Southwest Side'];
const d19FarNone = d19Far.every((k) => !d19.stopsHiSides[k]);
const d19FarLow = Math.min(...d19Far.map((k) => d19Side[k].median)), d19FarHigh = Math.max(...d19Far.map((k) => d19Side[k].median));
const d19Story = {
  background: [
    'Nitrogen dioxide (NO₂) comes mostly from burning fuel in engines: cars, trucks, buses, trains and furnaces. Air scientists use it as the marker for traffic exhaust. At street levels the gas itself is too faint to smell; what the nose notices at a busy curb is the exhaust it comes with.',
    `Open Air Chicago, started in 2025 by the Chicago Department of Public Health and the UIC School of Public Health, put about ${Math.round(d19.network / 10) * 10} air sensors across the city, roughly one per square mile, in every community area. This map takes each sensor’s typical reading on weekday mornings, 7 to 9 a.m., from ${d19Month(day19Data.window[0])} to ${d19Month(day19Data.window[1])}, and spreads the ${d19.sensors} readings into a smooth surface. It is drawn as land lit from the northwest: the higher the ground, the more NO₂ in the air. Hover a sensor, a band of the land or an hour of the chart for its numbers.`,
  ],
  findings: [
    day19Data.finding,
    `On weekday mornings, half of the sensors read ${d19One(d19.rushMedian)} ppb or more. The lowest reading is ${d19One(d19.rushMin)} ppb (${d19.rushMinName}), the highest ${d19One(d19.rushMax)} ppb (${d19.rushMaxName}).`,
    `Read at the city’s ${fmt(d19.stops)} bus stops, the morning air is highest in the Loop and around it (half of the stops at ${d19One(d19Side.Central.median)} ppb or more), on the Southwest Side (${d19One(d19Side['Southwest Side'].median)}) and on the West Side (${d19One(d19Side['West Side'].median)}). It is lowest on the Far North, Far Southeast and Far Southwest Sides (${d19One(d19FarLow)} to ${d19One(d19FarHigh)}). About ${fmt(Math.round(d19.stopsHi / 10) * 10)} stops, ${pct(d19.stopsHiShare)} of them, sit at ${d19.hiBand} ppb or more${d19FarNone ? '; none of them on those three far sides' : ''}.`,
    `On weekends, the middle sensor reads ${d19One(d19.weekendAtPeak)} ppb at ${d19Hour(d19.peakHour)}, against ${d19One(d19.peak)} on weekdays. The difference is the weekday traffic.`,
    `Every sensor’s yearly average lies between ${d19One(d19.meanMin)} and ${d19One(d19.meanMax)} ppb: below the US standard of ${d19.epaPpb} ppb, and above the World Health Organization’s guideline of ${d19One(d19.whoPpb)} ppb.`,
  ],
  limits: [
    'The smell itself. NO₂ marks exhaust but is not all of it. Fine particles (PM2.5), which the sensors also measure, hardly change across the city on weekday mornings: the middle 80% of sensors read between ' + `${d19One(d19.pmRushP10)} and ${d19One(d19.pmRushP90)} µg/m³. Odors from industry, sewers or food are not measured at all.`,
    `Between the sensors. With about one sensor per square mile, the surface is smoothed over roughly half a mile. A stop beside an expressway, a rail yard or a bus garage can be dirtier than the land drawn around it.`,
    `The sensors themselves. Open Air’s sensors are low-cost and non-regulatory, calibrated by their maker against federal monitors. Three sets of three stand beside federal monitors; at each site their morning readings differ by up to ${d19One(day19Data.qa.collocSpreadMax)} ppb. Differences on the map smaller than that mean little.`,
  ],
};
d19Story.sections = [['Background', d19Story.background], ['Findings', d19Story.findings, true], ['What the map cannot see', d19Story.limits]];

// Every number below is computed from the plotted data (days/day20-hexagons/output/plate.json).
const d20 = day20Data.summary;
const d20Side = Object.fromEntries(day20Data.sides.map((r) => [r.side, r]));
const d20High = d20.highCas.slice(0, 4), d20Low = d20.lowCas.slice(0, 3);
const d20Name = (n) => (n === 'Loop' ? 'the Loop' : n);
const d20Story = {
  background: [
    `A 45-minute trip is the usual yardstick for a job within reach. The Census Bureau counts where people work: about ${fmt(Math.round(d20.jobsTotal / 1e5) * 1e5)} jobs in the six counties of the Chicago region. This map asks how many of them a Chicagoan can reach in 45 minutes by bus and train.`,
    'The city is drawn in hexagons laid on its own address grid: a column of centers on every half-mile line, so every arterial runs through one. From the center of each hexagon where people live, the trip to every job is timed door to door on the CTA, Metra, Pace and South Shore Line schedules, leaving between 7:30 and 8:30 on a weekday morning. Each hexagon is shaded by the jobs reached within 45 minutes. Hover a hexagon for its count, or a bar of the chart to show only its class on the map.',
    'Why hexagons: they tile the plane without favoring a direction. All six neighbors of a hexagon are the same distance away, while a square’s corner neighbors are farther than its side neighbors.',
  ],
  findings: [
    day20Data.finding,
    `${pct(d20.under100k)} of Chicagoans reach fewer than 100,000 jobs. ${pct(d20.over1M)} reach a million or more.`,
    `The jobs within reach follow the trains into the center. In ${list(d20High.map((c) => d20Name(c.name)))}, half of the residents reach about ${d20Jobs(Math.min(...d20High.map((c) => c.median)))} jobs or more. In ${list(d20Low.map((c) => c.name))}, half reach about ${d20Jobs(Math.max(...d20Low.map((c) => c.median)))} or fewer.`,
    `Even the best-placed hexagon, in ${d20Name(d20.maxCa)}, reaches about ${d20Jobs(d20.max)} jobs, ${pct(d20.maxShare)} of the region’s.${d20.maxShare < 0.5 ? ' From anywhere in the city, most of the region’s jobs lie more than 45 minutes away by bus and train.' : ''}`,
  ],
  limits: [
    'Schedules, not trips. The times come from the published timetables: no delays, no crowding, no missed transfers. Fares differ between CTA, Metra, Pace and the South Shore Line and are not counted; a Metra ride that saves twenty minutes can cost several times a CTA fare.',
    'Jobs, not openings. LODES places each job at its workplace block from employer records, with noise added to protect confidentiality, and counts all jobs alike, whatever they pay or require. Jobs in Indiana and Wisconsin are not counted.',
    'One kind of rider. Every rider is assumed to walk 1.2 meters a second and to use any station. A rider who walks more slowly or cannot use stairs reaches fewer jobs.',
    `A hard line at 45 minutes. A job 46 minutes away counts for nothing, and the count moves with the minute of departure: for half of Chicagoans it differs by ${pct(day20Data.qa.spreadMedian)} or more between the best and worst of the seven departures. Each hexagon keeps their median.`,
  ],
};
d20Story.sections = [['Background', d20Story.background], ['Findings', d20Story.findings, true], ['What the map cannot see', d20Story.limits]];

// Every number below is computed from the plotted data (days/day21-osm/output/plate.json).
const d21 = day21Data.summary;
const d21q = day21Data.qa;
const d21St = (id) => Object.fromEntries(day21Data.stationCols.map((c, i) => [c, day21Data.stations.find((r) => r[0] === String(id))[i]]));
const [d21Best, d21Worst] = day21Data.inset.map((w) => d21St(w.id));
const d21Apart = Math.round(Math.hypot(d21Best.x - d21Worst.x, d21Best.y - d21Worst.y) * 2) / 2;
const d21Miles = (v) => (v === 0.5 ? 'half a mile' : v === 1 ? 'a mile' : v === 1.5 ? 'a mile and a half' : `${v} miles`);
const d21Side = (i) => day21Data.sides.at(i);
const d21Pct = (r) => pct(r.both / r.n);
const d21Story = {
  background: [
    `A route planner for wheelchair users can trust a street crossing only if its map says the curb at each end is lowered or flush. Many such planners are built on OpenStreetMap, the free map of the world that anyone can edit. In OpenStreetMap, the curb is a point where the crosswalk meets the sidewalk, and its height is a tag: lowered, flush or raised.`,
    `Chicago’s sidewalks and crosswalks are now drawn in OpenStreetMap as lines of their own, almost all of them since 2022: ${pct(d21q.sidewalkSince2022)} of the sidewalk lines and ${pct(d21q.crosswalksSince2022)} of the crosswalks. Along ${pct(d21q.streetShareWithSidewalk)} of the city’s street length, a sidewalk is drawn beside the street.`,
    `This map shows each of the ${fmt(d21.n)} crosswalks as a dot, shaded by how many of its two ends give the curb’s height. Hover a station for its quarter mile, or a bar of the chart to show only that shade on the map.`,
  ],
  findings: [
    day21Data.finding,
    `Only ${pct(d21.both / d21.n)} give the height at both ends, the case a route planner can trust. Where a height is given, it is almost always lowered or flush: ${fmt(d21.raised)} of ${fmt(d21.endsGiven)} curb ends are raised.`,
    `It depends on where mappers have worked. On the ${d21Side(0).side}, ${d21Pct(d21Side(0))} of crosswalks give both heights; on the ${d21Side(-1).side}, ${d21Pct(d21Side(-1))}.`,
    `Around accessible ‘L’ stations it is no better. Within a quarter mile of them, ${pct(d21.accBoth / d21.accN)} of crosswalks give both heights. At ${d21.accZero} of the ${d21.accStations} accessible stations, not one does. ${d21Best.short} (${pct(d21Best.both / d21Best.n)}) and ${d21Worst.short} (${pct(d21Worst.both / d21Worst.n)}) lie ${d21Miles(d21Apart)} apart.`,
  ],
  edit: [
    `The gap is in the map, and anyone can close it. In OpenStreetMap’s editor, select the point where a crosswalk meets the sidewalk and set its curb to lowered, flush or raised. Street-level imagery in the editor, or a walk to the corner, settles it.`,
    `Within a quarter mile of the accessible ‘L’ stations, about ${thousands(d21.accEndsToTag)} curb ends wait for a height. Around ${d21Worst.short} alone, ${fmt(d21Worst.ends)}.`,
  ],
  limits: [
    'The map, not the street. A curb without a height in OpenStreetMap may well be lowered; the map simply does not say. A height that is given may be out of date, because curb ramps are rebuilt and tags are not always changed.',
    'Height, not condition. A curb tagged lowered says nothing about the ramp’s slope, cracks, standing water or a missing warning surface.',
    'Crossings drawn as points. Alley and driveway crossings, mapped as points on the sidewalk, and street crossings with no crosswalk drawn are not counted.',
    `One day’s map. OpenStreetMap changes every day; this is the map of ${d21Date(day21Data.extract.date)}.`,
  ],
};
d21Story.sections = [['Background', d21Story.background], ['Findings', d21Story.findings, true], ['Fill the gap', d21Story.edit], ['What the map cannot see', d21Story.limits]];

// Every number below is computed from the plotted data (days/day22-projections/output/plate.json).
const d22 = day22Data.summary;
const d22q = day22Data.qa;
const d22Feet = (miles) => fmt(Math.round((miles * 5280) / 10) * 10);
const d22Story = {
  background: [
    'Every Chicago address counts from State and Madison, and the grid promises 800 numbers to the mile: eight blocks of 100. Chicagoans judge distance by it, and every plate in this atlas is drawn on it.',
    'A map projection turns one surface into another, and every projection stretches something. Treated as a projection, the address grid turns the city’s miles into numbers. This plate draws Chicago where its numbers put it, with a circle of the same real size at every mile crossing. Where the grid keeps its promise, the circle stays round. Where a mile holds more numbers, it grows tall.',
    'Hover a circle for the numbers a mile holds there, or a row of the chart to show the circles in that mile.',
  ],
  findings: [day22Data.finding, ...day22Data.findings],
  method: [
    `The city’s street centerlines give every grid street its own address line: 63rd Street is 6300 S, Western Avenue 2400 W. Where two such streets cross, the corner has a real position and an address position. ${fmt(d22.controlPoints)} corners in the city tie the two together.`,
    `Between the corners runs a rubber sheet: on a lattice every quarter mile, the median shift of the corners nearby, blended smoothly in between. For half of the corners, it lands within about ${d22Feet(d22q.fitMedian)} feet of where their numbers say.`,
    `The sheet also carries the grid’s lean. Chicago’s grid streets run about ${d22.lean}° off true north and east, roughly ${d22Feet(Math.tan((d22.lean * Math.PI) / 180))} feet a mile, so the dotted city limit sits a little turned against the city its numbers draw.`,
  ],
  limits: [
    'Streets, not doors. The sheet follows the corners of grid streets; a building’s own number can differ from its block’s grid line.',
    `Old centerlines. The city last updated its street centerlines on ${d22Date(day22Data.datasetUpdated)}; streets built or renumbered since are missing.`,
    'Off the grid. Diagonal streets and curving neighborhoods carry no grid line of their own; the sheet only reaches them from the grid corners around them.',
  ],
};
d22Story.sections = [['Background', d22Story.background], ['Findings', d22Story.findings, true], ['How the projection is made', d22Story.method], ['What the map cannot see', d22Story.limits]];

// Every number below is computed from the plotted data (days/day23-taste/output/plate.json).
const d23 = day23Data.summary;
const d23q = day23Data.qa;
const d23In = day23Data.inset;
const d23Far = (r) => 1 - (r.bands[0] + r.bands[1]) / r.pop;
const d23Side = (name) => day23Data.sides.find((r) => r.side === name);
const d23Corner = [...day23Data.sides].sort((a, b) => a.cornerPerFull - b.cornerPerFull);
const d23Closed = d23In.closed.filter(([, , x, y]) => Math.abs(x - d23In.cx) <= d23In.rx && Math.abs(y - d23In.cy) <= d23In.ry);
const d23Walmart = d23Closed.find(([n]) => /walmart/i.test(n));
const d23Story = {
  background: [
    'Taste starts with the errand. Before food reaches the table, someone walks to the store and back with the bags. For a Chicagoan who does not drive, the nearest full grocery store sets how far that walk is, and a walk that is easy empty-handed is a different walk carrying a week of groceries.',
    `USDA lists every store that accepts SNAP benefits, with its type and the dates it was authorized. This map counts a store as a full grocery if USDA types it a supermarket, a super store or a large grocery store; membership warehouse clubs are left out. At the end of ${day23Data.snap.now}, ${d23q.fullOpenNowCity} were open in the city and ${fmt(d23q.fullOpenNow - d23q.fullOpenNowCity)} more nearby.`,
    `Each of the city’s ${fmt(day23Data.blocks.length)} census blocks with residents goes to the full grocery it reaches first on foot, along OpenStreetMap’s streets and paths. The blocks that go to the same store make that store’s area, and the map shades them by the walk: light near the store, dark where one store’s area meets the next. Hover an area or a store for the people it serves, or a band in the chart to show only those blocks.`,
  ],
  findings: [
    day23Data.finding,
    `The walk is shortest downtown: in the Loop and the Near North and Near South Sides, half of residents walk ${mi2(d23Side('Central').median)} or less. It is longest at the city’s southern edges. Half of residents walk more than ${mi2(d23Side('Far Southwest Side').median)} on the Far Southwest Side and more than ${mi2(d23Side('Far Southeast Side').median)} on the Far Southeast Side, where ${pct(d23Side('Far Southeast Side').bands[3] / d23Side('Far Southeast Side').pop)} walk more than a mile.`,
    `The walk weighs most on those who find walking hard. About ${thousands(d23.amb)} Chicagoans have serious difficulty walking. About ${thousands(d23.ambFar)} of them, ${pct(d23.ambFar / d23.amb)}, live more than half a mile from a full grocery.`,
    `Where full groceries are few, corner stores are not. Within half a mile of home, residents of the ${d23Corner.at(-1).side} have about ${Math.round(d23Corner.at(-1).cornerPerFull)} convenience or combination stores for each full grocery; on the ${d23Corner[0].side}, about ${Math.round(d23Corner[0].cornerPerFull)}.`,
    `The walk has grown. Since the end of ${day23Data.snap.then}, ${day23Data.closedCity} full groceries in the city closed and ${day23Data.openedCity} opened in new places. About ${thousands(day23Data.change.farther)} Chicagoans now walk more than a quarter mile farther, and about ${thousands(day23Data.change.nearer)} less far. In ${d23Areas(d23In.areas)}${d23Walmart ? `, where the Walmart at ${d23Walmart[1]} closed in ${d23Month(d23Walmart[4])}` : ''}, half of the residents walked ${mi2(d23In.medianThen)} or less in ${day23Data.snap.then}; now ${mi2(d23In.median)}.`,
  ],
  limits: [
    'SNAP stores only. Nearly every supermarket accepts SNAP, but a store that does not is missing here. The store type is USDA’s, from the store’s own application, and a large grocery may be a small supermarket or a big neighborhood market.',
    `A closing is a gap on the list. A store counts as closed when no full grocery is open within 150 meters of it at the end of ${day23Data.snap.now}. A store that changed owners at the same door is not a closing.`,
    'A walk, not a trip. Many Chicagoans shop by bus, car or delivery, and many choose a store that is not the nearest. The map measures the walk to the nearest one, the trip a person without a car can always make.',
    `Up to the end of ${day23Data.snap.now}. USDA’s file ends there; stores that opened or closed since are not on the map. The walk ignores stairs: on a step-free copy of the network, half of Chicagoans walk ${mi2(d23q.medianStepFree)} or less, the same.`,
  ],
};
d23Story.sections = [['Background', d23Story.background], ['Findings', d23Story.findings, true], ['What the map cannot see', d23Story.limits]];

// Every number below is computed from the plotted data (days/day24-network/output/plate.json); the ASAP
// dates are Plate VIII's (days/day08-utopia/output/plate.json, from CTA's ASAP Strategic Plan).
const d24 = day24Data.summary;
const d24St = d24StationsOf(day24Data);
const d24ById = new Map(d24St.map((t) => [t.id, t]));
const d24Non = d24St.filter((t) => t.inCity && !t.ada).sort((a, b) => b.meanExtra - a.meanExtra);
const d24Top = d24Non.slice(0, 15);
const d24Blue = d24Top.filter((t) => t.lines.includes('Blue')).length;
const d24Worst = d24Non[0];
const d24WorstRoll = day24Data.rolls.find((r) => r.id === d24Worst.id);
// two Blue Line stations are both called Western: name the branch
const d24Name = (t) => (/O'Hare Branch/.test(t.name) ? `${t.short} (O’Hare branch)` : /Forest Park Branch/.test(t.name) ? `${t.short} (Forest Park branch)` : t.short);
const d24Miles = (m) => `${(m / 1609.344).toFixed(1)} miles`;
const d24Stretch = day24Data.stretches.find((t) => t.city);
const d24Hubs = [...d24St].sort((a, b) => b.via - a.via).slice(0, 2);
const d24Transfer = d24St.filter((t) => t.inCity && !t.ada && t.lines.length > 1).map((t) => t.short);
const d24Sens = day24Data.qa.sensitivity['roll 1.0 m/s'];
const d24List = (xs) => (xs.length < 3 ? xs.join(' and ') : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`);
const d24Phase = new Map(day08Data.stations.map((t) => [t.id, t]));
const d24Dated = d24Non.filter((t) => d24Phase.get(t.id)?.year);
const d24Years = [...new Set(d24Dated.map((t) => d24Phase.get(t.id).year))].sort();
const d24Undated = d24Non.filter((t) => !d24Phase.get(t.id)?.year);
// the inset's trips: each non-accessible station on the Blue Line's O'Hare branch to Clark/Lake
const d24Trips = day24Data.trips.rows.map((r) => {
  const leg = (l) => Object.fromEntries(day24Data.trips.cols.map((c, i) => [c, l[i]]));
  const sit = r.sit.map(leg), roll = sit.find((l) => l.kind === 'roll');
  return { st: d24ById.get(r.id), tf: leg(r.full.at(-1)).t1, ts: sit.at(-1).t1, roll };
});
const d24TripWorst = [...d24Trips].sort((a, b) => b.ts - b.tf - (a.ts - a.tf))[0];
const d24To = d24ById.get(day24Data.trips.to).short;
const d24Far = (id) => Math.hypot(d24ById.get(id).x - d24ById.get(day24Data.trips.to).x, d24ById.get(id).y - d24ById.get(day24Data.trips.to).y);
const d24Away = d24Far(d24TripWorst.roll.b) > d24Far(d24TripWorst.st.id) ? ' away from the Loop' : '';
const d24Story = {
  background: [
    `CTA calls a station accessible when an elevator or ramp leads from the street to every platform. Of the ${d24.stations} ‘L’ stations in the city on CTA’s schedule, ${d24.accessible} are. Trains stop at the other ${d24.nonAccessible} too, but a rider using a wheelchair cannot board, get off or change trains there.`,
    `This map reads the ‘L’ as a network. Every one-way trip between two of the city’s stations, ${fmt(d24.pairs)} in all, is timed twice on the weekday midday schedule: once with every station open, and once boarding, getting off and changing trains only at accessible stations. A trip that starts or ends at a non-accessible station then begins or ends with a roll on step-free sidewalks to another station, or rolls the whole way.`,
    'Rings show how much each non-accessible station adds to a trip; dashed lines are the rolls. Hover a station on the map, or its row in the chart, to shade every other station by the extra minutes from it.',
    `The inset follows ${d24Trips.length} trips to ${d24To} minute by minute, one from each non-accessible station on the Blue Line’s O’Hare branch. From ${d24TripWorst.st.short}, the trip sitting down starts with a ${Math.round(d24TripWorst.roll.t1 - d24TripWorst.roll.t0)}-minute roll${d24Away}, to ${d24ById.get(d24TripWorst.roll.b).short}, and reaches ${d24To} after ${Math.round(d24TripWorst.ts)} minutes instead of ${Math.round(d24TripWorst.tf)}.`,
  ],
  findings: [
    day24Data.finding,
    `The other ${pct(1 - d24.noExtraShare)} start or end with a roll to another station. Half of those take more than ${Math.round(d24.medianExtraIfAny)} extra minutes, and ${pct(d24.tenPlusShare)} of all trips take 10 minutes or more longer.`,
    `The cost falls on the Blue Line: ${d24Blue} of the ${d24Top.length} stations that add the most are on it. From ${d24Worst.short}, the nearest accessible station is ${d24ById.get(d24WorstRoll.to).short}, ${d24Miles(d24WorstRoll.m)} away on the street, and an average trip to or from ${d24Worst.short} takes ${Math.round(d24Worst.meanExtra)} minutes longer.`,
    `Between ${d24Name(d24ById.get(d24Stretch.a))} and ${d24Name(d24ById.get(d24Stretch.b))}, ${d24Stretch.line} Line trains pass ${d24Stretch.n} stations in a row with no accessible one (${d24List(d24Stretch.skipped.map((id) => d24Name(d24ById.get(id))))}): ${d24Stretch.mi.toFixed(1)} miles of track.`,
    `Changing trains sitting down leans on a few stations: ${pct(d24Hubs[0].via)} of trips between two accessible stations change at ${d24Hubs[0].short}, ${pct(d24Hubs[1].via)} at ${d24Hubs[1].short}. Two Loop stations where lines meet, ${d24List(d24Transfer)}, are not accessible, and ${fmt(d24.bothSlower)} trips between two accessible stations take a minute or more longer because their fastest route changes trains or boards at a non-accessible station.`,
  ],
  plan: [
    `CTA’s All Stations Accessibility Program (ASAP) aims to make every rail station accessible by 2038. Its plan gives a date to ${d24Dated.length} of the ${d24Non.length} non-accessible stations on this map: ${d24Years.map((y) => `${d24List(d24Dated.filter((t) => d24Phase.get(t.id).year === y).map((t) => t.short))} by ${y}`).join('; ')}${d24Dated.every((t) => t.lines.includes('Blue')) ? ', all on the Blue Line' : ''}.`,
    `The other ${d24Undated.length}, including ${d24List(d24Undated.slice(0, 2).map((t) => t.short))}, the costliest after ${d24Worst.short}, have no date or no money yet (Plate VIII).`,
  ],
  limits: [
    'Station to station. The way to the first station and from the last is not counted. What a non-accessible station costs here is the roll to another station, not the whole trip from home.',
    'Model times. The published schedule, the median ride between stations and half the time between trains as the wait; no crowding, no missed connections, and every elevator working (Plate VII shows they are not always).',
    `One pace. Rolling at ${day24Data.rollMps} meters a second, the series’ walking pace, on OpenStreetMap’s step-free sidewalks and crossings. At 1.0 meter a second, ${pct(d24Sens.tenPlusShare)} of trips would take 10 minutes or more longer, not ${pct(d24.tenPlusShare)}.`,
    'City trips only. Stations outside the city are on the track but not counted as the start or end of a trip. State/Lake is not in the schedule used, and O’Hare has no street link here, so it is reached only by train.',
  ],
};
d24Story.sections = [['Background', d24Story.background], ['Findings', d24Story.findings, true], ['The plan', d24Story.plan], ['What the map cannot see', d24Story.limits]];

// Every number below is computed from the plotted data (days/day25-is-this-a-map/output/plate.json). What each
// closing was for is from the CTA and city pages linked in the ledger's Closings row.
const d25 = day25Data.summary;
const d25St = d25StationsOf(day25Data);
const d25ById = new Map(d25St.map((t) => [t.id, t]));
const d25Find = (short, L) => d25St.find((t) => t.short === short && (!L || t.lines.includes(L)));
// the closings, named from their CTA pages: [first station, first year, name, CTA page]
const D25_CLOSINGS = [
  ['Central Park', 2002, 'Douglas branch rebuild', 'https://www.chicago-l.org/operations/lines/DouglasRehab/overview.html'],
  ['Kedzie', 2006, 'Brown Line expansion', 'https://www.transitchicago.com/cta-officials-dedicate-new-wellington-brown-line-station/'],
  ['Berwyn', 2012, 'Red North repairs', 'https://transitchicago.com/cleaner-brighter-and-more-spacious-berwyn-red-line-station-re-opens-friday-night'],
  ['47th', 2013, 'Red Line South rebuild', 'https://www.transitchicago.com/redsouth/'],
  ['Damen', 2014, 'Your New Blue', 'https://www.transitchicago.com/damen-blue-line-station-to-close-temporarily-on-october-20-for-major-renovations-as-part-of-your-new-blue-project/'],
  ['Dempster-Skokie', 2015, 'Yellow Line washout', 'https://news.wttw.com/2015/10/29/cta-yellow-line-reopen-friday-free-rides'],
  ['Berwyn', 2021, 'Red-Purple Modernization', 'https://www.transitchicago.com/mayor-johnson-joins-sen-durbin-reps-schakowsky-and-quigley-and-cta-to-open-four-new-fully-accessible-cta-red-line-stations-as-part-of-ctas-historic-red-and-purple-modernization-rpm-phase-one-project/'],
  ['Racine', 2023, 'Forest Park branch rebuild', 'https://www.transitchicago.com/-racine-blue-line-main-stationhouse-reopens-with-accessibility-improvements-and-vivid-public-artwork-/'],
  ['State/Lake', 2026, 'State/Lake rebuild', 'https://news.wttw.com/2025/12/04/cta-statelake-station-will-be-demolished-january-gleaming-replacement-open-2029'],
];
const d25Year = (i) => 2001 + Math.floor(i / 12);
const d25Groups = day25Data.groups.map((g) => {
  const first = d25ById.get(g.rows[0][0]);
  const c = D25_CLOSINGS.find(([short, y]) => short === first.short && y === d25Year(g.a));
  if (!c) throw new Error(`Day 25: no name for the closing at ${first.short}, ${d25Year(g.a)}`);
  return { ...g, name: c[2], url: c[3], stations: g.rows.map(([id]) => d25ById.get(id)) };
});
const d25G = (name) => d25Groups.find((g) => g.name === name);
const d25Months = (g) => g.rows.map(([, a, b]) => b - a + 1);
const d25Y = d25.years;
const d25Stumps = d25St.filter((t) => t.last < day25Data.nfull - 1).sort((a, b) => a.last - b.last);
const d25Saplings = d25St.filter((t) => t.first > 0).sort((a, b) => a.first - b.first);
const d25NotAcc = d25St.filter((t) => t.scars.some(([a]) => a < day25Data.nfull) && t.last >= day25Data.nfull - 1 && !t.ada);
const d25Uic = d25Find('UIC-Halsted');
const d25Biggest = [...d25St].sort((a, b) => b.tot - a.tot)[0];
const d25WW = d25Find('Washington/Wabash');
const d25Lst = (xs) => (xs.length < 3 ? xs.join(' and ') : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`);
const d25M = (v) => `${Math.round(v / 1e6)} million`;
const d25Words = (n) => ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][n] ?? String(n);
const d25Cap = (w) => w.replace(/^./, (c) => c.toUpperCase());
const d25Moved = Math.max(...d25St.map((t) => Math.hypot(t.fx - t.x, t.fy - t.y)));
const d25SL = d25Find('State/Lake');
const d25SLMonths = d25SL.scars.filter(([, b]) => b >= day25Data.nfull).reduce((n, [a, b]) => n + b - Math.max(a, day25Data.nfull) + 1, 0);
const d25Story = {
  background: [
    'Is this a map? Every ‘L’ station is drawn where it stands, as the cross-section of a tree. CTA has counted the riders entering each station every day since 2001; summed by month, those counts grow the rings.',
    'One ring a year, from 2001 at the center to 2025. January points up and the months go round clockwise; in each direction a ring is as wide as that month’s entries. The months every station shares, fewer riders in winter and more in the fall, are divided out, so a ring bends only where its own station did something different. The outermost line, January to September 2026, is the bark, still growing.',
    `A tree’s area is its station’s entries over the 25 years. In the Loop the trees crowd, so they are pushed apart; a thin line leads back to the station. Hover a tree to see it up close, or a group in the chart to find its trees on the map.`,
  ],
  findings: [
    day25Data.finding,
    `Every tree carries the same story in its rings. They widen to ${d25.peakYear}, ${d25M(d25Y[d25.peakYear])} entries at all stations. Then 2020 draws a thin dark ring through every one: ${d25M(d25Y[2020])}, ${pct(d25Y[2020] / d25Y[2019])} of 2019. By 2025 the rings were back to ${pct(d25Y[2025] / d25Y[2019])} (${d25M(d25Y[2025])}).`,
    `Most scars are rebuilds that ended with an elevator or a ramp. The Brown Line closed ${d25G('Brown Line expansion').rows.length} stations in turn from ${d25Year(d25G('Brown Line expansion').a)} to ${d25Year(d25G('Brown Line expansion').b)}, some for a year or more. The Red Line South closed ${d25G('Red Line South rebuild').rows.length} stations for ${d25Words(Math.max(...d25Months(d25G('Red Line South rebuild'))))} months in 2013 and added elevators at Garfield, 63rd and 87th. Lawrence and Berwyn closed for ${d25Words(Math.round(Math.min(...d25Months(d25G('Red-Purple Modernization'))) / 12))} years, ${d25Year(d25G('Red-Purple Modernization').a)} to ${d25Year(d25G('Red-Purple Modernization').b)}, and reopened fully accessible.`,
    `The one scarred station that is not accessible today, ${d25Lst(d25NotAcc.map((t) => `${t.short} on the ${t.lines[0]} Line`))}, closed for two months in 2014 for a renovation that added no elevator.`,
    `Three stumps stand in the Loop: ${d25Lst(d25Stumps.map((t) => `${t.short} (closed ${d25Year(t.last + 1)})`))}. Between the last two stands a young tree, ${d25WW.short}, opened in ${d25Year(d25WW.first)} and accessible. ${d25Cap(d25Words(d25Saplings.length))} trees started after 2001; all are accessible.`,
    `Some rings bend every year. ${d25Uic.short}’s rings pinch each summer: from June to August it has ${pct(1 - d25Uic.summer)} fewer entries than the seasons at all stations would give it. The university’s calendar is in the wood.`,
  ],
  plan: [
    `The next scar is already cut. State/Lake closed on 5 January 2026, to be torn down and rebuilt fully accessible; it is due to reopen in 2029. On the map its bark is ink for ${d25Words(d25SLMonths)} months, all of 2026 so far.`,
    'In August 2026 CTA counted 110 of its 146 rail stations accessible. Its plan (ASAP) aims for all of them by 2038 (Plate VIII). If the past 25 years are a guide, each of the other 36 will carry a scar of its own: months closed, or open around the work, while the elevator goes in.',
  ],
  limits: [
    'Entries, not riders. The counts are turnstile entries: a rider who changes trains inside a station is not counted again, and one who leaves the system is not counted at all.',
    `Closed, or nearly. A scar is ${day25Data.qa.scarRule.months} months or more with entries under ${Math.round(day25Data.qa.scarRule.share * 100)}% of the station’s usual share of all entries. Closings shorter than two calendar months, or around half the station only, do not show. A stricter rule (under 20%) finds ${day25Data.qa.scarredAt['0.2']} scarred stations, a looser one (under 50%) ${day25Data.qa.scarredAt['0.5']}, as it starts to catch partial closings.`,
    'Doubled days. In July and August 2011 the published file lists 618 station-days twice, with nearly equal counts; each is counted once here.',
    `Moved trees. Where trees crowd, chiefly in the Loop, they sit up to ${d25Moved.toFixed(1)} miles from their stations. Washington/State, Madison/Wabash and Randolph/Wabash are no longer on CTA’s list of stops and are placed by hand.`,
  ],
};
d25Story.sections = [['Background', d25Story.background], ['Findings', d25Story.findings, true], ['The plan', d25Story.plan], ['What the map cannot see', d25Story.limits]];

// Every number below is computed from the plotted data (days/day26-water/output/plate.json); the closed
// bridges are from CDOT's project pages linked in the ledger.
const d26 = day26Data.summary;
const d26R = day26Data.reaches;
const d26q = day26Data.qa;
const d26P = day26Data.people;
const d26Mi = (v) => `${v.toFixed(1)} miles`;
const d26Med = (v) => `${v.toFixed(2)} miles`; // medians: two decimals, so “or less” stays true
const d26St = d26StretchesOf(day26Data);
const d26Widest = [...d26St].sort((a, b) => b.max - a.max)[0];
const d26Ship = d26St.filter((t) => t.reach === 'ssc').sort((a, b) => b.max - a.max)[0];
const d26Closed = Object.fromEntries(day26Data.closed.map((c) => [c.name, c]));
const d26Chi = d26Closed['Chicago Avenue'], d26Lake = d26Closed['Lake Street'];
const [d26One, d26Two, d26Three] = day26Data.ideas;
const d26Between = (i) => `between ${i.a} and ${i.b}`;
const d26Words = (n) => ['zero', 'one', 'two', 'three', 'four', 'five', 'six'][n] ?? String(n);
const d26Story = {
  background: [
    `Water is narrow in Chicago: half of the length of its rivers is about ${Math.round(d26q.waterFeet / 10) * 10} feet across or less. Walking to the other side is another matter. The walk goes along one bank to a bridge, over it, and back along the other. This plate draws each river as wide as that walk.`,
    `Every ${day26Data.step} meters along the river, the map takes the nearest street on each bank and finds the shortest walk between the two, along OpenStreetMap’s streets, sidewalks and shared paths. Half of that walk is drawn on each side of the water, at the scale of the map: where the river looks a mile wide, the walk is a mile. It pinches where a person can walk across, and swells in between.`,
    'The dark line is the water itself. Hover a swelling, or its twin in the chart, for its longest walk and the people who live beside it.',
  ],
  findings: [
    day26Data.finding,
    `The grid keeps its promise unevenly. North of Madison, half of the river’s length takes ${d26Med(day26Data.sides.north.median)} or more to cross, and ${pct(day26Data.sides.north.overOne)} takes more than a mile. South of Madison, half takes ${d26Med(day26Data.sides.south.median)} or more, and ${pct(day26Data.sides.south.overOne)} more than a mile.`,
    `Downtown has a bridge at nearly every street: half of the Main Stem takes ${d26Med(d26R.main.median)} or less. On the Calumet River the same measure is ${d26Med(d26R.cal.median)}. Between ${d26Widest.a} and ${d26Widest.b}, the ${d26Mi(d26Widest.miles)} of river in the city have no bridge a person can walk across, and the walk to the other bank reaches ${d26Mi(d26Widest.max)}. The Sanitary and Ship Canal swells to ${d26Mi(d26Ship.max)} between ${d26Ship.a} and ${d26Ship.b}.`,
    `People and bridges gather in the same places. About ${thousands(d26P.near)} Chicagoans live within half a mile of these rivers, and half of them are ${d26Med(d26P.median)} or less from the street across. For about ${thousands(d26P.overOne)} it is more than a mile.`,
    `A closed bridge makes the river wider. Chicago Avenue is closed for rebuilding until ${d26Chi.until}. Beside it, the walk across is ${d26Mi(d26Chi.before)} today; with the bridge open it would be ${d26Mi(d26Chi.after)}. About ${hundreds(d26Chi.residents)} people live along the water it changes. Lake Street, closed until ${d26Lake.until}, changes little: Randolph Street’s bridge is a block away.`,
  ],
  possible: [
    `A bridge is the shortest mile a city can build. To see where one would count most, a footbridge was tried every 200 meters of every stretch with people living beside it, with the two closed bridges open again. The ${d26Words(day26Data.ideas.length)} numbered places would bring the other bank a quarter mile closer, or more, for the most people.`,
    `The first is on the Main Stem ${d26Between(d26One)}, where about ${hundreds(d26One.gainers)} people live close enough to gain. The second is on the South Branch ${d26Between(d26Two)} (about ${hundreds(d26Two.gainers)}), and the third on the North Branch ${d26Between(d26Three)} (about ${hundreds(d26Three.gainers)}).`,
    'This ranks distance and nothing else. It does not know what a bridge would cost, who owns the land, how tall the boats are or where people want to go. Along the Calumet the swellings are largest and the neighbors fewest, so a ranking by people passes most of them by.',
  ],
  limits: [
    'Street to street. The walk starts and ends on a street, not at the water’s edge. Where factories, rail yards or forest preserves keep the streets back from the river, that distance is part of the walk.',
    `A map’s idea of a path. A path missing from OpenStreetMap is missing here, and a private one is left out. The network runs ${d26q.edgeMiles} miles past the city limit, so a walk may cross a suburban bridge.`,
    `Stairs hardly change the picture, but they change some crossings. Without stairs, ${d26Mi(d26q.stepFreeMiles)} of the ${Math.round(d26.miles)} take a longer way, by up to ${d26Mi(d26q.stepFreeMax)}. Slopes and the condition of the sidewalks are not measured.`,
    'A smoothed shape. The ribbon runs square to the river’s general direction, its width lightly smoothed, so a pinch may look softer than it is and a bend may overlap itself. Each number comes from the walks, not from the drawing. The Des Plaines River and other water outside the city are drawn but not measured.',
  ],
};
// the plate's one paragraph on the numbered places
const d26Plate = `At the numbered places one footbridge would bring the other bank a quarter mile closer, or more, for the most people: about ${hundreds(d26One.gainers)} on the Main Stem ${d26Between(d26One)}, about ${hundreds(d26Two.gainers)} on the South Branch ${d26Between(d26Two)}.`;
d26Story.sections = [['Background', d26Story.background], ['Findings', d26Story.findings, true], ['The possible', d26Story.possible], ['What the map cannot see', d26Story.limits]];

// Every number below is computed from the plotted data (days/day27-new-tool/output/plate.json).
const d27 = day27Data.summary;
const d27q = day27Data.qa;
const d27Far = day27Data.far.slice(0, 10);
const d27Short = (r) => d27Street(r.name).replace(/ (Avenue|Street|Road)$/, '');
const d27Busy = d27Far.filter((r) => r.rank && r.rank <= 10);
const d27None = d27Far.filter((r) => !r.route);
const d27Loop = day27Data.food.find((r) => r.name === 'Loop');
const d27Range = (a) => `${pct(a[0])} to ${pct(a[1])}`;
const d27Story = {
  background: [
    'A slime mold, Physarum polycephalum, feeds by spreading over everything near it, then pulls back into the few tubes that carry food between its meals. In 2010 Atsushi Tero and colleagues set oat flakes where the cities around Tokyo lie. The mold grew a network much like Tokyo’s railways, and they wrote the rule it follows as a few equations.',
    `That rule is the new tool on this plate. Each of Chicago’s ${d27.areas} community areas is a piece of food as large as its residents and its jobs: about ${thousands(d27.residents)} residents and ${thousands(d27.jobs)} jobs in all. Tubes may grow only along the city’s ${fmt(d27q.graphMi)} miles of arterial streets, the half-mile grid. Pieces of food are paired at random and flow is pushed between them; a tube that carries flow grows thicker, and the others shrink away.`,
    `One run depends on chance and on the settings, so the model ran ${d27q.runs} times: three settings from the paper, food weighted by size or all equal, eight random starts each. The map draws how often each street kept its tube. Hover a street for its count, a circle for its residents and jobs, or a row of the chart to find its street on the map.`,
  ],
  findings: [
    day27Data.finding,
    `About ${Math.round(d27.mostMi / 10) * 10} miles of street keep a tube in half the runs or more. Of the ‘L’s ${Math.round(d27.trackMi)} miles of track, ${pct(d27.lSpoke)} run toward State & Madison, within 45 degrees. Of the mold’s streets, ${pct(d27.moldSpoke)} do; the rest run across town. In each of the six settings the share stays between ${pct(d27q.spokeRange[0])} and ${pct(d27q.spokeRange[1])}.`,
    `Only ${pct(d27.nearL)} of the mold’s streets lie within a quarter mile of ‘L’ track. ${Math.round(d27.farMi)} miles are more than half a mile from any station. The longest of those are on ${list(d27Far.slice(0, 4).map(d27Short))}.`,
    `A bus already runs along ${pct(d27.farBus)} of those miles. ${list(d27Busy.map((r) => `${d27Short(r)} (bus ${r.route}, about ${thousands(r.riders)} riders a weekday)`))} are among CTA’s ten busiest routes. ${d27None.length ? `${list(d27None.map(d27Short))} ${d27None.length > 1 ? 'have' : 'has'} no bus along most of the mold’s stretch.` : ''}`,
    `About ${thousands(d27.alongMoldFarL)} Chicagoans live within a quarter mile of the mold’s streets and more than half a mile from an ‘L’ station; about ${thousands(d27.ambAlongMoldFarL)} of them have difficulty walking (an estimate).`,
  ],
  possible: [
    `The ‘L’ is a star around the Loop, and the Loop is where the jobs are: ${share(d27Loop.jobs / d27.jobs).replace(/^./, (c) => c.toLowerCase())} of the city’s jobs are in that one community area. Fed the same city, the mold keeps its tubes to the Loop and adds what the star lacks, the streets that join one side of the city to another without going through it.`,
    'Chicago has grown those streets already, out of buses. A web of buses works as a web only when the buses come often and do not sit in traffic; that is what Better Streets for Buses, published by CTA and the Chicago Department of Transportation in 2023, sets out to do (Plate II).',
  ],
  limits: [
    'A model of a mold, not a plan. It knows where people live and work and which streets are arterials. It does not know what a line costs, who owns the land, how people travel today or where they want to go.',
    `The settings matter. The setting that matched Tokyo keeps about ${d27q.mostMiRange[1]} miles of street in half its runs, the typical one about ${d27q.mostMiRange[0]}. The plate counts all ${d27q.runs} runs together; the share pointing toward the Loop barely moves (${d27Range(d27q.spokeRange)}).`,
    `Food sits at the center of each community area’s residents and jobs, moved to the nearest arterial corner (half are within ${d27q.snapMedianMi.toFixed(2)} mile; O’Hare’s is ${d27q.snapMaxMi.toFixed(2)} mile away). Distances to stations are straight lines, not walks.`,
  ],
};
d27Story.sections = [['Background', d27Story.background], ['Findings', d27Story.findings, true], ['The possible', d27Story.possible], ['What the map cannot see', d27Story.limits]];

// Every number below is computed from the plotted data (days/day28-feeling/output/plate.json).
const d28 = day28Data.summary;
const d28q = day28Data.qa;
const d28Side = Object.fromEntries(day28Data.sides.map((r) => [r.name, r]));
const d28Areas = Object.values(day28Data.areas).filter((a) => a.pop >= 5000).sort((a, b) => a.now - b.now);
const d28Low = d28Areas.slice(0, 2);
const d28Calmest = day28Data.sides.at(-1);
const d28Gain = [...day28Data.sides].sort((a, b) => (b.protect - b.now) - (a.protect - a.now));
const d28Flat = day28Data.sides.filter((r) => r.protect - r.now < 0.015);
const d28The = (r) => (r.name === 'Central' ? 'downtown' : `the ${r.name}`);
const d28Res = d28q.residents;
const d28Story = {
  background: [
    'How a street feels depends on who is riding it. A 2012 report for the Mineta Transportation Institute sorts streets into four levels of traffic stress: level 1 suits children, level 2 most adults, and levels 3 and 4 only the confident. Here the calm streets are levels 1 and 2: side streets, paths, lanes protected from traffic, and quieter streets with a bike lane. A rider who keeps to them crosses a street of four lanes or more, or one posted at 35 mph, only where a signal or an all-way stop holds the traffic.',
    'From every Chicago block, the map counts the neighbors a one-mile ride reaches on any street, then the neighbors it reaches on calm streets only. The second as a share of the first is calm reach. Dark blocks are boxed in by busy streets; light ones reach most of their mile without leaving calm streets.',
    'Hover an area for its numbers. The chart’s key redraws the map with no bike lanes at all, and with every painted lane protected; a row of the chart finds its side of the city.',
  ],
  findings: [
    day28Data.finding,
    `On any street, a mile’s ride from home reaches about ${thousands(d28q.medianAll)} neighbors or more for half of Chicagoans. On calm streets only, about ${thousands(d28q.medianCalm)}.`,
    `Downtown, where nearly every street is a busy one, is the least calm: half of its residents reach ${d28Pc(d28Side.Central.now)} or more, and ${d28Pr(d28Side.Central.under25)} reach less than a quarter. Of the community areas, the lowest are the ${list(d28Low.map((a) => `${a.name} (${d28Pc(a.now)})`))}. The inset shows Uptown, where busy streets close in a few blocks at a time.`,
    `The calmest side of the city is ${d28The(d28Calmest)}: half of its residents reach ${d28Pc(d28Calmest.now)} or more. Across the city, ${d28Pr(d28.over80)} of Chicagoans reach 80% or more.`,
  ],
  possible: [
    `Bike lanes already do part of the work. With none at all, half of Chicagoans would reach ${d28Pc(d28.none)} or more; today it is ${d28Pc(d28.now)}.`,
    `Paint does not make a busy street calm. If every painted and buffered lane were protected from traffic, the figure would be ${d28Pc(d28.protect)}, and the residents who reach less than a quarter would fall from about ${thousands(d28.under25People)} to about ${thousands(d28.under25ProtectPeople)}.`,
    `${d28The(d28Gain[0]).replace(/^./, (c) => c.toUpperCase())} would gain most (${d28Pc(d28Gain[0].now)} to ${d28Pc(d28Gain[0].protect)}), then ${d28The(d28Gain[1])} (${d28Pc(d28Gain[1].now)} to ${d28Pc(d28Gain[1].protect)}). ${d28Flat.length ? `${list(d28Flat.map((r) => `${d28The(r)} (${d28Pc(r.now)} to ${d28Pc(r.protect)})`)).replace(/^./, (c) => c.toUpperCase())}, with few painted lanes to protect, would barely change.` : ''}`,
  ],
  limits: [
    'A rule, not a rider. Stress comes from a street’s class, its lanes and its bike lane. Traffic, speed, parked cars and potholes are not measured, and one-way streets are ridden both ways.',
    `One rule moves the number most. A two-lane collector without a bike lane, such as Clarendon Avenue in Uptown, counts as busy here. Counted as calm, half of Chicagoans would reach ${d28Pc(d28q.collectors)} or more.`,
    `Crossings are judged as a child would make them. At the report’s level for most adults, who will cross four lanes at 30 mph without a signal, half of Chicagoans would reach ${d28Pc(d28q.adult)} or more.`,
    `Signals come from OpenStreetMap: ${fmt(d28q.signals)} signalized intersections in the city, against the ${fmt(d28q.cdotSignals)} CDOT maintains. A signal missing from the map cuts a calm street that is in fact joined.`,
    'Neighbors, not places. A mile reaches residents, not shops, schools or stations, and a block counts once the street corner nearest to it is reached.',
  ],
};
// the plate's paragraphs: the sides, then the possible
const d28Plate = [d28Story.findings[2], d28Story.possible[1]];
d28Story.sections = [['Background', d28Story.background], ['Findings', d28Story.findings, true], ['The possible', d28Story.possible], ['What the map cannot see', d28Story.limits]];
// Every number below is computed from the plotted data (days/day29-raster/output/plate.json).
const d29 = day29Data.summary;
const d29Cls = day29Data.classes;
const d29Hot = d29Cls.at(-1), d29Cool = d29Cls[0];
const d29Side = Object.fromEntries(day29Data.sides.map((r) => [r.side, r]));
const d29SW = d29Side['Southwest Side'], d29C = d29Side.Central;
const d29Deg = (v) => `${Math.round(v)} °F`;
const d29Cas = day29Data.cas;
const d29Win = day29Data.windows;
const d29Months = (iso) => { const [y, m] = iso.split('-').map(Number); return `${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][m - 1]} ${y}`; };
const d29Story = {
  background: [
    `Landsat 8 and 9 pass over Chicago at about 11:30 in the morning and measure the temperature of whatever they see: roofs, pavement, lawns, trees and water. This plate takes every summer morning from 2024 to 2026 when the sky over the city was clear, ${d29.mornings} of them, and keeps the middle value for each spot, so no single heat wave decides the map.`,
    `A raster is a grid of pixels. Here the grid is Chicago’s own: one square per sixteenth of a mile, sixteen to the mile, fifty address numbers on a side. That is about the size of the satellite’s thermal pixel, so the map claims no finer detail than the sensor sees.`,
    `Heat makes a mile longer for anyone who cannot walk fast, stand for long or stop in the shade. The map marks the ‘L’ stations a rider using a wheelchair can use, and counts how far the people on the hottest ground walk to reach one. Hover a square for its quarter mile, a station for the people it serves, or a row of the chart to show only its ground.`,
  ],
  findings: [
    day29Data.finding,
    `The ground is not one temperature. Half of the city’s squares are ${d29Deg(d29.squareMedian)} or cooler, but they range from about ${d29Deg(d29.p5)} in the coolest twentieth to ${d29Deg(d29.p95)} in the hottest. Parks, the lakefront and streets lined with trees are cool; rail yards, warehouses, parking lots and the airports are hot.`,
    `The Southwest Side is hottest: half of its residents live on ground of ${d29Deg(d29SW.median)} or more, and ${pct(d29SW.hot)} on ${day29Data.classesF.at(-1)} °F or more. Downtown, half live on ground of ${d29Deg(d29C.median)} or less. The hottest community areas are ${list(d29Cas.slice(-3).reverse().map((c) => c.name))}; the coolest ${list(d29Cas.slice(0, 3).map((c) => c.name))}.`,
    `About ${thousands(d29Hot.pop)} Chicagoans, ${pct(d29Hot.pop / d29.pop)}, live on ground of ${day29Data.classesF.at(-1)} °F or more. ${pct(d29Hot.near)} of them live within a step-free half-mile walk of an accessible station, and half walk ${d29Hot.walk.toFixed(1)} miles or more to reach one. On ground under ${day29Data.classesF[0]} °F, ${pct(d29Cool.near)} live that close, and half walk ${d29Cool.walk.toFixed(1)} miles or less.`,
    `The inset puts one mile beside another. Around ${d29Win.clearing.place} in ${d29Win.clearing.name} the ground averages ${d29Deg(d29Win.clearing.mean)}, and none of its ${hundreds(d29Win.clearing.b_pop)} residents has a step-free half-mile walk to a station. Around ${d29Win.rogers.place} in ${d29Win.rogers.name}, beside the lake, it averages ${d29Deg(d29Win.rogers.mean)}.`,
  ],
  possible: [
    `Shade is something a city can plant. Where trees and grass cover most of a pixel, the ground was ${d29Deg(day29Data.green.leafy)} at the median; where there is almost no green, ${d29Deg(day29Data.green.bare)}. A street of trees on the way to a station makes the same mile cooler.`,
    `The hottest ground and the longest walks meet on the Southwest and Northwest Sides. There, shade on the walk, shelter at the stop and an accessible station closer to home would each shorten the mile.`,
  ],
  limits: [
    `The ground, not the air. The satellite measures the surface of roofs, pavement and grass, which in the sun runs hotter than the air a person breathes. Air temperature and humidity are what a body feels.`,
    `One moment of the day. Landsat passes at about 11:30 a.m. The afternoon is hotter, and paved ground gives its heat back at night. The map is the middle of ${d29.mornings} clear mornings, not the worst day of a heat wave.`,
    `Shade smaller than a pixel. An awning, a viaduct or a single tree over a bus stop is too small for a square of a sixteenth of a mile.`,
    `The thermal band is sensed at 100 meters and delivered at 30; a few bright roofs downtown are flagged as cloud on most mornings and left out (${day29Data.qa.clearPerPixel.fewerThan5} pixels). The O’Hare station, under the terminal, is not joined to the walk network.`,
  ],
};
d29Story.sections = [['Background', d29Story.background], ['Findings', d29Story.findings, true], ['The possible', d29Story.possible], ['What the map cannot see', d29Story.limits]];

// Every number below is computed from the plotted data (days/day30-pen-paper/output/plate.json).
const d30 = day30Data.summary;
const d30Last = day30Data.plates.at(-1);
const d30Added = day30Data.parts.filter((q) => q.added).map((q) => q.name.toLowerCase());
const d30Word = (key) => day30Data.parts.find((q) => q.key === key).word;
const d30Story = {
  background: [
    `Before the first map there was a page. The format of this atlas was planned on paper in October 2026, before the month began: one sheet in the proportions of a portrait print, four by five, with a place for everything a map needs to explain itself.`,
    `The challenge’s last theme asks for a map made with pen and paper. This plate makes that sheet the map: Chicago as a shape on its grid, State Street and Madison Street crossing it, the address numbers ticked along the edges.`,
    `Hover a part of the sketch or of the stack for what it became, or a plate in the contact sheet for its title.`,
  ],
  findings: [
    day30Data.finding,
    `The sketch already had what every plate kept: the grid’s address labels along the top and down the right, the two lines of State and Madison, a column of charts beside the map and the data under it. Its “${d30Word('inset')}” became the inset, a closer look at part of the map. ${d30Added.length === 2 ? 'Two parts' : `${d30Added.length} parts`} came later: the ${list(d30Added)}.`,
    `The first commit, on ${d30Date(d30.firstCommit)}, set up the site and the plate frame. Every plate since, from Plate I to Plate ${d30Last.plate}, is 1080 by 1350 and keeps the same header, map field, margin column and data ledger.`,
    `Laid on top of each other, the ${d30.plates} plates blur where each draws its own data and stay sharp where they agree: the frame and its rules, the address labels of the grid, State Street and Madison Street, the outline of the city.`,
  ],
  limits: [
    `The sketch shows the format as it was planned in October 2026. Some parts changed once the plates were built; the sketch is shown as it was drawn.`,
    `The photo of the sketch is straightened and its light evened out; the ink is not retouched.`,
  ],
};
d30Story.sections = [['Background', d30Story.background], ['Findings', d30Story.findings, true], ['What the sketch cannot show', d30Story.limits]];

export const plates = {
  1: {
    file: 'day01-the-doors',
    render: (o) => renderDay01({ ...day01Data, finding: d1Finding, findings: d1Story.findings, boundary: cityBoundary.rings, sequences: lineSequences.lines, feedDate: lineSequences.feed_date }, o),
    subtitle: 'Which ‘L’ stations can a rider who cannot take the stairs use?',
    finding: d1Finding,
    story: d1Story,
    ledger: [
      ['Source', `CTA – List of 'L' Stops, Chicago Data Portal · ${day01Data.ledger.dataset_id} · pulled ${day01Data.ledger.pulled}`, day01Data.ledger.url],
      ['Units', day01Data.ledger.units],
      ['Method', 'Stops merged to stations; a station is vertically accessible only if every platform is flagged accessible.'],
      ['Grid', GRID_NOTE],
      ['Limits', `City of Chicago, ${cityBoundary.source} · ${cityBoundary.dataset_id} · pulled ${cityBoundary.pulled}`, cityBoundary.url],
      ['Order', `CTA GTFS schedule, feed of ${lineSequences.feed_date}; State/Lake, not scheduled, placed by position.`, 'https://www.transitchicago.com/developers/gtfs/'],
      ['Caveat', 'The ADA flag lags CTA’s own count (110 of 146 accessible, Aug 2026) and still marks Austin (Green), reopened accessible, as non-accessible.'],
      ['CTA', [
        ['ASAP', 'https://www.transitchicago.com/accessibility/asap/'],
        ['update, 31 Jul 2024', 'https://www.transitchicago.com/cta-releases-updated-all-stations-accessibility-program'],
        ['Austin reopens, 7 Aug 2026', 'https://www.transitchicago.com/ctas-austin-green-line-station-reopened-and-fully-accessible/'],
      ]],
    ],
    page: {
      chart: { title: 'Non-accessible stations by line', note: 'Route order from the outer terminal · Gap indicates a branch · Interchange stations count once per line', colorNote: ', marked in black' },
      inset: { title: 'Inset · The Loop and River North' },
    },
    csv: () =>
      csv([
        ['station_id', 'name', 'lines', 'step_free', 'lat', 'lon', 'x_address', 'y_address'],
        ...day01Data.stations.map((s) => [s.id, s.name, s.lines.join(' '), s.ada, s.lat, s.lon, s.x, s.y]),
      ]),
  },
  2: {
    file: 'day02-the-half-mile-promise',
    render: (o) => renderDay02({ ...day02Data, findings: d2Story.findings, boundary: cityBoundary.rings }, o),
    subtitle: 'Which bus routes carry the city, and how often does the bus come?',
    finding: day02Data.finding,
    story: d2Story,
    ledger: [
      ['Source', `CTA – Ridership – Bus Routes – Daily Totals by Route, Chicago Data Portal · ${day02Data.ledger.dataset_id} · pulled ${day02Data.ledger.pulled}`, day02Data.ledger.url],
      ['Units', `Average weekday riders per route, ${monthSpan(day02Data.window)}: weekday rides divided by weekdays. A route that runs part of the year is averaged over the whole year.`],
      ['Service', `CTA GTFS schedule, feed of ${day02Data.gtfs.feedDate}, on Wednesday ${day02Data.gtfs.refDay}: trips, bus-hours (first to last stop) and the midday interval, 300 minutes divided by the trips each way starting 10:00–15:00. ’L’ lines from the same feed.`, day02Data.gtfs.url],
      ['Method', 'One shape per route: the longest pattern carrying at least a quarter of its direction’s trips, plus the other direction where it runs on another street (one-way pairs, end loops). Routes on a shared street overlap, most frequent on top.'],
      ['Grid', GRID_NOTE],
      ['Limits', `City of Chicago, ${cityBoundary.source} · ${cityBoundary.dataset_id} · pulled ${cityBoundary.pulled}`, cityBoundary.url],
      ['Caveat', `Riders are boardings on the whole route, not the load on any one street. Ridership runs to ${day02Data.window[1]}; service is a later schedule. ${d2NotDrawn.length} event and seasonal routes (${d2NotDrawn.map((r) => r.id).join(', ')}) count in the totals but do not run on the reference day and are not drawn. Coverage is straight-line distance, not a walk.`],
      ['CTA', [
        ['Frequent Network', 'https://www.transitchicago.com/frequent/'],
        ['launch, 2 Mar 2025', 'https://www.transitchicago.com/cta-launches-new-frequent-network-for-buses/'],
        ['20 routes, 17 Dec 2025', 'https://www.transitchicago.com/cta-ready-to-close-out-2025-with-full-frequent-network-and-expanded-service-on-additional-bus-routes/'],
        ['24 routes, 18 Aug 2026', 'https://www.transitchicago.com/cta-bolsters-frequent-network-with-four-additional-routes-by-end-of-2026/'],
        ['Better Streets for Buses', 'https://www.transitchicago.com/betterstreetsforbuses/'],
        ['target corridors, 27 Jun 2024', 'https://www.transitchicago.com/cta-and-cdot-announce-better-streets-for-buses-target-design-corridors/'],
        ['Michigan Avenue bus lane, 30 Sep 2026', 'https://www.transitchicago.com/mayor-brandon-johnson-cdot-to-install-dedicated-bus-lane-on-michigan-avenue-bringing-more-reliable-cta-bus-service-to-the-loop/'],
      ]],
    ],
    page: {
      chart: { title: 'Average weekday riders by route', note: `Ridership for the ${d2.halfRoutes} busiest routes, which carry half the riders · Outline shows ${day02Data.benchmarkYear} ridership · Shade shows midday frequency` },
      inset: { title: 'Inset · The Loop and Michigan Avenue' },
    },
    csv: () =>
      csv([
        ['route', 'name', 'rank', 'weekday_riders', `weekday_riders_${day02Data.benchmarkYear}`, 'trips', 'bus_hours', 'riders_per_bus_hour', 'midday_interval_min', 'tier', 'length_mi'],
        ...day02Data.routes.map((r) => [r.id, r.name, r.rank, r.riders, r.ridersBench ?? '', r.trips, r.vehHours, r.perHour, r.interval ?? '', r.tier, r.lengthMi]),
      ]),
  },
  3: {
    file: 'day03-the-accessible-city',
    render: (o) => renderDay03({ ...day03Data, findings: d3Story.findings, boundary: cityBoundary.rings }, o),
    subtitle: 'How much of Chicago is a short walk from a vertically accessible ‘L’ station?',
    finding: day03Data.finding,
    story: d3Story,
    ledger: [
      corrected(`As first published: 26% of Chicagoans within a half-mile walk of an ‘L’ station (now ${pct(d3.nearShare)}) and about 115,000 people near non-accessible stations only (now about ${thousands(d3.nearNonAccessible)}).`),
      ['Source', `CTA – List of 'L' Stops, Chicago Data Portal · ${day03Data.ledger.dataset_id} · pulled ${day03Data.ledger.pulled}`, day03Data.ledger.url],
      ['Walk', `OpenStreetMap walk network, Geofabrik extract of ${day03Data.osm.extract}, filtered with OSMnx’s walk rules. A half mile is ${Math.round(day03Data.walkM)} m along the network. Step-free: the same network without its ${fmt(day03Data.network.stairs)} mapped stair segments and ${day03Data.network.wheelchairNo} ways tagged wheelchair=no; its ${day03Data.network.elevators} mapped elevators and all ramps are kept. © OpenStreetMap contributors (ODbL).`, day03Data.osm.url],
      ['People', `2020 Census, Redistricting Data (P.L. 94-171): ${fmt(d3.residents)} residents in ${fmt(day03Data.census.blocks)} blocks, each placed by the walk from its internal point. Ambulatory difficulty: ACS 2020–2024 5-year, table B18105, by tract, spread over blocks by population.`, 'https://www.census.gov/programs-surveys/decennial-census/about/rdo/summary-files.html'],
      ['Method', `Each station joins the network at its nearest walkway, and the walk to it counts. A station is vertically accessible as on Plate I: every platform flagged accessible (an elevator or ramp from the street). Walksheds are the reached streets widened by 40 m (about one lot depth), clipped to the city limits. The network reaches a mile past the city limits; ${day03Data.leftOut.length - 1} suburban stations beyond it are left out, as is O’Hare, whose station inside the terminal is about 1 km from the nearest mapped walkway. No one in Chicago lives within a half mile of any of them.`],
      ['Grid', GRID_NOTE],
      ['Limits', `City of Chicago, ${cityBoundary.source} · ${cityBoundary.dataset_id} · pulled ${cityBoundary.pulled}`, cityBoundary.url],
      ['Caveat', 'The step-free walk is an upper bound: OSM records stairs, not every missing curb ramp or elevator outage. The ADA flag lags CTA’s own count (110 of 146 accessible, Aug 2026) and still marks Austin (Green) non-accessible. Ambulatory-difficulty counts are estimates with wide margins.'],
      ['CTA', [
        ['ASAP', 'https://www.transitchicago.com/accessibility/asap/'],
        ['Austin reopens, 7 Aug 2026', 'https://www.transitchicago.com/ctas-austin-green-line-station-reopened-and-fully-accessible/'],
      ]],
    ],
    page: {
      chart: { title: 'Residents near each line', note: D3_CHART_NOTE },
      inset: { title: `Inset · ${D3_INSET.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()).replace(' And ', ' and ')}` },
    },
    csv: () =>
      csv([
        ['station_id', 'name', 'lines', 'step_free', 'residents_nearest_half_mile', 'near_non_accessible_only', 'x_address', 'y_address'],
        ...day03Data.stations.map((s) => [s.id, s.name, s.lines.join(' '), s.ada, s.residents, s.nearNonAccessible, s.x, s.y]),
      ]),
  },
  4: {
    file: 'day04-where-it-keeps-happening',
    render: (o) => renderDay04({ ...day04Data, findings: d4Story.findings, boundary: cityBoundary.rings }, o),
    subtitle: 'Which Chicago streets keep hurting the people who walk and bike on them?',
    finding: day04Data.finding,
    story: d4Story,
    ledger: [
      ['Source', `Traffic Crashes – People and Traffic Crashes – Crashes, Chicago Data Portal · ${day04Data.sources.people.id}, ${day04Data.sources.crashes.id} · pulled ${day04Data.asOf}`, day04Data.sources.people.url],
      ['People', `Everyone walking or biking whom police recorded as killed or seriously injured (fatal or incapacitating) from ${day04Data.window.join(' to ')}: ${fmt(d4.people)} people. ${day04Data.dropped.noCoordinates + day04Data.dropped.outsideCity} without a usable location are left out.`],
      ['Deaths', `CDOT’s Vision Zero fatality list (${day04Data.sources.visionZero.id}): a death within 30 days of the crash, expressways excluded. Each death on the list is matched to the police record by id, or by time and place; ${d4.deathsAdded} with no police KSI record are added at the list’s location. ${d4.deathsPoliceNotOnList} people police recorded as killed but CDOT does not list stay in the count as seriously injured.`, day04Data.sources.visionZero.url],
      ['Clusters', `HDBSCAN on each person’s position (minimum ${day04Data.params.minCluster} people, ${day04Data.params.minSamples} samples, leaf selection). ${d4.clusters} of the ${d4.clustersFound} clusters it finds hold in at least half of 200 refits on 80% of the data and are drawn. Each is drawn along the streets that join its people: the shortest paths along OpenStreetMap streets that link them all (a minimum spanning tree), ${fmt(d4.clusterMiles)} miles in all.`],
      ['Network', `CDOT High Injury Network, 2025: the 34 corridors listed in its annual report, drawn along OpenStreetMap streets (extract of ${day04Data.sources.osm.extract}) between their cross streets, ${d4.hinMiles.toFixed(1)} miles. A person is on it within 75 feet, CDOT’s own buffer; a cluster is on it when a quarter of its people are.`, CDOT_REPORT],
      ['Bus stops', `CTA GTFS, feed of ${day04Data.sources.gtfs.feedDate}: people walking within 30 m (about 100 ft) of a bus stop, against the share of OpenStreetMap street length that close to one.`, day04Data.sources.gtfs.url],
      ['Grid', GRID_NOTE],
      ['Limits', `City of Chicago, ${cityBoundary.source} · ${cityBoundary.dataset_id} · pulled ${cityBoundary.pulled}`, cityBoundary.url],
      ['Caveat', 'Counts, not rates. Police-reported crashes on city streets only. Serious injuries as recorded at the scene. The network is drawn from CDOT’s list of corridors, not from CDOT’s own file.'],
      ['CDOT', [
        ['Chicago Traffic Crashes Annual Report, Fall 2025', CDOT_REPORT],
        ['Vision Zero fatalities', day04Data.sources.visionZero.url],
      ]],
    ],
    page: {
      chart: { title: 'The largest clusters', note: D4_CHART_NOTE },
      inset: { title: `Inset · ${titleCase(D4_INSET)}` },
    },
    csv: () =>
      csv([
        ['rank', 'name', 'community_area', 'people', 'walking', 'biking', 'killed', 'after_dark_share', 'hit_and_run_share', 'on_hin_share', 'on_hin', 'stability', 'street_miles'],
        ...day04Data.clusters.map((c) => [c.rank, c.name, c.community, c.people, c.walk, c.bike, c.killed, c.night, c.hitRun, c.hinShare, c.onHin, c.stability, c.miles]),
      ]),
  },  5: {
    file: 'day05-the-signal-you-must-see',
    render: (o) => renderDay05({ ...day05Data, findings: d5Story.findings.slice(1, 3), boundary: cityBoundary.rings, sequences: lineSequences.lines }, o), // the first finding repeats the headline
    subtitle: 'At how many of Chicago’s crossings must you see the signal to know when to walk?',
    finding: day05Data.finding,
    story: d5Story,
    ledger: [
      corrected(`As first published: 1,330 crossings within one block of transit, 8% of them with an APS (now ${fmt(d5.priority)} and ${pct(d5.priorityAps / d5.priority)}). The headline is unchanged.`, false),
      ['APS', `CDOT, Chicago APS Semi-Annual Report, June 2026: ${d5.cdot.aps} intersections with APS and their install dates (Appendix A), as of ${d5Date(d5.cdot.asOf)}; ChicagoAPS.org, list as of ${d5Date(d5.listedAsOf)}: ${d5.listedNow}. Each is placed by its street names, or its address on the grid, on the nearest signalized crossing; two could not be placed.`, d5Src.report],
      ['Signals', `OpenStreetMap, Geofabrik extract of ${day05Data.osmDate}: signal and signalized-crosswalk nodes within 80 m of each other form one crossing; it counts when a crosswalk there has a walk signal. ${fmt(d5.signals)} crossings, against CDOT’s ${fmt(d5.cdot.signals)}. © OpenStreetMap contributors (ODbL).`, 'https://download.geofabrik.de/north-america/us/illinois.html'],
      ['Block', 'The court order’s 1/8 mile, 201 m, walked on the OpenStreetMap walk network (as Plate III), from each station’s mapped point.'],
      ['Track', `‘L’ lines: CTA GTFS rail shapes, feed of ${lineSequences.feed_date}, every shape carrying at least a tenth of its line’s trips (as Plate II).`, 'https://www.transitchicago.com/developers/gtfs/'],
      ['Transit', 'The order’s transit priority: CTA ‘L’ stations, Metra stations (Metra GTFS), Pace Pulse stops (Pace GTFS), crossings of two CTA bus routes (CTA GTFS), and streets passing under the elevated ‘L’ (OpenStreetMap).'],
      ['People', 'Vision difficulty: ACS 2020–2024 5-year, table B18103, by tract, spread over 2020 Census blocks by population; each block is placed by the walk from its internal point.', 'https://www.census.gov/programs-surveys/acs/data/summary-file.html'],
      ['Grid', GRID_NOTE],
      ['Limits', `City of Chicago, ${cityBoundary.source} · ${cityBoundary.dataset_id} · pulled ${cityBoundary.pulled}`, cityBoundary.url],
      ['Caveat', `Installed is not compliant: the court monitor found none of ${d5.monitor.inspected} inspected APS fully compliant. The signal count is OpenStreetMap’s, not the City’s.`],
      ['Court', [
        ['Remedial Plan Order, 29 May 2025', d5Src.order],
        ['Monitor report, Plan Year 1', d5Src.monitor],
        ['ChicagoAPS.org locations', d5Src.site],
      ]],
    ],
    page: {
      chart: { title: D5_CHART_TITLE, note: D5_CHART_NOTE },
      inset: { title: `Inset · ${titleCase(D5_INSET)}` },
    },
    csv: () =>
      csv([
        ['x_address', 'y_address', 'aps', 'name', 'year_installed', 'transit_priority', 'within_block_of_station', 'added_not_in_osm'],
        ...day05Data.signals.map((p) => [p.x, p.y, p.aps, p.name ?? '', p.year ?? '', p.priority, p.nearStation, p.added]),
      ]),
  },
  6: {
    file: 'day06-surface-lines-1929',
    render: (o) => renderDay06({ ...day06Data, findings: d6Story.findings.slice(1, 3), boundary: cityBoundary.rings, qaRight: `${day06Data.qaRight.only1929}/40 and ${day06Data.qaRight.todayOnly}/40 right` }, o),
    subtitle: 'How much of today’s CTA bus network still runs where the Chicago Surface Lines’ streetcars ran?',
    finding: day06Data.finding,
    story: d6Story,
    ledger: [
      ['CSL', 'Chicago Surface Lines (CSL): the city’s streetcar company from 1914, when the street railways merged, until the CTA took it over on 1 October 1947. The last streetcar ran on 21 June 1958.', 'https://www.transitchicago.com/facts/'],
      ['Map', `System of Chicago Surface Lines, the CSL’s system map of 1929, about 1:104,500; scan by the University of Minnesota Borchert Map Library, ${day06Data.scan.size.join(' × ')} px. Published 1929 with notice, so in the public domain in the US. The same map is at the Osher Map Library.`, day06Data.scan.record],
      ['Fit', 'Georeferenced to the address grid on the sheet’s own margin street numbers, then points along OpenStreetMap’s arterials snapped to the red lines across the street. The Loop is read from the map’s Central District inset.'],
      ['Streets', `OpenStreetMap, Geofabrik extract of ${day06Data.osmDate}, drivable named streets. A street is a CSL line where red ink runs along it on the 1929 map for at least half its length, over a quarter mile. © OpenStreetMap contributors (ODbL).`, 'https://download.geofabrik.de/north-america/us/illinois.html'],
      ['Today', `CTA bus routes as on Plate II, GTFS feed of ${day06Data.gtfs.feedDate}, on the street where a route runs along it.`, day06Data.gtfs.url],
      ['Miles', 'Street-miles inside today’s city, counted so both roadways of a divided street count once. Expressways and Lake Shore Drive are left out.'],
      ['Grid', GRID_NOTE],
      ['Limits', `City of Chicago, ${cityBoundary.source} · ${cityBoundary.dataset_id} · pulled ${cityBoundary.pulled}`, cityBoundary.url],
      ['Caveat', `Checked by eye on 80 random streets: ${day06Data.qaRight.only1929}/40 “CSL only” and ${day06Data.qaRight.todayOnly}/40 “CTA only” right. The few dashed CSL bus lines can be missed. The map shows the CSL network in 1929 only. ${Math.round(d6.offSheetMiles)} miles of streets around O’Hare are off the map.`],
      ['Sources', [
        ['UMN scan', day06Data.scan.record],
        ['Osher Map Library', day06Data.scan.osher],
        ['CTA accessibility', day06Data.ctaAccessUrl],
        ['CTA facts and dates', 'https://www.transitchicago.com/facts/'],
        ['CTA at 75', 'https://www.transitchicago.com/75th/'],
        ['WBEZ, The great years of Chicago streetcars', 'https://www.wbez.org/culture/2012/10/03/the-great-years-of-chicago-streetcars'],
      ]],
    ],
    page: {
      chart: { title: D6_CHART_TITLE, note: D6_CHART_NOTE },
      inset: { title: `Inset · ${titleCase(D6_INSET).replace(' To ', ' to ')}` },
    },
    csv: () => {
      const len = (p) => p.slice(1).reduce((n, q, i) => n + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0) / 800;
      const by = new Map();
      for (const sg of day06Data.segments) by.set(`${sg.name}|${sg.kind}`, (by.get(`${sg.name}|${sg.kind}`) ?? 0) + len(sg.path));
      return csv([['street', 'kind', 'miles_approx'], ...[...by].map(([k, v]) => [...k.split('|'), v.toFixed(2)])]);
    },
  },
  7: {
    file: 'day07-the-doors-right-now',
    render: (o) => renderDay07({ ...day07Data, findings: d7Story.findings.slice(1, 3), boundary: cityBoundary.rings }, o), // the first finding repeats the headline
    subtitle: 'At one moment, which accessible ‘L’ stations could a rider who cannot take the stairs not use?',
    finding: day07Data.finding,
    story: d7Story,
    ledger: [
      corrected(`As first published: about 15,600 residents lost the step-free half mile (now about ${d7Hundreds(d7.lost)}). The alerts, the stations and the timed run are unchanged.`),
      ['Alerts', `CTA Customer Alerts API, active alerts at ${d7At} (Chicago time): ${d7.elevatorAlerts} with the impact “Elevator Status”, for ${d7.elevators} elevators at ${d7.stationsWithOutage} stations. No key needed.`, day07Data.source.url],
      ['Platforms', `CTA List of ‘L’ Stops · ${day07Data.stops.id} · pulled ${day07Data.stops.pulled}. Each stop is one platform direction, named by its terminals. An alert closes the stops its words name (a terminal, or a line without a direction); a street elevator, or an elevator with no platform named, closes every stop.`, day07Data.stops.url],
      ['Run', d7Run.live ? `Timed: from the pull to the plate data in ${d7Run.minutes.toFixed(1)} minutes, inside the challenge’s ten.` : `Rebuilt from the saved pull of ${d7At}; the timed run is recorded in the notebook.`],
      ['Walk', `As Plate III: a step-free half mile (${Math.round(day07Data.walkM)} m) on the OpenStreetMap walk network, Geofabrik extract of ${day07Data.osm.extract}, rerun without the stations that lost every platform. © OpenStreetMap contributors (ODbL).`, 'https://download.geofabrik.de/north-america/us/illinois.html'],
      ['Track', `‘L’ lines: CTA GTFS rail shapes, feed of ${day07Data.gtfs.feedDate}, every shape carrying at least a tenth of its line’s trips (as Plates II and V).`, 'https://www.transitchicago.com/developers/gtfs/'],
      ['People', '2020 Census blocks, placed by the walk from their internal point. Ambulatory difficulty: ACS 2020–2024 5-year, table B18105, by tract, spread over blocks by population.', 'https://www.census.gov/programs-surveys/acs/data/summary-file.html'],
      ['Grid', GRID_NOTE],
      ['Limits', `City of Chicago, ${cityBoundary.source} · ${cityBoundary.dataset_id} · pulled ${cityBoundary.pulled}`, cityBoundary.url],
      ['Caveat', 'The alerts describe elevators in words; the match to platforms is a rule, checked by eye on each run. An outage counts from the alert’s start. Residents outside Chicago are not counted.'],
      ['Sources', [
        ['CTA alerts API', 'https://www.transitchicago.com/developers/alerts/'],
        ['CTA accessibility (ASAP)', 'https://www.transitchicago.com/accessibility/asap/'],
      ]],
    ],
    page: {
      chart: { title: d7ChartTitle(), note: D7_CHART_NOTE },
      inset: { title: `Inset · ${d7InsetTitle()}` },
    },
    csv: () =>
      csv([
        ['station_id', 'station', 'lines', 'scope', 'elevator', 'out_since', 'hours_out', 'estimated_return', 'residents_lose_step_free', 'residents_one_direction', 'alert_ids'],
        ...day07Data.outages.map((o) => [o.id, o.short, o.lines.join(' '), o.scope, o.description, o.start, o.ageHours, o.estimatedReturn ?? '', o.lost, o.oneDirection, o.alerts.join(' ')]),
      ]),
  },
  8: {
    file: 'day08-chicago-2038',
    render: (o) => renderDay08({ ...day08Data, findings: d8Story.findings.slice(1, 3), boundary: cityBoundary.rings }, o), // the first finding repeats the headline
    subtitle: 'If CTA keeps its promise of an accessible ‘L’ by 2038, who gains a step-free walk to a station, and how much of the promise has a date?',
    finding: day08Data.finding,
    story: d8Story,
    ledger: [
      corrected(`As first published: 22% of Chicagoans within a step-free half mile of a station today (now ${pct(d8.todayShare)}), and 64% of the gain at stations with no date or no money (now ${pct(d8.noDateShare)}).`),
      ['Promise', 'CTA, All Stations Accessibility Program (ASAP) Strategic Plan, 2024 update, Table 5: each non-accessible station by phase. Phase dates and funding from CTA’s ASAP page; Racine (Blue) and Austin (Green) accessible per CTA’s releases of October 2025 and 7 August 2026.', day08Data.asap.plan],
      ['Extension', 'Red Line Extension: four stations at 103rd, 111th, Michigan Avenue and 130th (CTA RLE FAQ), placed where the extension’s alignment, as mapped in OpenStreetMap (railway=construction), crosses those streets. Opening 2030.', day08Data.asap.rleFaq],
      ['Stations', `CTA List of ‘L’ Stops · ${day08Data.source.id} · pulled ${day08Data.source.pulled}; accessible as on Plate I, an elevator or ramp to every platform.`, day08Data.source.url],
      ['Walk', `As Plate III: a step-free half mile (${Math.round(day08Data.walkM)} m) on the OpenStreetMap walk network, Geofabrik extract of ${day08Data.osm.extract}, rerun after each step. © OpenStreetMap contributors (ODbL).`, 'https://download.geofabrik.de/north-america/us/illinois.html'],
      ['Sea', 'The step-free walk to the nearest station once every station is accessible, on a 40 m grid, with a line every eighth of a mile from 5/8 to 4 miles and an ink line every half mile.'],
      ['Track', `CTA GTFS rail shapes, feed of ${day08Data.gtfs.feedDate}; the extension dashed.`, 'https://www.transitchicago.com/developers/gtfs/'],
      ['People', '2020 Census blocks, placed by the walk from their internal point.', 'https://www.census.gov/programs-surveys/decennial-census/about/rdo/summary-files.html'],
      ['Grid', GRID_NOTE],
      ['Limits', `City of Chicago, ${cityBoundary.source} · ${cityBoundary.dataset_id} · pulled ${cityBoundary.pulled}`, cityBoundary.url],
      ['Sources', [
        ['CTA accessibility (ASAP)', day08Data.asap.page],
        ['ASAP Strategic Plan, 2024', day08Data.asap.plan],
        ['Red Line Extension FAQ', day08Data.asap.rleFaq],
        ['CTA release on State/Lake, Dec 2025', 'https://www.transitchicago.com/construction-to-begin-in-january-on-new-fully-accessible-statelake-cta-station/'],
        ['CTA release on Austin (Green), Aug 2026', 'https://www.transitchicago.com/ctas-austin-green-line-station-reopened-and-fully-accessible/'],
        ['CTA release on Racine (Blue), Oct 2025', 'https://www.transitchicago.com/-racine-blue-line-main-stationhouse-reopens-with-accessibility-improvements-and-vivid-public-artwork-/'],
      ]],
    ],
    page: {
      chart: { title: d8ChartTitle(), note: D8_CHART_NOTE },
      inset: { title: `Inset · ${d8InsetTitle()}` },
    },
    csv: () =>
      csv([
        ['station_id', 'station', 'lines', 'step', 'year', 'residents_gained', 'residents_2038'],
        ...day08Data.stations.map((s) => [s.id, s.short, s.lines.join(' '), s.phaseLabel, s.year ?? '', s.gain, s.residents]),
      ]),
  },
  9: {
    file: 'day09-where-the-grid-frays',
    render: (o) => renderDay09({ ...day09Data, findings: d9Story.findings.slice(1, 3), boundary: cityBoundary.rings }, o), // the first finding repeats the headline
    subtitle: 'Chicago’s grid runs on past the city limit, a road every mile. Does the bus run on with it?',
    finding: day09Data.finding,
    story: d9Story,
    ledger: [
      ['Service', `Bus and train schedules (GTFS) from CTA (${day09Data.feeds.cta.snapshot}), Metra (${day09Data.feeds.metra.snapshot}) and Pace (${day09Data.feeds.pace.snapshot}), for ${d9Day(day09Data.serviceDay)}, between ${d9Hours} For each route, the map uses the busiest stop within a quarter mile of a home, or half a mile for trains, and counts its departures per hour in one direction. The counts for all nearby routes are then added together.`, [['CTA', day09Data.feeds.cta.url], ['Metra', day09Data.feeds.metra.url], ['Pace', day09Data.feeds.pace.url]]],
      ['Black line', 'The line surrounds the places with four or more buses and trains an hour, checked at points spaced a tenth of a mile apart. Areas smaller than half a square mile are not drawn.'],
      ['People', `Population comes from the 2020 Census, which counts ${fmt(d9.residents)} residents in Cook, DuPage, Kane, Lake, McHenry and Will counties, block by block.`, 'https://www.census.gov/programs-surveys/decennial-census/about/rdo/summary-files.html'],
      ['Grid', 'Each square is one square mile, measured from State and Madison, where Chicago’s address numbers begin. The grid lines are eight miles apart and are labeled with the addresses they would carry.'],
      ['Limits', `City of Chicago, ${cityBoundary.source} · ${cityBoundary.dataset_id} · pulled ${cityBoundary.pulled}`, cityBoundary.url],
    ],
    page: {
      chart: { title: D9_CHART_TITLE, note: D9_CHART_NOTE },
      inset: { title: `Inset · ${D9_INSET}` },
    },
    csv: () =>
      csv([
        ['x_mile', 'y_mile', 'place', 'in_chicago', 'residents', 'vehicles_per_hour', 'last_departure_h', 'frequent_share'],
        ...day09Data.cells.map((c) => [c.x, c.y, c.where, c.chicago, c.pop, c.tph, c.last ?? '', c.freq]),
      ]),
  },
  10: {
    file: 'day10-the-line-printer',
    render: (o) => renderDay10({ ...day10Data, findings: d10Story.findings.slice(1, 3), boundary: cityBoundary.rings }, o), // the first finding repeats the headline
    subtitle: 'At nine at night, how long until a rider who cannot take the stairs is moving? Chicago printed one character per block, as the first computer maps were.',
    finding: day10Data.finding,
    story: d10Story,
    ledger: [
      corrected(`As first published: about 359,000 residents over 15 minutes (now about ${thousands(d10.over15)}). The headline is unchanged. The correction was made later, outside the logged session.`),
      ['Service', `CTA bus and train schedule (GTFS), feed of ${day10Data.gtfs.snapshot}, for ${d10Day(day10Data.serviceDay)}, departures from 8:30 to 9:30 p.m.: ${day10Data.gtfs.routes} routes. Trains count only at accessible stations, as on Plate VIII (Racine and Austin included).`, day10Data.gtfs.url],
      ['Walk', `Step-free (no stairs) on the OpenStreetMap walk network, Geofabrik extract of ${day10Data.osm}, from each block’s center to each route’s nearest stop within four blocks (half a mile), at 3 feet a second. © OpenStreetMap contributors (ODbL).`, 'https://download.geofabrik.de/north-america/us/illinois.html'],
      ['Speed', 'Manual on Uniform Traffic Control Devices (2009), section 4E.06: a walking speed of 3 feet a second for the whole crossing time (paragraph 14); 3.5 feet a second for clearance, slower where people who walk slower or use wheelchairs routinely cross.', day10Data.sources.mutcd],
      ['Buses', 'CTA: all of its buses and railcars are accessible.', 'https://www.transitchicago.com/accessibility/'],
      ['Wait', 'Half the scheduled time between buses or trains at that stop, in one direction; each block keeps the route with the least walk plus wait.'],
      ['People', `2020 Census: ${fmt(d10.residents)} residents, placed by their block’s internal point; difficulty walking from ACS 2020–2024 (B18105), allocated to blocks by population (an estimate). Blocks with no walkway within 100 m print blank.`, 'https://www.census.gov/programs-surveys/decennial-census/about/rdo/summary-files.html'],
      ['Print', 'One character per block of an eighth of a mile, measured from State & Madison. Tone by overprinting, after SYMAP: Howard Fisher and Betty Benson, begun after a 1963 training session at Northwestern, released by the Harvard Laboratory for Computer Graphics in 1966.'],
      ['SYMAP', [['Harvard GSD on the Laboratory', 'https://www.gsd.harvard.edu/2024/11/a-new-way-of-seeing-the-laboratory-for-computer-graphics-and-spatial-analysis'], ['Esri ArcNews', 'https://www.esri.com/about/newsroom/arcnews/celebrating-the-advent-of-digital-mapping'], ['Map Happenings on line-printer maps', 'https://maphappenings.com/2023/11/02/computer-based-mapping/']]],
      ['Sides', 'Chicago’s 77 community areas in nine sides, as grouped on Wikipedia (an unofficial grouping; the traditional sides are three).', day10Data.sources.sides],
      ['Limits', `City of Chicago, ${cityBoundary.source} · ${cityBoundary.dataset_id} · pulled ${cityBoundary.pulled}`, cityBoundary.url],
      ['Made', 'From start to finish in one command-line session with an AI coding assistant: every prompt, verbatim.', 'https://github.com/amitrm/2026-30d-maps/blob/main/days/day10-prompting/prompts.md'],
    ],
    page: {
      chart: { title: D10_CHART_TITLE, note: D10_CHART_NOTE, colorNote: ` ${D10_COLOR_NOTE}` },
      inset: { title: `Inset · ${day10Data.inset.title}` },
    },
    csv: () =>
      csv([
        ['col', 'row', 'x_address', 'y_address', 'class', 'minutes_until_moving_at_9pm'],
        ...day10Data.rows.flatMap((r) => [...r.s].map((ch, i) => [r.col + i, r.row, ch]).filter(([, , ch]) => ch !== ' ').map(([c, row, ch]) => [c, row, (c + 0.5) * 100, Math.round(d10Addr((row + 0.5) / 8)), +ch, day10Data.classLabels[+ch]])),
      ]),
  },
  11: {
    file: 'day11-what-you-hear-while-you-wait',
    render: (o) => renderDay11({ ...day11Data, findings: d11Story.findings.slice(1, 3), boundary: cityBoundary.rings, sequences: lineSequences.lines }, o), // the first finding repeats the headline
    subtitle: 'Expressways, the ‘L’, freight trains and aircraft: how loud is it where Chicago waits for a train or a bus?',
    finding: day11Data.finding,
    story: d11Story,
    ledger: [
      ['Noise', 'Bureau of Transportation Statistics, National Transportation Noise Map, 2022 release: road noise from 2023 traffic counts, rail (freight, commuter and the ‘L’) and aviation from 2022. A model of the 24-hour average sound level (LAeq) on 30 m squares, nothing below 45 dB; the three combined by sound energy.', day11Data.sources.bts],
      ['Method', `Each point reads the median within ${day11Data.thresholds.radiusM} m (about half a block): the model puts the listener on the track or roadway, where one square reads 80–95 dB and the next about 60. Each map dot is one block of an eighth of a mile, the energy average of that surface over the block; the inset averages over half a block.`, day11Data.sources.btsDoc],
      ['Stations', `CTA GTFS platforms, feed of ${day11Data.gtfsDate}; each of the ${d11.stations} city stations reads its loudest platform (State/Lake, missing from the feed, its station point). Accessible as on Plate VIII.`, 'https://www.transitchicago.com/developers/gtfs/'],
      ['Check', 'Chicago Department of Aviation, Airport Noise Management System, Midway quarterly report, 4th quarter 2025: aircraft day-night average (DNL) at 13 monitors, 12 months to December 2025; monitors placed by their street addresses (Census geocoder).', day11Data.sources.midway],
      ['People', `2020 Census: ${fmt(d11.residents)} residents, read at each block’s internal point.`, 'https://www.census.gov/programs-surveys/decennial-census/about/rdo/summary-files.html'],
      ['Levels', [
        ['EPA, levels document (1974)', day11Data.sources.epa],
        ['FAA, 14 CFR Part 150, Appendix A', 'https://www.ecfr.gov/current/title-14/chapter-I/subchapter-I/part-150/appendix-Appendix%20A%20to%20Part%20150'],
        ['HUD, 24 CFR 51 Subpart B', 'https://www.ecfr.gov/current/title-24/subtitle-A/part-51/subpart-B'],
      ]],
      ['Sources', [
        ['Phan & Jones (2017), noise inside CTA trains', day11Data.sources.ctaStudy],
        ['Orange Line on freight rights-of-way (chicago-l.org)', 'https://www.chicago-l.org/operations/lines/midway.html'],
      ]],
      ['Grid', GRID_NOTE],
      ['Limits', `City of Chicago, ${cityBoundary.source} · ${cityBoundary.dataset_id} · pulled ${cityBoundary.pulled}`, cityBoundary.url],
    ],
    page: {
      chart: { title: D11_CHART_TITLE, note: D11_CHART_NOTE },
      inset: { title: `Inset · ${D11_INSET}` },
    },
    csv: () =>
      csv([
        ['station_id', 'station', 'lines', 'accessible', 'db_24h_median_90m', 'db_24h_point', 'road_only_median_90m', 'rail_only_median_90m', 'aviation_only_median_90m', 'loudest_source'],
        ...day11Data.stations.map((s) => [s.id, s.short, s.lines.join(' '), s.ada, ...[s.db, s.point, s.road, s.rail, s.aviation].map((v) => (v < 45 ? '<45' : v)), s.source]),
      ]),
  },
  12: {
    file: 'day12-who-fixes-the-sidewalk',
    render: (o) => renderDay12({ ...day12Data, findings: d12Story.findings.slice(1, 3) }, o), // the first finding repeats the headline
    subtitle: 'Fifty aldermen get the same money each. How much of it went to the sidewalks, and who asks the city instead?',
    finding: day12Data.finding,
    story: d12Story,
    ledger: [
      ['Menu', `City of Chicago menu program reports, ${d12.years[0]}–${d12.years[1]}, compiled and categorized by Ward Wise, a Chi Hack Night group (MIT license). Costs as listed. Sidewalks: Ward Wise’s “Sidewalk Repair”; crossings: “Pedestrian Infrastructure” (bump-outs, refuge islands, crosswalk signs, countdown signals).`, day12Data.sources.wardwise],
      ['Reports', 'Office of Budget and Management, Capital Improvement Archive (menu reports).', day12Data.sources.obm],
      ['311', `Chicago Data Portal, 311 Service Requests: “Sidewalk Inspection Request” and “Shared Cost Sidewalk Program Request”, pulled ${day12Data.pulled311}; placed in wards by their location.`, day12Data.sources.sr311],
      ['Wards', 'The 2015–2023 wards, in force for all four years, built from Ward Precincts 2013–2022.', day12Data.sources.precincts],
      ['People', `2020 Census: ${fmt(d12.residents)} residents, placed by their block’s internal point; difficulty walking from ACS 2020–2024 (B18105), allocated to blocks by population (an estimate).`, 'https://www.census.gov/programs-surveys/decennial-census/about/rdo/summary-files.html'],
      ['Sources', [
        ['Inspector General, menu program audit (2017)', 'https://igchicago.org/2017/04/20/cdot-aldermanic-menu-program-audit-2/'],
        ['Inspector General, advisory on residential street infrastructure (2019)', 'https://igchicago.org/?p=20680'],
        ['Shared Cost Sidewalk Program, 2026 overview', 'https://www.19thwardmobile.com/wp-content/uploads/2026/01/2026-SCSP-Overview_2025.12.15.pdf'],
        ['Lane v. City of Chicago (Disability Rights Advocates)', 'https://dralegal.org/case/lane-v-city-of-chicago/'],
        ['WTTW on the motion to dismiss (June 2026)', 'https://news.wttw.com/2026/06/22/chicago-s-sidewalks-aren-t-accessible-people-mobility-challenges-lawsuit-argues-city'],
      ]],
      ['Grid', GRID_NOTE],
      ['Color', `Seven classes of the share spent on sidewalks and crossings: under 2%, 2–5, 5–7, 7–10, 10–15, 15–20 and 20% or more. In color mode they run from sand to teal in seven even steps of lightness, light for less, dark for more, and the chart’s sidewalk and crossing bars take the same teals. In grayscale the same classes step from light to dark. The city as a whole spent ${pct(d12.walkShare)}.`],
      ['Scatter', 'In color mode the nine cells of Complaint and Wallet (thirds of the wards on each axis) use Joshua Stevens’ purple–gold bivariate scheme: purple for more requests, gold for more applications, umber for both.', 'https://www.joshuastevens.net/cartography/make-a-bivariate-choropleth-map/'],
    ],
    page: {
      // the page chart shows the ten wards at each end (all fifty are on the plate, the map and in the
      // tooltips); one-line notes leave the scatter room
      chart: { title: D12_CHART_TITLE, note: 'Ten wards at each end · ● 311 requests, ○ shared-cost applications, per 1,000 residents.', colorNote: ' Rows shaded as in the scatter below.' },
      inset: { title: D12_INSET, note: `Each ward a dot, per 1,000 residents, ${d12.years[0]}–${String(d12.years[1]).slice(2)}; marked by thirds of the wards on each axis.`, frame: false }, // replaces the page's “Shown at ×N” note
    },
    csv: () =>
      csv([
        ['ward_2015_2023', 'residents', 'difficulty_walking_est', 'menu_total_2019_2022', 'sidewalks', 'crossings', 'streets_alleys', 'lights_signals', 'cameras', 'other', 'share_sidewalks_crossings', 'sr311_sidewalk_filed_2019_2022', 'sr311_open_now', 'sr311_open_3y_plus', 'median_days_to_close', 'shared_cost_applications_2019_2022'],
        ...day12Data.wards.map((w) => [w.ward, w.pop, w.amb, w.total, w.sidewalks, w.crossings, w.streets, w.lights, w.cameras, w.other, w.share, w.filed, w.open, w.open3, w.closeDays, w.shared]),
      ]),
  },
  13: {
    file: 'day13-car-or-train',
    render: (o) => renderDay13({ ...day13Data, findings: d13Story.findings.slice(3, 5), boundary: cityBoundary.rings }, o), // the headline is the plate's finding note
    subtitle: 'Where one ‘L’ ride could make the trip, how often does Chicago take a car instead, and when?',
    finding: day13Data.finding,
    story: d13Story,
    ledger: [
      ['Trips', `City of Chicago, Transportation Network Providers – Trips (2025–): every ride-hail trip in September 2026 that carries both census tracts, ${fmt(d13.tripsKnown)} of ${fmt(d13.tripsAll)}, grouped by pickup tract, drop-off tract and the hour it started. Fares rounded by the City to the nearest $2.50; tips and charges not included.`, day13Data.sources.tnp],
      ['Copy', `A trip copies the ‘L’ when both tracts have residents within ${d13.reachMi} mile (straight line) of stations on one line, the stations different. It counts by the share of the pickup tract’s residents near one station times the drop-off tract’s near the other (2020 Census blocks), for the best pair. It is drawn on the track between them (CTA’s GTFS rail shapes).`],
      ['Stairs', 'The same test with accessible stations only. The part of a copy it cannot match needs stairs. Accessible: the City’s flag, with Racine (Blue) and Austin (Green) counted accessible after their reopenings (as Plate VIII).', day13Data.sources.stops],
      ['Trains', `CTA GTFS, feed of ${day13Data.gtfsDate}: ‘L’ trains leaving their first stop in each hour, averaged over a week (five weekdays, Saturday, Sunday).`, day13Data.sources.gtfs],
      ['Fare', `CTA fares: $${d13.fare.toFixed(2)} for an ‘L’ ride (the O’Hare surcharge is left out).`, day13Data.sources.fares],
      ['Grid', GRID_NOTE],
      ['Limits', `City of Chicago, ${cityBoundary.source} · ${cityBoundary.dataset_id} · pulled ${cityBoundary.pulled}`, cityBoundary.url],
    ],
    page: {
      chart: { title: D13_CHART_TITLE, note: 'Line: share of ride-hail trips that copy a one-seat ‘L’ ride · Bars: ‘L’ trains leaving their first stop.' },
      inset: { title: `Inset · ${D13_INSET}`, note: `Blue Line bands only, ×${D13_INSET_BANDS} their width on the map; the other lines as track.` },
    },
    csv: () =>
      csv([
        ['line', 'from_station', 'to_station', 'copies_per_day', 'needs_stairs_per_day', ...day13Data.hours.trips.map((_, h) => `copies_h${String(h).padStart(2, '0')}`)],
        ...day13Data.edges.map((e) => {
          const name = (id) => day13Data.stations.find((s) => s.id === id).short;
          const t = (a) => Math.round(a.reduce((x, v) => x + v, 0) * 10) / 10;
          return [e.line, name(e.a), name(e.b), t(e.h), t(e.s), ...e.h];
        }),
      ]),
  },
  14: {
    file: 'day14-the-tattered-map',
    render: (o) => renderDay14({ ...day14Data, findings: d14Story.findings.slice(1), boundary: cityBoundary.rings }, o), // the headline is the plate's finding note
    subtitle: 'A wheelchair user needs a map of every curb ramp and broken slab. How much of Chicago has one?',
    finding: day14Data.finding,
    story: d14Story,
    ledger: [
      ['Labels', `Project Sidewalk Chicago (University of Washington, Makeability Lab), pulled ${day14Data.asOf}: ${fmt(d14.labels)} labels inside the city by ${fmt(d14.volunteers)} volunteers since ${d14.firstYear}. ${fmt(d14.confirmed)} confirmed in validation by other users or Project Sidewalk’s AI validator, ${fmt(d14.unchecked)} not yet checked (drawn faint), ${fmt(d14.rejected)} rejected (left out). Crosswalks, signals and other labels are counted but not drawn; on the Cicero mile, the strip draws the four types in its table (its few no-sidewalk labels are all unchecked). Project Sidewalk data is public domain (CC0 1.0); Saha et al., CHI 2019.`, day14Data.sources.ps],
      ['Mapped', `Project Sidewalk’s street segments (OpenStreetMap ways) inside the city that have imagery: ${fmt(d14.openKm)} km. A segment is mapped once a volunteer has completed a virtual walk of it: ${fmt(d14.mappedKm)} km, drawn as thin lines. Pace: the length first labeled in the 12 months before the pull, ${fmt(d14.lastYearKm)} km.`, day14Data.sources.api],
      ['Mile', `Cicero Avenue from Madison Street to Chicago Avenue. The CTA bus stops at each end, both directions averaged, fix 0 and 800 N; each label’s distance between them is scaled to 800 numbers. Its side comes from a center line fitted through the bus stops at each crossing. CTA GTFS, feed of ${day14Data.gtfsDate}. Cross streets: every named street meeting the mile in OpenStreetMap (Geofabrik extract, ODbL); arterials darker, minor streets lighter.`, day14Data.sources.gtfs],
      ['Areas', 'City of Chicago, Boundaries – Community Areas; a street segment counts in the area that holds its midpoint.', day14Data.sources.areas],
      ['Grid', GRID_NOTE],
      ['Limits', `City of Chicago, ${cityBoundary.source} · ${cityBoundary.dataset_id} · pulled ${cityBoundary.pulled}`, cityBoundary.url],
    ],
    page: {
      chart: { title: D14_CHART_TITLE, note: 'Cicero Avenue, Madison (bottom) to Chicago Avenue (top): 800 address numbers, every label at its number.' },
    },
    csv: () =>
      csv([
        ['community_area', 'street_km', 'mapped_km', 'share_mapped', 'labels', 'confirmed_curb_ramps', 'confirmed_obstacles', 'confirmed_surface_problems', 'confirmed_missing_curb_ramps', 'confirmed_no_sidewalk'],
        ...d14Areas.map((a) => [a.name, a.km, a.mappedKm, a.share, a.labels, a.ramps, a.obstacles, a.surfaces, a.noRamp, a.noSidewalk]),
      ]),
  },
  15: {
    file: 'day15-from-the-end-of-the-line',
    render: (o) => renderDay15({ ...day15Data, findings: d15Story.findings.slice(1), boundary: cityBoundary.rings }, o), // the headline is the plate's finding note
    subtitle: 'What does Chicago look like with 130th Street, not the Loop, at its center?',
    finding: day15Data.finding,
    story: d15Story,
    ledger: [
      ['Transit', `Bus and train schedules (GTFS) from CTA (${day15Data.feeds.cta.snapshot}), Metra (${day15Data.feeds.metra.snapshot}) and Pace (${day15Data.feeds.pace.snapshot}), for Tuesday ${d15Day(day15Data.serviceDay)}. Fares differ between the three and are not counted.`, [['CTA', day15Data.feeds.cta.url], ['Metra', day15Data.feeds.metra.url], ['Pace', day15Data.feeds.pace.url]]],
      ['Minutes', `Door to door, leaving every five minutes from ${day15Data.departs[0]} to ${day15Data.departs[1]} a.m.; the travel time is the median of the 12 trips, waiting included (earliest arrival by connection scan). Walking: a straight line × ${day15Data.method.detour} at ${day15Data.method.walkMps} m/s, up to ¾ mile to a stop and ¼ mile between stops, plus a minute to change.`],
      ['Start', 'The center is 130th Street where the Red Line Extension’s alignment, as mapped in OpenStreetMap (railway=construction), crosses it: the site of the extension’s last station. The Loop is State & Madison. The hospital is Northwestern Memorial Hospital, 251 E Huron St.', day15Data.sources.rleFaq],
      ['People', `2020 Census: ${fmt(d15.residents)} residents, each block at its internal point taking the minutes of the nearest quarter-mile point.`, day15Data.sources.census],
      ['Drawing', 'Main map: every quarter mile of the grid, its minutes lightly smoothed (0.2 mile). Inside out: each point keeps its true direction from the start and sits as far out as its minutes, smoothed over about 0.4 mile; the rings are minutes. Hover blocks (every half mile) show the unsmoothed minutes. Points with no stop within reach, on Lake Calumet, take the minutes of their neighbors.'],
      ['Grid', GRID_NOTE],
      ['Limits', `City of Chicago, ${cityBoundary.source} · ${cityBoundary.dataset_id} · pulled ${cityBoundary.pulled}`, cityBoundary.url],
    ],
    page: {
      chart: { title: D15_CHART_TITLE, note: D15_CHART_NOTE },
    },
    csv: () =>
      csv([
        ['x_miles_east', 'y_miles_north', 'minutes_from_130th_st', 'minutes_from_state_madison', 'miles_from_130th_st'],
        ...day15Data.cells.map(([x, y, a, b]) => [x, y, a, b, Math.hypot(x - day15Data.points.start[0], y - day15Data.points.start[1]).toFixed(2)]),
      ]),
  },
  16: {
    file: 'day16-something-in-the-way',
    render: (o) => renderDay16({ ...day16Data, findings: d16Story.findings.slice(1, 5), boundary: cityBoundary.rings }, o), // the headline is the plate's finding note
    subtitle: 'What do Chicago residents tell the city is blocking the sidewalk, where, and when in the year?',
    finding: day16Data.finding,
    story: d16Story,
    ledger: [
      ['Reports', `City of Chicago, 311 Service Requests · ${day16Data.dataset} · pulled ${day16Data.ledger.pulled}: three request types, ${d16Win}. Scooters and bikes: E-Scooter Parking Complaint (${fmt(d16.scooter)}) and Divvy Bike Parking Complaint (${fmt(d16.divvy)}). Snow: Snow – Uncleared Sidewalk Complaint (${fmt(d16.snow)}). Reports the city flags as duplicates, and the few without a location, are left out.`, day16Data.sources.sr311],
      ['Blocks', `Half-mile squares of the mile grid; each report counts in the block that holds it. Reports per block: ${d16Classes(d16Br).join(', ').toLowerCase()}. Share sent in December–February: under a third, a third to two thirds, over two thirds.`],
      ['Tables', 'Reports a month, citywide: months down, calendar years across; each cell shaded on a square-root scale of its table’s largest month.'],
      ['Areas', 'City of Chicago, Boundaries – Community Areas, as recorded on each report.', day16Data.sources.areas],
      ['Notes', `Snow – Object/Dibs Removal Request (${fmt(d16.dibs)}) and Submerged Divvy or Lime Device in the Lake/River (${d16.sunk}), same window; counted, not drawn.`],
      ['Grid', GRID_NOTE],
      ['Limits', `City of Chicago, ${cityBoundary.source} · ${cityBoundary.dataset_id} · pulled ${cityBoundary.pulled}`, cityBoundary.url],
    ],
    page: {
      chart: { title: D16_CHART_TITLE, note: D16_CHART_NOTE },
    },
    csv: () =>
      csv([
        ['block_middle', 'x_miles_east', 'y_miles_north', 'community_area', 'scooters', 'divvy_bikes', 'uncleared_sidewalks', 'share_dec_feb', 'busiest_month', 'report_class', 'winter_class'],
        ...day16Data.blocks.map((b) => [d16Place(b[0], b[1], day16Data.step), b[0], b[1], day16Data.areas[b[7]], b[2], b[3], b[4], b[5], D16_MONTHS[b[6] - 1], b[8], b[9]]),
      ]),
  },
  17: {
    file: 'day17-the-3-am-city',
    render: (o) => renderDay17({ ...day17Data, findings: d17Story.findings.slice(1), boundary: cityBoundary.rings }, o), // the headline is the plate's finding note
    subtitle: 'How much of Chicago’s bus grid still runs at 3 a.m., and who is left in the dark?',
    finding: day17Data.finding,
    story: d17Story,
    ledger: [
      ['Buses', `CTA GTFS, feed of ${day17Data.gtfsDate}: every bus leaving every stop on Tuesday ${d17Day(day17Data.serviceDay)}, ${fmt(d17.departuresDay)} departures at city stops. Schedule times past midnight fold onto the morning, so the 24 hours are one ordinary weekday.`, day17Data.sources.gtfs],
      ['Blocks', 'Quarter-mile squares of the address grid, set so the arterials run through their middles: on the quarter-mile lines from State Street, and a sixteenth of a mile south of the lines from Madison, where the stops of the east–west arterials sit. A block counts the buses leaving stops inside it, both directions together, and is drawn when it overlaps the city limits.'],
      ['Light', 'Brightness: buses in the hour, in ten classes on a log scale from 1 to 150 or more. Each block stands as tall as it is bright, up to 1.3 blocks, toward a light in the northwest 38° above the horizon; its shadow darkens what it falls on by about a third.'],
      ['Sky', `The background is the sky over Chicago on ${d17Day(day17Data.serviceDay)} at the middle of each hour, from the sun’s altitude (NOAA’s solar formulas): night when the sun is more than 6° below the horizon, full day when it is more than 6° above, blended between. Grayscale uses grays of the same lightness. A thin line in a darker shade of the sky marks the city limit.`],
      ['All night', 'A route runs all night when a trip leaves the end of the line in every hour from 1 to 4 a.m. Late runs that finish after 1 a.m. and early runs that start before 4 a.m. do not count.'],
      ['People', `2020 Census: ${fmt(d17.residents)} residents, at their blocks’ internal points. The half mile is a straight line to a CTA bus stop or ‘L’ platform with a departure in the hour, inside the city or not.`, day17Data.sources.census],
      ['Night shift', `Census Bureau, American Community Survey 2020–2024 (5-year), table B08302, time leaving home to go to work: about ${d17About(d17.nightCommuters, 1000)} of ${d17About(d17.commuters, 1000)} Chicago commuters leave between 12:00 and 4:59 a.m. Tract counts are shared out to blocks by population, so block figures are estimates.`, day17Data.sources.acs],
      ['Sides', 'Community areas grouped into nine sides as on Plate X, after Wikipedia’s list of Chicago community areas (an unofficial grouping).', day17Data.sources.sides],
      ['Grid', GRID_NOTE],
      ['Limits', `City of Chicago, ${cityBoundary.source} · ${cityBoundary.dataset_id} · pulled ${cityBoundary.pulled}`, cityBoundary.url],
    ],
    page: {
      chart: { title: D17_CHART_TITLE, note: D17_CHART_NOTE },
      inset: { title: D17_INSET },
    },
    csv: () =>
      csv([
        ['x_miles_east', 'y_miles_north', ...d17H.departures.map((_, h) => `buses_h${String(h).padStart(2, '0')}`), 'routes_3am'],
        ...day17Data.cells.map(([i, j, n, r]) => [(day17Data.grid.x0 + i * day17Data.grid.step).toFixed(3), day17Data.grid.rows[j][0].toFixed(4), ...n, r.join(' ')]),
      ]),
  },
  18: {
    file: 'day18-ghost-buses',
    render: (o) => renderDay18({ ...day18Data, findings: d18Story.findings.slice(1), boundary: cityBoundary.rings }, o), // the headline is the plate's finding note
    subtitle: 'The timetable promises a bus. How many never come, and where?',
    finding: day18Data.finding,
    story: d18Story,
    ledger: [
      ['Seen', `CTA Bus Tracker vehicle positions, saved every five minutes by the Ghost Buses archive (Chi Hack Night; kept by the Mansueto Institute since 2024): ${d18.days} weekdays, ${d18Range(day18Data.window)}. ${list(day18Data.missingDays.map(d18Day))} are not in the archive.`, [['archive', day18Data.sources.archive], ['Bus Tracker', day18Data.sources.busTracker]]],
      ['Scheduled', `CTA GTFS, downloaded ${day18Data.gtfs.snapshot}, whose calendars cover the window: the bus trips scheduled on each route each weekday.`, day18Data.gtfs.url],
      ['Method', 'A trip is seen if Bus Tracker reported it on its route at least once that day. Trips are counted, not matched, because the two records number trips differently. Seen trips are capped at the scheduled count, so extra runs do not offset missing ones. Route figures are averages over the route’s weekdays.'],
      ['Blank days', `Route-days with under ${Math.round(day18Data.blankRule * 100)}% of trips seen (${d18.blankDays} of ${fmt(d18.routeDays)}, on ${d18.blankRoutes} routes) are gaps in the record and left out. Routes ${list(d18Never)} are scheduled but never appear in Bus Tracker; left out.`],
      ['Drawing', `One hollow ring per missing bus on an average weekday (route averages rounded so the rings add up to ${fmt(d18.rings)}), spaced evenly along the route’s main pattern. South and north: every bus due at a stop on Wednesday ${d18Day(day18Data.gtfs.refDay)}, each taking its route’s missing share.`],
      ['Grid', GRID_NOTE],
      ['Limits', `City of Chicago, ${cityBoundary.source} · ${cityBoundary.dataset_id} · pulled ${cityBoundary.pulled}`, cityBoundary.url],
    ],
    page: {
      chart: { title: D18_CHART_TITLE, note: d18ChartNote(D18_ROWS) },
      inset: { title: D18_INSET },
    },
    csv: () =>
      csv([
        ['route', 'name', 'express', 'scheduled_trips_weekday', 'seen_trips_weekday', 'missing_trips_weekday', 'missing_share', 'rings', 'weekdays_counted', 'weekdays_blank'],
        ...day18Data.routes.map((r) => [r.id, r.name, r.express, r.sched, r.seen, r.miss, r.share, r.rings, r.days, r.blank]),
      ]),
  },
  19: {
    file: 'day19-what-you-breathe',
    render: (o) => renderDay19({ ...day19Data, findings: d19Story.findings.slice(1), boundary: cityBoundary.rings }, o), // the headline is the plate's finding note
    subtitle: 'How much traffic exhaust is in the air where Chicago waits for the bus?',
    finding: day19Data.finding,
    story: d19Story,
    ledger: [
      ['Air', `Open Air Chicago (Chicago Department of Public Health; UIC School of Public Health), Open Air Chicago Hour Aggregations, Chicago Data Portal · di9s-96ws: hourly NO₂ from ${d19.sensors} sensors with 120 days or more of readings, ${d19Month(day19Data.window[0])} to ${d19Month(day19Data.window[1])}; the ${d19.collocated} sensors beside federal monitors kept for checks only.`, day19Data.sources.dataset],
      ['Reading', 'Each sensor’s median NO₂ over the weekday hours from 7:00 to 8:59 a.m., Chicago time, in parts per billion (ppb). The values are the network’s cloud-calibrated ones (Clarity’s global NO₂ calibration).', day19Data.sources.calibration],
      ['Surface', `A Gaussian kernel (σ = ${day19Data.sigma} mi) spreads the readings into a surface on a 1/32-mile grid, drawn inside the city where it weighs at least as much as one sensor ${day19Data.reach} mi away (${pct(d19.drawnShare)} of the city). Values between sensors are estimates.`],
      ['Light', 'Bands between whole ppb, darker for more NO₂. Each contour is lit white where the slope beneath it faces a light in the northwest and shaded ink where it faces away; its width follows the angle to the light (illuminated contours, after Kitiro Tanaka).'],
      ['Stops', `CTA GTFS, feed of ${day19Data.gtfs.snapshot}: the ${fmt(d19.stops)} bus stops inside the city served on Tuesday 17 November 2026, each read on the surface. Sides: community areas grouped as on Plate X (Wikipedia’s unofficial grouping).`, day19Data.gtfs.url],
      ['Standards', `US EPA annual NO₂ standard, ${d19.epaPpb} ppb; WHO 2021 annual guideline, 10 µg/m³ (about ${d19One(d19.whoPpb)} ppb). Both apply to yearly averages, compared with each sensor’s mean over all hours.`, [['EPA', day19Data.sources.epa], ['WHO', day19Data.sources.who]]],
      ['Grid', GRID_NOTE],
      ['Limits', `City of Chicago, ${cityBoundary.source} · ${cityBoundary.dataset_id} · pulled ${cityBoundary.pulled}`, cityBoundary.url],
    ],
    page: {
      chart: { title: D19_CHART_TITLE, note: D19_CHART_NOTE },
      inset: { title: D19_INSET },
    },
    csv: () =>
      csv([
        ['sensor', 'x_miles_east', 'y_miles_north', 'hours', 'no2_weekday_7_9am_ppb', 'no2_median_ppb', 'no2_mean_ppb', 'pm25_weekday_7_9am_ugm3', 'side'],
        ...day19Data.sensors,
      ]),
  },
  20: {
    file: 'day20-jobs-in-45-minutes',
    render: (o) => renderDay20({ ...day20Data, findings: d20Story.findings.slice(1), boundary: cityBoundary.rings }, o), // the headline is the plate's finding note
    subtitle: 'How many jobs can Chicagoans reach in 45 minutes by bus and train?',
    finding: day20Data.finding,
    story: d20Story,
    ledger: [
      ['Jobs', `US Census Bureau, LEHD Origin-Destination Employment Statistics (LODES 8), workplace area characteristics for ${day20Data.lodesYear}: all ${fmt(d20.jobsTotal)} jobs in Cook, DuPage, Kane, Lake, McHenry and Will Counties, each at its census block’s point in the LODES geography crosswalk.`, [['LODES', day20Data.sources.lodes], ['Technical document', day20Data.sources.lodesDoc]]],
      ['Transit', `Bus and train schedules (GTFS) from CTA (${day20Data.gtfs.cta}), Metra and Pace (${day20Data.gtfs.metra}) and the South Shore Line (NICTD, feed ${day20Data.gtfs.nictd}, from the Mobility Database), for Tuesday 17 November 2026.`, [['CTA', day20Data.gtfs.url], ['Metra', 'https://metra.com/developers'], ['Pace', 'https://www.pacebus.com/route-timetable-data-services'], ['South Shore Line', day20Data.gtfs.nictdUrl]]],
      ['Trip', `Door to door within ${day20Data.horizon} minutes, leaving every 10 minutes from ${day20Data.starts[0]} to ${day20Data.starts[1]} a.m.; each hexagon keeps the median of the seven counts (earliest arrival by connection scan, as on Plate XV). Walking: a straight line × 1.3 at 1.2 m/s, up to ¾ mile to or from a stop and ¼ mile between stops, plus a minute to change.`],
      ['Hexagons', `Pointy side up, laid on the address grid: centers every ½ mile along rows √3⁄4 mile apart, starting from State & Madison; each about ${(day20Data.S ** 2 * Math.sqrt(3) / 2).toFixed(2)} square mile. 2020 Census blocks go to the nearest center; the ${fmt(d20.hexes)} hexagons with residents are drawn (${fmt(d20.pop)} people).`, day20Data.sources.ca],
      ['Sides', 'Community areas (Chicago Data Portal · igwz-8jzy), each hexagon in the one most of its residents live in, grouped into sides as on Plate X (Wikipedia’s unofficial grouping).', day20Data.sources.ca],
      ['Inset', `The same jobs on hexagons centered a mile apart, in five classes of jobs per hexagon (${day20Data.regionClasses.map(fmt).join(', ')}).`],
      ['Grid', GRID_NOTE],
      ['Limits', `City of Chicago, ${cityBoundary.source} · ${cityBoundary.dataset_id} · pulled ${cityBoundary.pulled}`, cityBoundary.url],
    ],
    page: {
      chart: { title: D20_CHART_TITLE, note: D20_CHART_NOTE },
      inset: { title: D20_INSET, note: d20InsetNote(day20Data) },
    },
    csv: () =>
      csv([
        ['x_miles_east', 'y_miles_north', 'residents', 'jobs_within_45_min', 'community_area'],
        ...day20Data.hexes.map(([r, c, pop, jobs, ca]) => [(c * day20Data.S + (((r % 2) + 2) % 2) * day20Data.S / 2).toFixed(3), (r * day20Data.S * Math.sqrt(3) / 2).toFixed(3), pop, jobs, day20Data.caNames[String(ca)] ?? '']),
      ]),
  },
  21: {
    file: 'day21-does-the-map-know-the-curb',
    render: (o) => renderDay21({ ...day21Data, findings: d21Story.findings.slice(1), boundary: cityBoundary.rings }, o), // the headline is the plate's finding note
    subtitle: 'Where does OpenStreetMap tell a wheelchair user whether a crosswalk’s curb is lowered?',
    finding: day21Data.finding,
    story: d21Story,
    ledger: [
      ['OpenStreetMap', `© OpenStreetMap contributors, under the Open Database License. Geofabrik extract of Illinois, ${d21Date(day21Data.extract.date)} (${day21Data.extract.file}), cut to the city with osmium.`, [['Copyright', day21Data.sources.osm], ['Geofabrik', day21Data.extract.url]]],
      ['Crosswalks', `The ${fmt(d21.n)} crosswalk ways (footway=crossing) whose midpoint lies in the city. Crossings drawn only as points are not counted.`, day21Data.sources.crossing],
      ['Curbs', `Each end takes the curb point (barrier=kerb or kerb=*) among the crosswalk’s first or last two points. It gives the height if kerb is lowered, flush, raised or no; kerb=yes, unspecified or no kerb tag do not. Of ${fmt(d21q.endsNoCurb)} ends with no curb point, ${fmt(d21q.endsCurbWithin5m)} have one within 5 meters off the crosswalk, not counted. Counting any curb point at all, ${pct(d21q.looseBoth)} of crosswalks have one at both ends.`, day21Data.sources.kerb],
      ['Stations', `The ${d21.stations} ‘L’ stations in the city, ${d21.accStations} of them accessible, with CTA’s accessibility flags as corrected on Plate VIII (Racine and Austin). Crosswalks whose midpoint lies within a straight-line quarter mile.`],
      ['Sides', 'Community areas (Chicago Data Portal), grouped into sides as on Plate X (Wikipedia’s unofficial grouping).'],
      ['Drawn since', 'OpenStreetMap numbers new objects in order, so each line’s creation date is read off its number against lines still in their first version. Sidewalks: footway=sidewalk lines; streets: residential to trunk roads, with a sidewalk if one is drawn within 30 meters of the street’s midpoint.'],
      ['Grid', GRID_NOTE],
      ['Limits', `City of Chicago, ${cityBoundary.source} · ${cityBoundary.dataset_id} · pulled ${cityBoundary.pulled}`, cityBoundary.url],
    ],
    page: {
      chart: { title: D21_CHART_TITLE, note: D21_CHART_NOTE },
      inset: { title: D21_INSET, note: d21InsetNote(day21Data), frame: false },
    },
    csv: () =>
      csv([
        ['x_miles_east', 'y_miles_north', 'curb_ends_with_height'],
        ...day21Data.cross,
      ]),
  },
  22: {
    file: 'day22-the-chicago-projection',
    render: (o) => renderDay22(day22Data, o),
    subtitle: 'Chicago’s addresses promise 800 numbers to the mile. Drawn as a map projection, where does the promise hold?',
    finding: day22Data.finding,
    story: d22Story,
    ledger: [
      ['Streets', `${day22Data.ledger.source} · ${day22Data.ledger.dataset_id} (map view 6imu-meau), last updated ${d22Date(day22Data.datasetUpdated)} · pulled ${day22Data.ledger.pulled}. ${fmt(d22.segments)} segments, each with its street’s grid coordinate.`, day22Data.ledger.url],
      ['Corners', `${fmt(d22.controlPoints)} corners in the city where one east–west and one north–south grid street meet: the true position (miles from State & Madison) against the address position.`],
      ['Projection', 'Address miles: the address number ÷ 800, south and west negative, with the South Side’s real numbers. Rubber sheet: the median shift of the corners within a band 2 miles along and ½ mile across each axis, on a quarter-mile lattice, bilinear in between.'],
      ['Circles', `Tissot’s indicatrix: a circle of 0.3 mile at each of the ${d22.tissot} mile crossings in the city, drawn through the sheet. Stretched where a mile holds more than 880 numbers north to south.`],
      ['Chart', 'Each mile street’s true position is the median of its corners in the city. Miles added: its number ÷ 800, minus its true miles from Madison. The tooltip gives the numbers per mile between consecutive mile streets.'],
      ['Grid', 'On this plate the grid lines are address lines, every 800 numbers. On the other plates they are true miles, labeled with the real street numbers.'],
      ['Caveat', `Grid streets lean about ${d22.lean}° from true north; the sheet carries the lean. Centerlines last updated ${d22Date(day22Data.datasetUpdated)}.`],
      ['Limits', `City of Chicago, ${cityBoundary.source} · ${cityBoundary.dataset_id} · pulled ${cityBoundary.pulled}`, cityBoundary.url],
    ],
    page: {
      chart: { title: D22_CHART_TITLE, note: D22_CHART_NOTE },
      inset: { title: D22_INSET, note: D22_INSET_NOTE },
    },
    csv: () =>
      csv([
        ['from_street', 'to_street', 'from_number', 'to_number', 'numbers', 'true_miles', 'numbers_per_mile'],
        ...day22Data.ladder.map((r) => [r.from, r.to, r.a, r.b, r.numbers, r.miles, r.perMile]),
      ]),
  },
  23: {
    file: 'day23-the-walk-home-with-groceries',
    render: (o) => renderDay23({ ...day23Data, findings: d23Story.findings.slice(1), boundary: cityBoundary.rings }, o), // the headline is the plate's finding note
    subtitle: 'How far does each Chicagoan walk to the nearest full grocery store, and back with the bags?',
    finding: day23Data.finding,
    story: d23Story,
    ledger: [
      corrected(`As first published: half of residents walk more than 0.73 mile on the Far Southwest Side and 0.79 mile on the Far Southeast Side (now ${mi2(d23Side('Far Southwest Side').median)} and ${mi2(d23Side('Far Southeast Side').median)}). The headline is unchanged.`),
      ['Stores', `USDA Food and Nutrition Service, Historical SNAP Retailer Locator Data 2005–${day23Data.snap.now}, downloaded ${d23Date(day23Data.snap.pulled)}. Full grocery: a store typed Supermarket, Super Store or Large Grocery Store, authorized on 31 December; ${d23q.clubsLeftOut} warehouse clubs (Costco, Sam’s Club) left out. Indiana stores near the city included.`, [['Data', day23Data.snap.page], ['File', day23Data.snap.url]]],
      ['Walk', `© OpenStreetMap contributors (ODbL), Geofabrik extract of Illinois, ${d23Date(day23Data.osm.date)}: the walk network of Plate III, the city and a mile around. Each store joins it at its nearest walkway; each block takes the walk from its internal point. The walk is about ${d23q.detour} times the straight line. About ${thousands(d23q.blocksServedOutside)} residents’ nearest full grocery lies outside the city.`, 'https://www.openstreetmap.org/copyright'],
      ['People', `2020 Census, Redistricting Data (P.L. 94-171): ${fmt(d23.pop)} residents in ${fmt(day23Data.blocks.length)} blocks. Difficulty walking: ACS 2020–2024 5-year, table B18105, by tract, spread over blocks by population (an estimate).`, 'https://www.census.gov/programs-surveys/decennial-census/about/rdo/summary-files.html'],
      ['Areas', `2020 census block shapes, Chicago Data Portal (Boundaries – Census Blocks – 2020), downloaded ${d23Date(day23Data.shapes.pulled)}. A store’s area is the blocks that reach it first. ${fmt(d23q.sparseBlocks)} blocks with under ${fmt(day23Data.shapes.sparse)} residents per square mile (parks, rail yards, industry) are counted but left blank: about ${thousands(d23q.sparsePop)} residents, ${pct(d23q.sparseArea)} of the area.`, day23Data.shapes.url],
      ['Corner stores', `SNAP Convenience Store and Combination Grocery/Other (pharmacies, dollar and gas-station stores), ${fmt(d23q.cornerOpenNowCity)} in the city, counted within a straight-line half mile of each block against full groceries the same way.`],
      ['Closed', `A full grocery open at the end of ${day23Data.snap.then} with no full grocery within 150 meters at the end of ${day23Data.snap.now}; opened the other way round. The inset’s window (${d23In.rx * 2} by ${d23In.ry * 2} miles) is the one with the most residents whose walk grew by more than a quarter mile.`],
      ['Sides', 'Community areas (Chicago Data Portal), grouped into sides as on Plate X (Wikipedia’s unofficial grouping).'],
      ['Grid', GRID_NOTE],
      ['Limits', `City of Chicago, ${cityBoundary.source} · ${cityBoundary.dataset_id} · pulled ${cityBoundary.pulled}`, cityBoundary.url],
    ],
    page: {
      chart: { title: D23_CHART_TITLE, note: D23_CHART_NOTE },
      inset: { title: D23_INSET, note: d23InsetNote(day23Data), frame: false },
    },
    csv: () =>
      csv([
        ['x_miles_east', 'y_miles_north', 'residents', 'walk_miles', 'nearest_full_grocery'],
        ...day23Data.blocks.map(([x, y, p, si, w]) => [x, y, p, w, day23Data.stores[si][0]]),
      ]),
  },
  24: {
    file: 'day24-the-network-sitting-down',
    render: (o) => renderDay24({ ...day24Data, findings: d24Story.findings.slice(1), boundary: cityBoundary.rings }, o), // the headline is the plate's finding note
    subtitle: 'Of every trip between two ‘L’ stations, which can a rider using a wheelchair make, and what do the rest cost?',
    finding: day24Data.finding,
    story: d24Story,
    ledger: [
      corrected(`As first published: half of the trips that cost extra time take more than 13 extra minutes (now ${Math.round(d24.medianExtraIfAny)}). The headline is unchanged.`),
      ['Schedule', `CTA GTFS, feed of ${d24Date(day24Data.gtfs.feed)}: rail trips on Wednesday ${d24Date(day24Data.gtfs.day)} leaving their first stop between 10 a.m. and 3 p.m. Ride: the median time between consecutive stations, by line and direction. Wait: half the time between trains in that direction.`, day24Data.gtfs.url],
      ['Stations', `The ${d24.stations} ‘L’ stations in the city on that schedule, ${d24.accessible} accessible: Chicago Data Portal, List of ‘L’ Stops (8pix-ypme), with CTA’s flags corrected as on Plate VIII (Racine and Austin). The schedule’s own wheelchair_boarding flags agree at every station.`, [['Stops', day24Data.sources.stops], ['ASAP', day24Data.sources.asap]]],
      ['Streets', `© OpenStreetMap contributors, under the Open Database License, extract of ${d24Date(day24Data.osm.date)}: the walk network without stairs or ways tagged wheelchair=no, as on Plates III and X. Rolls at ${day24Data.rollMps} m/s, up to ${day24Data.rollCapMi} miles between stations.`, day24Data.osm.url],
      ['Trips', `Every one-way trip between two city stations, ${fmt(d24.pairs)} in all, timed by shortest path twice: with every station, and boarding, getting off and changing trains only at accessible ones. Extra minutes are the difference; none means under one minute.`],
      ['Track', 'CTA GTFS rail shapes, cut between consecutive stations as on Plate XIII.'],
      ['Inset', `The fastest trip to ${d24To} from each of the ${d24Trips.length} non-accessible stations on the Blue Line’s O’Hare branch, read off the same shortest paths, leg by leg (roll, wait, ride). Height is the straight-line distance still to go.`],
      ['Grid', GRID_NOTE],
      ['Limits', `City of Chicago, ${cityBoundary.source} · ${cityBoundary.dataset_id} · pulled ${cityBoundary.pulled}`, cityBoundary.url],
    ],
    page: {
      chart: { title: D24_CHART_TITLE, note: D24_CHART_NOTE },
      inset: { title: D24_INSET, note: D24_INSET_NOTE, frame: false },
    },
    csv: () =>
      csv([
        ['from_station', 'to_station', 'minutes_any_station', 'extra_minutes_sitting_down'],
        ...day24Data.order.flatMap((a, i) => day24Data.order.filter((b) => b !== a).map((b) => {
          const j = day24Data.order.indexOf(b);
          return [d24ById.get(a).name, d24ById.get(b).name, day24Data.full[i][j], day24Data.extra[i][j]];
        })),
      ]),
  },
  25: {
    file: 'day25-tree-rings',
    render: (o) => renderDay25({ ...day25Data, findings: d25Story.findings.slice(1, 4), groupNames: d25Groups.map((g) => g.name), boundary: cityBoundary.rings }, o), // the headline is the plate's finding note
    subtitle: 'Every ‘L’ station as a tree, one ring a year since 2001. The dark scars are the months it was closed.',
    finding: day25Data.finding,
    story: d25Story,
    ledger: [
      ['Entries', `CTA, ‘L’ Station Entries, Daily Totals (Chicago Data Portal 5neh-572f), pulled ${day25Data.asOf}: entries at all turnstiles, every station and day from ${d25Month(0)} to ${d25Month(day25Data.m[0].length - 1)}, summed by month. July and August 2011: days listed twice counted once.`, day25Data.sources.entries],
      ['Rings', 'One ring a year, 2001 to 2025; January to September 2026 as the bark. In each direction (January at the top, clockwise) a ring is as wide as that month’s entries divided by the month’s share of the year at all stations, 2001–2019. Tree area: entries 2001–2025.'],
      ['Scars', `${day25Data.qa.scarRule.months} months or more under ${Math.round(day25Data.qa.scarRule.share * 100)}% of the station’s usual share of all entries (a centered ten-year 75th percentile); March to July 2020 left out. Closed months are drawn as wide as the station’s usual month (its median).`],
      ['Closings', d25Groups.map((g) => [`${g.name} (${d25Year(g.a)})`, g.url])],
      ['Stations', 'Chicago Data Portal, List of ‘L’ Stops (8pix-ypme), accessible today as on Plate VIII (Racine and Austin corrected). Washington/State, Madison/Wabash and Randolph/Wabash placed by hand at their street corners.', day25Data.sources.stops],
      ['Layout', `Tree radius ${day25Data.kr} miles per square root of a million entries; trees that overlap are pushed apart, each pulled gently back to its station.`],
      ['Track', 'CTA GTFS rail shapes, as on Plate XXIV.'],
      ['Grid', GRID_NOTE],
      ['Limits', `City of Chicago, ${cityBoundary.source} · ${cityBoundary.dataset_id} · pulled ${cityBoundary.pulled}`, cityBoundary.url],
    ],
    page: {
      chart: { title: D25_CHART_TITLE, note: D25_CHART_NOTE },
      inset: { title: D25_INSET },
    },
    csv: () =>
      csv([
        ['station', 'lines', 'accessible_today', 'year', 'entries', 'months_closed_or_nearly'],
        ...d25St.flatMap((t) => Array.from({ length: Math.ceil(t.m.length / 12) }, (_, k) => {
          const a = k * 12, b = Math.min(a + 12, t.m.length);
          if (b <= t.first || a > t.last) return null;
          const closed = t.scars.reduce((n, [x, y]) => n + Math.max(0, Math.min(y, b - 1) - Math.max(x, a) + 1), 0);
          return [t.name, t.lines.join(' '), t.ada ? 'yes' : 'no', 2001 + k + (b - a < 12 ? ` (Jan–${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][b - a - 1]})` : ''), t.m.slice(a, b).reduce((x, y) => x + y, 0), closed];
        }).filter(Boolean)),
      ]),
  },
  26: {
    file: 'day26-as-wide-as-the-walk',
    render: (o) => renderDay26({ ...day26Data, findings: [d26Story.findings[1], d26Story.findings[2], d26Story.findings[4], d26Plate], boundary: cityBoundary.rings }, o), // the headline is the plate's finding note
    subtitle: 'How far is it to the other side? Chicago’s rivers, drawn as wide as the walk from one bank to the other.',
    finding: day26Data.finding,
    story: d26Story,
    ledger: [
      ['Water', `© OpenStreetMap contributors (ODbL), Geofabrik extract of Illinois, ${d26Date(day26Data.osm.date)}: the Chicago River and its branches, the North Shore Channel, the Sanitary and Ship Canal and the Calumet River inside the city, ${Math.round(d26.miles)} miles, sampled every ${day26Data.step} meters (${fmt(d26q.samples)} points).`, 'https://www.openstreetmap.org/copyright'],
      ['Walk', `From the same extract. Unlike Plate III’s network, this one keeps paths shared by people walking and biking, and streets whose sidewalks are drawn separately; it leaves out the Harbor Lock’s gates. It runs ${d26q.edgeMiles} miles past the city limit. Bank to bank: the nearest street on each side, within 60 degrees of straight across, no river between; bridges, tunnels and lower levels are not ends. At the median the walk is ${d26q.detour} times the straight line between its ends.`],
      ['Width', 'Half the walk on each side, at the scale of the map, square to the river’s general direction, lightly smoothed.'],
      ['Crossings', `${d26q.crossings} places in the city where a walkway crosses these rivers; walkways within 45 meters of each other count as one. A stretch is the river between two crossings.`],
      ['Closed', [[`Lake Street, until ${d26Lake.until}`, d26Lake.url], [`Chicago Avenue, until ${d26Chi.until}`, d26Chi.url], ['Cortland Street, open on foot', 'https://www.fox32chicago.com/news/chicagos-cortland-street-bridge-faces-years-long-closure-repairs']]],
      ['People', '2020 Census, Redistricting Data (P.L. 94-171): blocks within a straight half mile of the river, each with the walk at its nearest point.', 'https://www.census.gov/programs-surveys/decennial-census/about/rdo/summary-files.html'],
      ['Footbridges', 'Tried one at a time every 200 meters, straight across from street to street; ranked by the residents whose walk across falls by a quarter mile or more. The best place on each stretch is kept.'],
      ['Grid', GRID_NOTE],
      ['Limits', `City of Chicago, ${cityBoundary.source} · ${cityBoundary.dataset_id} · pulled ${cityBoundary.pulled}`, cityBoundary.url],
    ],
    page: {
      chart: { title: D26_CHART_TITLE, note: D26_CHART_NOTE },
      inset: { title: D26_INSET },
    },
    csv: () =>
      csv([
        ['river', 'stretch', 'miles_along_river', 'x_miles_east', 'y_miles_north', 'walk_across_miles'],
        ...day26Data.samples.map(([r, s, x, y, w, , i]) => [d26R[r].label, d26Name(d26St[i]), s, x, y, w]),
      ]),
  },
  27: {
    file: 'day27-what-the-slime-mold-would-build',
    render: (o) => renderDay27({ ...day27Data, findings: [d27Story.findings[1], d27Story.findings[3]], boundary: cityBoundary.rings }, o), // the headline is the plate's finding note
    subtitle: 'A slime-mold model, fed with where Chicagoans live and work, grows a web along the streets. The ‘L’ is a star.',
    finding: day27Data.finding,
    story: d27Story,
    ledger: [
      ['Model', `Tero A. et al., Rules for Biologically Inspired Adaptive Network Design, Science 327:439 (2010). Tubes adapt as dD/dt = f(|Q|) − D, f(Q) = Q^γ / (1 + Q^γ). Settings (I0, γ): ${Object.values(day27Data.settings).map((v) => `${v.I0}, ${v.gamma}`).join('; ')}; food weighted by residents and jobs, or all equal; 8 random seeds; ${d27q.steps} steps of ${d27q.pairs} random pairs. A tube is kept above ${Math.round(d27q.keep * 100)}% of the run’s thickest.`, day27Data.sources.paper],
      ['Streets', `© OpenStreetMap contributors (ODbL), Geofabrik extract of Illinois, ${d27Date(day27Data.osm.date)}: primary, secondary, tertiary and trunk roads and their links, to a quarter mile past the city limit; ${fmt(d27q.corners)} corners, ${fmt(d27q.graphMi)} miles.`, 'https://www.openstreetmap.org/copyright'],
      ['Food', 'Chicago Data Portal, Boundaries – Community Areas (igwz-8jzy); 2020 Census blocks (P.L. 94-171) for residents; LEHD LODES 8, 2023, all jobs by workplace block.', day27Data.sources.areas],
      ['‘L’', 'CTA GTFS track and the 143 open stations, as on Plate XXIV. Toward State & Madison: a mile of track or street within 45 degrees of the line to it.'],
      ['Bus', `CTA routes and weekday riders, ${day27Data.busWindow.join(' to ')}, as on Plate II. A route runs along a street where its path lies within about 300 feet for most of a segment and runs the same way.`, day27Data.sources.bus],
      ['People', '2020 Census blocks within a quarter mile of a street the mold keeps in half the runs, more than half a mile (straight line) from any ‘L’ station; ambulatory difficulty from ACS 2020–2024 (B18105), allocated to blocks.'],
      ['Grid', GRID_NOTE],
      ['Limits', `City of Chicago, ${cityBoundary.source} · ${cityBoundary.dataset_id} · pulled ${cityBoundary.pulled}`, cityBoundary.url],
    ],
    page: {
      chart: { title: D27_CHART_TITLE, note: D27_CHART_NOTE },
      inset: { title: D27_INSET, note: D27_INSET_NOTE, frame: false },
    },
    csv: () =>
      csv([
        ['street', 'runs_keeping_a_tube_of_48', 'path_miles_x_y'],
        ...day27Data.streets.filter(([, f]) => f > 0).map(([p, f, nm]) => [nm, Math.round(f * 48), p.join(' ')]),
      ]),
  },
  28: {
    file: 'day28-calm-islands',
    render: (o) => renderDay28({ ...day28Data, findings: d28Plate, boundary: cityBoundary.rings }, o), // the headline is the plate's finding note
    subtitle: 'How much of a mile’s ride from home can a rider reach on calm streets? Chicago, block by block.',
    finding: day28Data.finding,
    story: d28Story,
    ledger: [
      ['Streets', `© OpenStreetMap contributors (ODbL), Geofabrik extract of Illinois, ${d28Date(day28Data.osm.date)}: streets, paths signed for bikes, signals and all-way stops, to 1.5 miles past the city limit. Left out: expressways, alleys and service roads, private ways, sidewalks.`, 'https://www.openstreetmap.org/copyright'],
      ['Bike lanes', `Chicago Department of Transportation, Bike Routes (hvv9-38ut), pulled ${d28Date(day28Data.cdot.pulled)}: ${Object.entries(d28q.cdotMi).map(([k, v]) => `${k.toLowerCase()} ${v.toFixed(0)} mi`).join(', ')}. Matched to each OSM street segment within 18 meters and 20 degrees.`, 'https://data.cityofchicago.org/d/hvv9-38ut'],
      ['Stress', 'After Mekuria, Furth and Nixon, Low-Stress Bicycling and Network Connectivity, MTI Report 11-19 (Mineta Transportation Institute, 2012), simplified to street class, lanes and bike facility. Calm (levels 1–2): paths, side streets, any street with a protected lane, a collector with a bike lane or greenway, a two-lane arterial with a bike lane. Busy (3–4): other collectors and arterials. An arterial with no lane count is taken as four lanes.', 'https://transweb.sjsu.edu/research/Low-Stress-Bicycling-and-Network-Connectivity'],
      ['Crossings', `The report’s level 1 for crossings without a signal (its Table 7): a calm street joins across a busy one of up to three lanes and under 35 mph; across a wider or faster one only where a signal or all-way stop lies within 30 meters. No posted speed: 30 mph, Chicago’s default. ${fmt(d28q.signals)} signalized intersections in OpenStreetMap; CDOT maintains ${fmt(d28q.cdotSignals)}.`, day28Data.cdot.signalsUrl],
      ['Reach', `From each of ${fmt(d28q.blocks)} populated blocks, the residents of every block whose nearest street corner lies within one mile along the streets: on any street, then on calm streets only. Calm reach is the second over the first; the medians are by residents.`],
      ['People', `2020 Census, Redistricting Data (P.L. 94-171), ${fmt(d28q.residents)} residents; block shapes from the Chicago Data Portal (3aji-w8h2); sides of the city by community area (igwz-8jzy), as on earlier plates. ${d28q.blankBlocks} blocks larger than 0.02 square miles with fewer than 500 residents per square mile (parks, rail yards, industry; ${fmt(d28q.blankResidents)} residents, ${d28q.blankSqmi} square miles) are left blank on the map and counted in every number.`, 'https://www.census.gov/programs-surveys/decennial-census/about/rdo/summary-files.html'],
      ['Grid', GRID_NOTE],
      ['Limits', `City of Chicago, ${cityBoundary.source} · ${cityBoundary.dataset_id} · pulled ${cityBoundary.pulled}`, cityBoundary.url],
    ],
    page: {
      chart: { title: D28_CHART_TITLE, note: D28_CHART_NOTE },
      inset: { title: D28_INSET },
    },
    csv: () =>
      csv([
        ['community_area', 'side', 'residents', 'calm_reach_today', 'calm_reach_no_bike_lanes', 'calm_reach_every_lane_protected', 'residents_under_25_percent'],
        ...Object.values(day28Data.areas).map((a) => [a.name, a.side, a.pop, a.now, a.none, a.protect, a.under25]),
      ]),
  },
  29: {
    file: 'day29-hot-ground-long-walk',
    render: (o) => renderDay29({ ...day29Data, findings: [d29Story.findings[2], d29Story.findings[3]], boundary: cityBoundary.rings }, o), // the headline is the plate's finding note
    subtitle: 'Where is the ground hottest on a summer morning, and how far do the people who live there walk to a step-free station?',
    finding: day29Data.finding,
    story: d29Story,
    ledger: [
      ['Ground', `USGS Landsat 8 and 9, Collection 2 Level-2 surface temperature (band 10), from Microsoft Planetary Computer: every scene from June to August, ${d29Months(d29.first).split(' ')[1]}–${d29Months(d29.last).split(' ')[1]}, with at least 70% of the city seen clear after the cloud, shadow and snow mask (QA_PIXEL): ${d29.mornings} of ${d29.morningsAll} mornings, ${d29Months(d29.first)} to ${d29Months(d29.last)}, about 11:30 a.m. The median of those mornings for each 30-meter pixel.`, [['USGS Collection 2 Level-2', day29Data.landsat.url], ['Planetary Computer', 'https://planetarycomputer.microsoft.com/dataset/landsat-c2-l2']]],
      ['Squares', `A sixteenth of a mile on the address grid (fifty address numbers), the mean of the 30-meter pixels inside the city; ${fmt(d29.squares)} squares. Ten bands of 2 °F. The thermal sensor’s own pixel is 100 meters.`],
      ['Walk', `Step-free walk along streets and paths (no stairs, no ways tagged wheelchair=no), © OpenStreetMap contributors (ODbL), Geofabrik extract of Illinois, 1 November 2026, as on Plate III; to the nearest of the ${d29.accessible} accessible stations in the city, as on Plate XXIV.`, 'https://www.openstreetmap.org/copyright'],
      ['People', '2020 Census, Redistricting Data (P.L. 94-171): each block in the square its center falls in.', 'https://www.census.gov/programs-surveys/decennial-census/about/rdo/summary-files.html'],
      ['Sides', 'Community areas (Chicago Data Portal · igwz-8jzy), grouped into sides as on Plate X (Wikipedia’s unofficial grouping).', day29Data.sources.ca],
      ['Check', `Morning by morning, the Southwest Side’s ground was hotter than downtown’s on all ${day29Data.qa.swMinusCentralF.mornings} mornings where both were seen, by ${day29Data.qa.swMinusCentralF.min.toFixed(0)} to ${day29Data.qa.swMinusCentralF.max.toFixed(0)} °F.`],
      ['Grid', GRID_NOTE],
      ['Limits', `City of Chicago, ${cityBoundary.source} · ${cityBoundary.dataset_id} · pulled ${cityBoundary.pulled}`, cityBoundary.url],
    ],
    page: {
      chart: { title: D29_CHART_TITLE, note: D29_CHART_NOTE },
      inset: { title: D29_INSET, frame: false },
    },
    csv: () =>
      csv([
        ['x_miles_east', 'y_miles_north', 'side_miles', 'ground_f'],
        ...d29SquaresOf(day29Data).map((q) => [(q.i * day29Data.step).toFixed(4), (q.j * day29Data.step).toFixed(4), day29Data.step, q.f.toFixed(1)]),
      ]),
  },
  30: {
    file: 'day30-where-it-began',
    render: (o) => renderDay30({ ...day30Data, findings: [d30Story.findings[1]] }, o), // the headline is the plate's finding note
    subtitle: 'What did a plate of this atlas look like before the first line of code?',
    finding: day30Data.finding,
    story: d30Story,
    ledger: [
      ['Drawing', `Ink on paper: the plate format of this atlas as planned, drawn by hand in October 2026 and photographed (${day30Data.summary.sketch}); the photo straightened on the drawn frame and its light evened out, the ink not retouched.`],
      ['Stack', `The mean of the ${d30.plates} published plate images, Plates I to ${d30Last.plate}, equal weight, in grayscale and in color.`],
      ['Plates', `${d30.plates} plates, 1080 × 1350 each; sources for each plate in its own data ledger.`, 'https://amitrm.github.io/2026-30d-maps/'],
    ],
    page: {
      chart: { title: D30_CHART_TITLE, note: D30_CHART_NOTE },
      inset: { title: D30_INSET, note: D30_INSET_NOTE },
    },
    csv: () =>
      csv([
        ['day', 'plate', 'title', 'theme', 'chapter'],
        ...day30Data.plates.map((p) => [p.day, p.plate, p.title, p.theme, p.chapter]),
      ]),
  },
};
