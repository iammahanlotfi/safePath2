import { aStar } from '../../algorithms/aStar.js';
import { getRoadGraph } from '../graph/graphService.js';
import { getShelterService } from '../shelters/shelterService.js';
import { calculateGeographicDistance as distance } from '../../utils/geographicDistance.js';
const speeds = {walk: 1.3, wheel: 0.8, car: 8.3};
const access = {walk:'pedestrian', wheel:'wheelchair', car:'vehicle'};
export function planRoute({latitude, longitude, people=1, mode='walk', priority='combined', blockedWays=[], crowd=0, destinationId}) {
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude) || !Number.isInteger(people) || people<1 || people>20 || !Object.hasOwn(speeds,mode) || !['combined','time','distance','safe','crowd'].includes(priority) || !Array.isArray(blockedWays) || !Number.isFinite(crowd) || crowd<0 || crowd>1) throw new Error('ورودی نامعتبر');
  const graph = getRoadGraph(), origin={lat:latitude,lon:longitude}, blocked=new Set(blockedWays.map(Number));
  const allowed = e => {
    const t=e.tags, h=t.highway;
    if (blocked.has(e.wayId) || ['private','no'].includes(t.access)) return false;
    if (mode==='car') return !['footway','path','steps','pedestrian','cycleway'].includes(h) && t.motor_vehicle!=='no' && t.motorcar!=='no';
    return !['motorway','motorway_link','trunk','trunk_link'].includes(h) && t.foot!=='no' && (mode!=='wheel' || (h!=='steps' && t.wheelchair!=='no' && !['sand','mud','gravel'].includes(t.surface)));
  };
  const traffic=e=>crowd*(1+(Number(e.wayId)%7)/6);
  const seconds=e=>e.distance/speeds[mode]*(1+traffic(e));
  const cost=e=> !allowed(e)?Infinity:priority==='distance'?e.distance:priority==='time'?seconds(e):e.distance*(1+(priority==='safe'?(e.tags.highway==='primary'?1:0):priority==='crowd'?traffic(e):traffic(e)*0.5+(e.tags.highway==='primary'?0.3:0)));
  let start, nearest=Infinity;
  const starts=[];
  for(const [id,edges] of graph.adjacencyList) if(edges.some(allowed)){const d=distance(origin,graph.vertices.get(id));if(d<=250)starts.push({id,d});if(d<nearest){nearest=d;start=id;}}
  if(nearest>250) throw new Error('مبدأ خارج از شبکه قابل دسترس ارومیه است؛ روی نقشه انتخاب کنید.');
  const heuristic=(a,b)=>distance(graph.vertices.get(a),graph.vertices.get(b))/(priority==='time'?speeds[mode]:1);
  const candidates=getShelterService().getAll().filter(s=>s.status==='available'&&s.availableCapacity>=people&&s.accessibility[access[mode]]&&(!destinationId||s.id===destinationId)).map(s=>({s,bound:heuristic(start,s.graphNodeId)})).sort((a,b)=>a.bound-b.bound);
  let best=null, shelter=null;
  // Try nearby alternative road nodes if the closest node is on an isolated segment.
  for(const candidate of starts.sort((a,b)=>a.d-b.d).slice(0,12)) {
    start=candidate.id; nearest=candidate.d;
    const ordered=candidates.map(({s})=>({s,bound:heuristic(start,s.graphNodeId)})).sort((a,b)=>a.bound-b.bound);
    for(const {s,bound} of ordered){if(best&&bound>=best.cost)break;const result=aStar(graph,start,s.graphNodeId,{cost,heuristic});if(result&&(!best||result.cost<best.cost)){best=result;shelter=s;}}
    if(best)break;
  }
  if(!best) throw new Error('هیچ مسیر یا پناهگاه مناسب یافت نشد.');
  best=aStar(graph,start,shelter.graphNodeId,{cost,heuristic,trace:true});
  const point=id=>{const v=graph.vertices.get(id);return [v.lat,v.lon];};
  const coordinates=best.path.map(point), nodes={};
  for(const step of best.steps) for(const id of [step.current,...step.opened]) nodes[id]=point(id);
  return {shelter, coordinates, origin:[latitude,longitude], distanceMeters:best.edges.reduce((n,e)=>n+e.distance,0), etaSeconds:best.edges.reduce((n,e)=>n+seconds(e),0), cost:best.cost, expanded:best.expanded, elapsedMs:best.elapsedMs, steps:best.steps,nodes,wayIds:[...new Set(best.edges.map(e=>e.wayId))],snapDistance:nearest};
}
