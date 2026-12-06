# 800 to the Mile

A Chicago atlas in thirty maps, made for the [#30DayMapChallenge](https://30daymapchallenge.com/) 2026:
one map for each of the challenge's thirty themes, all about who gets to move through the city and who is
held back.

**View the atlas:** https://amitrm.github.io/2026-30d-maps/

![Plate XXX, Where It Began: the sketch every plate followed, beside the 29 plates laid on top of each other](public/exports/day30.png)

## The challenge

[#30DayMapChallenge](https://30daymapchallenge.com/) is a community event held every November. Each day
has a theme, and mapmakers around the world share one map per theme. Any tools and any data are allowed.

## The story

Chicago's street grid makes a simple promise: 800 address numbers to a mile, a major street every half
mile, and a bus on nearly every major street. On paper, every mile of the city is equal.

I work with transportation data, and I spent this year's challenge testing that promise from the point of
view of the people it serves least: riders who cannot take the stairs, neighborhoods at the edge of the
network, and trips that take far longer than the distance suggests. Every map uses public open data, and
the thirty read as one story in five chapters:

1. **The Grid** – the system as it was built and promised: stations, bus routes, the walk to the train and the street itself.
2. **The Systems** – the systems that run on the grid, and who decides how they work.
3. **The Gaps** – where the promise breaks: trips, places and hours the network does not reach.
4. **The Body** – travel as a physical experience: what riders breathe, how far they can get and what the map tells them.
5. **The Possible** – what the city could be, and the sheet of paper the atlas began on.

Every plate shares one frame and one look: grayscale with an optional color mode, and, for the maps of the
city, Chicago's own address grid, one square per mile, with no basemap. Each day's page is interactive, and each plate can be downloaded as
SVG or as a 300 DPI PNG.

## The maps

### I. The Grid

| Day | Theme | Plate | The question | Data |
| --- | --- | --- | --- | --- |
| 01 | Points | [I. The Doors](https://amitrm.github.io/2026-30d-maps/day01/) | Which ‘L’ stations can a rider who cannot take the stairs use? | [CTA List of 'L' Stops](https://data.cityofchicago.org/d/8pix-ypme) · [CTA GTFS](https://www.transitchicago.com/developers/gtfs/) · [City boundary](https://data.cityofchicago.org/d/qqq8-j68g) |
| 02 | Lines | [II. The Half-Mile Promise](https://amitrm.github.io/2026-30d-maps/day02/) | Which bus routes carry the city, and how often does the bus come? | [CTA Bus Routes, Daily Totals](https://data.cityofchicago.org/d/jyb9-n7fm) · [CTA GTFS](https://www.transitchicago.com/developers/gtfs/) · [City boundary](https://data.cityofchicago.org/d/qqq8-j68g) |
| 03 | Polygons | [III. The Accessible City](https://amitrm.github.io/2026-30d-maps/day03/) | How much of Chicago is a short walk from a vertically accessible ‘L’ station? | [CTA List of 'L' Stops](https://data.cityofchicago.org/d/8pix-ypme) · [OpenStreetMap](https://www.openstreetmap.org/copyright) · [2020 Census](https://www.census.gov/programs-surveys/decennial-census/about/rdo/summary-files.html) · [ACS B18105](https://www.census.gov/programs-surveys/acs) · [City boundary](https://data.cityofchicago.org/d/qqq8-j68g) |
| 04 | Clusters | [IV. Where It Keeps Happening](https://amitrm.github.io/2026-30d-maps/day04/) | Which Chicago streets keep hurting the people who walk and bike on them? | [Traffic Crashes – People](https://data.cityofchicago.org/d/u6pd-qa9d) · [Traffic Crashes – Crashes](https://data.cityofchicago.org/d/85ca-t3if) · [Vision Zero fatalities](https://data.cityofchicago.org/d/gzaz-isa6) · [CDOT crash report, Fall 2025](https://api.chicago.gov/filenet5/servlets/getDocumentContent?applicationId=CompleteStreets&documentId=%7B805EE69A-0000-C518-8777-D32746FEA322%7D) · [OpenStreetMap](https://www.openstreetmap.org/copyright) · [CTA GTFS](https://www.transitchicago.com/developers/gtfs/) · [City boundary](https://data.cityofchicago.org/d/qqq8-j68g) |
| 05 | Senses: Sight | [V. The Signal You Must See](https://amitrm.github.io/2026-30d-maps/day05/) | At how many of Chicago’s crossings must you see the signal to know when to walk? | [CDOT APS report, June 2026](https://www.chicagoaps.org/wp-content/uploads/2026/09/Chicago_APS_Semi-Annual_Report_June_2026_With_Appendices2.pdf) · [ChicagoAPS.org locations](https://www.chicagoaps.org/existing-aps-locations/) · [Remedial Plan Order](https://dralegal.org/wp-content/uploads/2019/09/365_Remedial_Plan_Order_ACC.pdf) · [OpenStreetMap](https://www.openstreetmap.org/copyright) · [CTA](https://www.transitchicago.com/developers/gtfs/), [Metra](https://metra.com/developers) and [Pace](https://pacebus.com/route-timetable-data-services) GTFS · [ACS B18103](https://www.census.gov/programs-surveys/acs) · [City boundary](https://data.cityofchicago.org/d/qqq8-j68g) |
| 06 | Vintage | [VI. Surface Lines, 1929](https://amitrm.github.io/2026-30d-maps/day06/) | How much of today’s CTA bus network still runs where the Chicago Surface Lines’ streetcars ran? | [System of Chicago Surface Lines, 1929 map (UMN scan)](https://umedia.lib.umn.edu/item/p16022coll205:627) · [CTA GTFS](https://www.transitchicago.com/developers/gtfs/) · [OpenStreetMap](https://www.openstreetmap.org/copyright) · [City boundary](https://data.cityofchicago.org/d/qqq8-j68g) |

### II. The Systems

| Day | Theme | Plate | The question | Data |
| --- | --- | --- | --- | --- |
| 07 | 10 minute map | [VII. The Doors, Right Now](https://amitrm.github.io/2026-30d-maps/day07/) | At one moment, which accessible ‘L’ stations could a rider who cannot take the stairs not use? | [CTA Customer Alerts API](https://www.transitchicago.com/developers/alerts/) · [CTA List of 'L' Stops](https://data.cityofchicago.org/d/8pix-ypme) · [OpenStreetMap](https://www.openstreetmap.org/copyright) · [2020 Census](https://www.census.gov/programs-surveys/decennial-census/about/rdo/summary-files.html) · [ACS B18105](https://www.census.gov/programs-surveys/acs) · [CTA GTFS](https://www.transitchicago.com/developers/gtfs/) · [City boundary](https://data.cityofchicago.org/d/qqq8-j68g) |
| 08 | Utopia | [VIII. Chicago, 2038](https://amitrm.github.io/2026-30d-maps/day08/) | If CTA keeps its promise of an accessible ‘L’ by 2038, who gains a step-free walk to a station, and how much of the promise has a date? | [CTA ASAP Strategic Plan (2024)](https://www.transitchicago.com/assets/1/6/ASAP_Strategic_Plan_508_FINAL.pdf) · [CTA Red Line Extension](https://www.transitchicago.com/rle/faq/) · [CTA List of 'L' Stops](https://data.cityofchicago.org/d/8pix-ypme) · [OpenStreetMap](https://www.openstreetmap.org/copyright) · [2020 Census](https://www.census.gov/programs-surveys/decennial-census/about/rdo/summary-files.html) · [CTA GTFS](https://www.transitchicago.com/developers/gtfs/) · [City boundary](https://data.cityofchicago.org/d/qqq8-j68g) |
| 09 | Urban-rural | [IX. Where the Grid Frays](https://amitrm.github.io/2026-30d-maps/day09/) | Chicago’s grid runs on past the city limit, a road every mile. Does the bus run on with it? | [CTA](https://www.transitchicago.com/developers/gtfs/), [Metra](https://metra.com/developers) and [Pace](https://pacebus.com/route-timetable-data-services) GTFS · [2020 Census](https://www.census.gov/programs-surveys/decennial-census/about/rdo/summary-files.html) · [City boundary](https://data.cityofchicago.org/d/qqq8-j68g) |
| 10 | Prompting only | [X. The Line Printer](https://amitrm.github.io/2026-30d-maps/day10/) | At nine at night, how long until a rider who cannot take the stairs is moving? Chicago printed one character per block, as the first computer maps were. | [CTA GTFS](https://www.transitchicago.com/developers/gtfs/) · [OpenStreetMap](https://www.openstreetmap.org/copyright) · [2020 Census](https://www.census.gov/programs-surveys/decennial-census/about/rdo/summary-files.html) · [ACS B18105](https://www.census.gov/programs-surveys/acs) · [City boundary](https://data.cityofchicago.org/d/qqq8-j68g) · [prompts](days/day10-prompting/prompts.md) |
| 11 | Senses: Sound | [XI. What You Hear While You Wait](https://amitrm.github.io/2026-30d-maps/day11/) | Expressways, the ‘L’, freight trains and aircraft: how loud is it where Chicago waits for a train or a bus? | [BTS National Transportation Noise Map](https://www.bts.gov/geospatial/national-transportation-noise-map) · [CDA Midway noise report](https://www.flychicago.com/SiteCollectionDocuments/Community/AccessiblePDFs/Noise/Midway/ANMS/MDW_4Q2025_ANMS_Report.pdf) · [CTA GTFS](https://www.transitchicago.com/developers/gtfs/) · [2020 Census](https://www.census.gov/programs-surveys/decennial-census/about/rdo/summary-files.html) · [City boundary](https://data.cityofchicago.org/d/qqq8-j68g) |
| 12 | Power | [XII. Who Fixes the Sidewalk](https://amitrm.github.io/2026-30d-maps/day12/) | Fifty aldermen get the same money each. How much of it went to the sidewalks, and who asks the city instead? | [Ward Wise menu data](https://github.com/ward-wise/data-analysis) · [City menu reports](https://www.chicago.gov/city/en/depts/obm/provdrs/cap_improve/svcs/cip-archive.html) · [311 Service Requests](https://data.cityofchicago.org/d/v6vf-nfxy) · [Ward Precincts 2013–2022](https://data.cityofchicago.org/d/nvke-umup) · [2020 Census](https://www.census.gov/programs-surveys/decennial-census/about/rdo/summary-files.html) · [ACS B18105](https://www.census.gov/programs-surveys/acs) |

### III. The Gaps

| Day | Theme | Plate | The question | Data |
| --- | --- | --- | --- | --- |
| 13 | Interactions | [XIII. Car or Train](https://amitrm.github.io/2026-30d-maps/day13/) | Where one ‘L’ ride could make the trip, how often does Chicago take a car instead, and when? | [TNP Trips 2025–](https://data.cityofchicago.org/d/6dvr-xwnh) · [CTA List of 'L' Stops](https://data.cityofchicago.org/d/8pix-ypme) · [CTA GTFS](https://www.transitchicago.com/developers/gtfs/) · [2020 Census](https://www.census.gov/programs-surveys/decennial-census/about/rdo/summary-files.html) |
| 14 | Borgesian map | [XIV. The Tattered Map](https://amitrm.github.io/2026-30d-maps/day14/) | A wheelchair user needs a map of every curb ramp and broken slab. How much of Chicago has one? | [Project Sidewalk Chicago](https://sidewalk-chicago.cs.washington.edu/) · [Community Areas](https://data.cityofchicago.org/d/igwz-8jzy) · [CTA GTFS](https://www.transitchicago.com/developers/gtfs/) · [OpenStreetMap](https://www.openstreetmap.org/copyright) |
| 15 | Inside out | [XV. From the End of the Line](https://amitrm.github.io/2026-30d-maps/day15/) | What does Chicago look like with 130th Street, not the Loop, at its center? | [CTA GTFS](https://www.transitchicago.com/developers/gtfs/) · [Metra GTFS](https://metra.com/developers) · [Pace GTFS](https://www.pacebus.com/route-timetable-data-services) · [OpenStreetMap](https://www.openstreetmap.org/copyright) · [2020 Census](https://www.census.gov/programs-surveys/decennial-census/about/rdo/summary-files.html) |
| 16 | Collaborative map | [XVI. Something in the Way](https://amitrm.github.io/2026-30d-maps/day16/) | What do Chicago residents tell the city is blocking the sidewalk, where, and when in the year? | [311 Service Requests](https://data.cityofchicago.org/d/v6vf-nfxy) · [Community Areas](https://data.cityofchicago.org/d/igwz-8jzy) · [City boundary](https://data.cityofchicago.org/d/qqq8-j68g) |
| 17 | Light & dark | [XVII. The 3 a.m. City](https://amitrm.github.io/2026-30d-maps/day17/) | How much of Chicago’s bus grid still runs at 3 a.m., and who is left in the dark? | [CTA GTFS](https://www.transitchicago.com/developers/gtfs/) · [2020 Census](https://www.census.gov/programs-surveys/decennial-census/about/rdo/summary-files.html) · [ACS B08302](https://data.census.gov/table/ACSDT5Y2024.B08302) · [City boundary](https://data.cityofchicago.org/d/qqq8-j68g) |
| 18 | NULL | [XVIII. Ghost Buses](https://amitrm.github.io/2026-30d-maps/day18/) | The timetable promises a bus. How many never come, and where? | [Ghost Buses archive](https://github.com/chihacknight/chn-ghost-buses) · [CTA Bus Tracker](https://www.transitchicago.com/developers/bustracker/) · [CTA GTFS](https://www.transitchicago.com/developers/gtfs/) · [City boundary](https://data.cityofchicago.org/d/qqq8-j68g) |

### IV. The Body

| Day | Theme | Plate | The question | Data |
| --- | --- | --- | --- | --- |
| 19 | Senses: Smell | [XIX. What You Breathe While You Wait](https://amitrm.github.io/2026-30d-maps/day19/) | How much traffic exhaust is in the air where Chicago waits for the bus? | [Open Air Chicago](https://data.cityofchicago.org/d/di9s-96ws) · [CTA GTFS](https://www.transitchicago.com/developers/gtfs/) · [City boundary](https://data.cityofchicago.org/d/qqq8-j68g) |
| 20 | Hexagons | [XX. Jobs in 45 Minutes](https://amitrm.github.io/2026-30d-maps/day20/) | How many jobs can Chicagoans reach in 45 minutes by bus and train? | [LEHD LODES](https://lehd.ces.census.gov/data/#lodes) · [CTA GTFS](https://www.transitchicago.com/developers/gtfs/) · [Metra GTFS](https://metra.com/developers) · [Pace GTFS](https://www.pacebus.com/route-timetable-data-services) · [South Shore Line GTFS](https://mobilitydatabase.org/feeds/gtfs/mdb-585) · [2020 Census](https://www.census.gov/programs-surveys/decennial-census/about/rdo/summary-files.html) · [City boundary](https://data.cityofchicago.org/d/qqq8-j68g) |
| 21 | OpenStreetMap | [XXI. Does the Map Know the Curb?](https://amitrm.github.io/2026-30d-maps/day21/) | Where does OpenStreetMap tell a wheelchair user whether a crosswalk’s curb is lowered? | [OpenStreetMap](https://www.openstreetmap.org/copyright) (Geofabrik extract) · [CTA List of 'L' Stops](https://data.cityofchicago.org/d/8pix-ypme) · [City boundary](https://data.cityofchicago.org/d/qqq8-j68g) |
| 22 | Projections | [XXII. The Chicago Projection](https://amitrm.github.io/2026-30d-maps/day22/) | Chicago’s addresses promise 800 numbers to the mile. Drawn as a map projection, where does the promise hold? | [Street Center Lines](https://data.cityofchicago.org/d/6imu-meau) · [City boundary](https://data.cityofchicago.org/d/qqq8-j68g) |
| 23 | Senses: Taste | [XXIII. The Walk Home with Groceries](https://amitrm.github.io/2026-30d-maps/day23/) | How far does each Chicagoan walk to the nearest full grocery store, and back with the bags? | [USDA SNAP Retailer Locator, historical](https://www.fns.usda.gov/snap/retailer/historical-data) · [OpenStreetMap](https://www.openstreetmap.org/copyright) (Geofabrik extract) · [2020 Census](https://www.census.gov/programs-surveys/decennial-census/about/rdo/summary-files.html) · [Census blocks](https://data.cityofchicago.org/d/3aji-w8h2) · [ACS B18105](https://www.census.gov/programs-surveys/acs) · [City boundary](https://data.cityofchicago.org/d/qqq8-j68g) |
| 24 | Network | [XXIV. The Network, Sitting Down](https://amitrm.github.io/2026-30d-maps/day24/) | Of every trip between two ‘L’ stations, which can a rider using a wheelchair make, and what do the rest cost? | [CTA GTFS](https://www.transitchicago.com/developers/gtfs/) · [CTA List of 'L' Stops](https://data.cityofchicago.org/d/8pix-ypme) · [OpenStreetMap](https://www.openstreetmap.org/copyright) (Geofabrik extract) · [City boundary](https://data.cityofchicago.org/d/qqq8-j68g) |

### V. The Possible

| Day | Theme | Plate | The question | Data |
| --- | --- | --- | --- | --- |
| 25 | Is this a map? | [XXV. Tree Rings](https://amitrm.github.io/2026-30d-maps/day25/) | Every ‘L’ station as a tree, one ring a year since 2001. The dark scars are the months it was closed. | [CTA ‘L’ Station Entries, Daily Totals](https://data.cityofchicago.org/d/5neh-572f) · [CTA List of 'L' Stops](https://data.cityofchicago.org/d/8pix-ypme) · [CTA GTFS](https://www.transitchicago.com/developers/gtfs/) · [City boundary](https://data.cityofchicago.org/d/qqq8-j68g) |
| 26 | Water | [XXVI. As Wide as the Walk](https://amitrm.github.io/2026-30d-maps/day26/) | How far is it to the other side? Chicago’s rivers, drawn as wide as the walk from one bank to the other. | [OpenStreetMap](https://www.openstreetmap.org/copyright) (Geofabrik extract) · [2020 Census](https://www.census.gov/programs-surveys/decennial-census/about/rdo/summary-files.html) · CDOT: [Lake Street](https://www.chicago.gov/city/en/depts/cdot/supp_info/lake-street-bascule-bridge-rehabilitation.html), [Chicago Avenue](https://www.chicago.gov/city/en/depts/cdot/supp_info/chicago-avenue-bridge-and-halsted-street-viaduct-.html) · [City boundary](https://data.cityofchicago.org/d/qqq8-j68g) |
| 27 | New tool | [XXVII. What the Slime Mold Would Build](https://amitrm.github.io/2026-30d-maps/day27/) | A slime-mold model, fed with where Chicagoans live and work, grows a web along the streets. The ‘L’ is a star. | [Tero et al. 2010](https://doi.org/10.1126/science.1177894) · [OpenStreetMap](https://www.openstreetmap.org/copyright) (Geofabrik extract) · [Community Areas](https://data.cityofchicago.org/d/igwz-8jzy) · [2020 Census](https://www.census.gov/programs-surveys/decennial-census/about/rdo/summary-files.html) · [LEHD LODES](https://lehd.ces.census.gov/data/) · [CTA GTFS](https://www.transitchicago.com/developers/gtfs/) · [CTA Bus Routes, Daily Totals](https://data.cityofchicago.org/d/jyb9-n7fm) · [City boundary](https://data.cityofchicago.org/d/qqq8-j68g) |
| 28 | Senses: Feeling | [XXVIII. Calm Islands](https://amitrm.github.io/2026-30d-maps/day28/) | How much of a mile’s ride from home can a rider reach on calm streets? Chicago, block by block. | [OpenStreetMap](https://www.openstreetmap.org/copyright) (Geofabrik extract) · [CDOT Bike Routes](https://data.cityofchicago.org/d/hvv9-38ut) · [2020 Census](https://www.census.gov/programs-surveys/decennial-census/about/rdo/summary-files.html) · [Community Areas](https://data.cityofchicago.org/d/igwz-8jzy) · [City boundary](https://data.cityofchicago.org/d/qqq8-j68g) |
| 29 | Raster | [XXIX. Hot Ground, Long Walk](https://amitrm.github.io/2026-30d-maps/day29/) | Where is the ground hottest on a summer morning, and how far do the people who live there walk to a step-free station? | [Landsat 8–9 Collection 2 Level-2 Surface Temperature](https://www.usgs.gov/landsat-missions/landsat-collection-2-level-2-science-products) via [Microsoft Planetary Computer](https://planetarycomputer.microsoft.com/dataset/landsat-c2-l2) · [CTA List of 'L' Stops](https://data.cityofchicago.org/d/8pix-ypme) · [OpenStreetMap](https://www.openstreetmap.org/copyright) (Geofabrik extract) · [2020 Census](https://www.census.gov/programs-surveys/decennial-census/about/rdo/summary-files.html) · [Community areas](https://data.cityofchicago.org/d/igwz-8jzy) · [City boundary](https://data.cityofchicago.org/d/qqq8-j68g) |
| 30 | Pen & paper | [XXX. Where It Began](https://amitrm.github.io/2026-30d-maps/day30/) | What did a plate of this atlas look like before the first line of code? | Ink on paper, drawn by hand in October 2026 · the 29 published plates of this atlas |

## How it is made

Each day is a Python notebook that pulls open data, checks it, analyzes it and writes one file,
`output/plate.json`. The website reads those files at build time: a JavaScript renderer per plate draws
the map, chart and inset as SVG with D3, and Astro builds the static site. Playwright exports the PNGs.
GitHub Actions deploys `main` to GitHub Pages.

```
atlas/              shared Python helpers: address grid, data portal, GTFS, walk networks, Census, transit times
days/dayNN-<theme>/ one folder per day (index: days/README.md)
  dayNN.ipynb         the analysis, from pull to export
  data/raw/           dated snapshots of the source data (small files only)
  output/plate.json   everything the plate shows, read by the website
reference/          layers shared by every plate: city boundary, 'L' line order, 2020 Census blocks
src/
  plates/             one renderer per plate (dayNN.js) and the registry of page text and sources (index.js)
  pages/              landing page, day pages, bare plates for export, SVG and CSV downloads
  lib/                plate frame, palette, type and grid helpers shared by every renderer
  data/days.json      the thirty days: date, theme, chapter, plate number and title
public/exports/     plate thumbnails (2160 × 2700)
public/downloads/   print PNGs (3240 × 4050, 300 DPI), grayscale and color
scripts/            PNG export
```

### Build it yourself

Requirements: Python 3.11+ with [uv](https://docs.astral.sh/uv/), Node.js 22, and
[osmium-tool](https://osmcode.org/osmium-tool/) for the walking-network days.

```bash
uv sync                                   # Python environment
npm ci                                    # website dependencies
npx playwright install chromium           # once, for the PNG export

npm run dev                               # the site at http://localhost:4321/2026-30d-maps/
npm run build                             # static site in dist/
npm run export                            # plate PNGs into public/ (run after a build)
```

To rerun a day's analysis, run its notebook from its folder:

```bash
cd days/day01-points
uv run jupyter nbconvert --execute --to notebook --inplace day01.ipynb
```

Small source snapshots are committed in each day's `data/raw/`. Large inputs are not: the CTA, Metra and
Pace schedule feeds, the OpenStreetMap extract for Illinois, Census files and rasters. Each notebook's
pull section downloads them or names where to get them, and caches them under `reference/raw/` or the
day's `data/processed/`. The shared reference layers rebuild from the repository root, from their saved
snapshots (add `--refresh` to the first two to pull new data):

```bash
uv run python -m atlas.boundary   # city boundary
uv run python -m atlas.gtfs       # 'L' station order from CTA GTFS
uv run python -m atlas.census     # 2020 Census blocks
```

## Data

All data is public. Each day's sources, dates and caveats are listed in the data ledger on its plate and
page.

## License

Code: [MIT](LICENSE). Maps and text: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
Data remains under its publishers' terms.
