import snapshot from '../../../tests/urmia-road-network.json' with { type: 'json' };
import { buildRoadGraph } from './graphBuilder.js';
let graph;
export function getRoadGraph() { return graph ??= buildRoadGraph(snapshot.data); }
