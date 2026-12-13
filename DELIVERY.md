# SafePath AI — development delivery

Base: dc76f6f, supplied ZIP. Run Node 22+, `npm ci`, `npm test`, `npm run dev`, then `npm run build`.

## Implemented
- Local OSM snapshot, shared graph/shelter services, corrected shelter API and SCC finishing order.
- Home shelter markers and nearest straight-line list, dataset-backed shelter table.
- Independent A* in `src/algorithms/aStar.js`; no routing library. Open/closed sets, g/f scores, admissible distance heuristic, parent reconstruction, reopening, trace. Set scan intentionally favors readability over heap performance.
- Routing API, simulated capacity/access/mode/traffic/blocked way filters, route map and search playback.
- Prototype GPS watch, follow, progress, reroute, arrival, wake lock and optional voice.

## Verification and limitations
Six Node test cases/suites passed, including original graph/shelter tests and new A*/SCC/route tests. npm dependency installation could not complete in this environment (offline cache missing tslib); Next build and browser/mobile/GPS tests were not performed. This is a development candidate, not a fully validated final release. Existing static UI components were retained where possible; not every file was audited. The geographic-data API still uses Overpass for refresh; runtime routing uses the snapshot. Home markers read the same local dataset directly, not the API. Road restrictions are approximate; pedestrian one-way handling, mode-specific destination snapping, segment-based map matching, actual turn instructions, offline map tiles and comprehensive browser testing remain incomplete. Navigation currently uses nearest route vertex and next-node coordinates, not turn-by-turn instructions. Dashed connectors are not verified roads and are excluded from network distance. Simulated traffic is deterministic, not live. Candidate origin snapping tries up to 12 nearby nodes. A* trace can be large. No real emergency use. AI authored the new algorithm; disclose according to course rules.

## Demo
Choose manual origin near 37.5527,45.0761; submit a car route. Inspect destination, distance, search trace. Copy a way ID into blocked roads and recalculate. Change group size/mode. GPS requires localhost or HTTPS and permission; actual movement in Urmia is required for meaningful live navigation. Test denied permissions and offline behavior locally before submission.
