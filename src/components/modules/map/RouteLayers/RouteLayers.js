'use client';
import { useEffect } from 'react';
import { CircleMarker, Popup, Polyline, useMap } from 'react-leaflet';
import shelters from '@/constants/shelters.json';
export function ShelterLayer(){return shelters.map(s=><CircleMarker key={s.id} center={[s.latitude,s.longitude]} radius={6} pathOptions={{color:s.status==='available'?'#15803d':s.status==='full'?'#dc2626':'#b45309',fillOpacity:.85}}><Popup>{s.name}<br/>ظرفیت آزاد: {s.availableCapacity}<br/>وضعیت آزمایشی: {s.status}</Popup></CircleMarker>);}
export default function RouteLayers({result,live,progress=0,follow,step=0}){
 const map=useMap();
 useEffect(()=>{if(result)map.fitBounds([...result.coordinates,result.origin,[result.shelter.latitude,result.shelter.longitude]],{padding:[25,25],maxZoom:17});},[map,result]);
 useEffect(()=>{if(live&&follow)map.panTo([live.latitude,live.longitude]);},[map,live,follow]);
 if(!result)return null;
 const open=new Set(),closed=new Set();
 for(const s of result.steps.slice(0,step)){open.delete(s.current);closed.add(s.current);for(const id of s.reopened)closed.delete(id);for(const id of s.opened)open.add(id);}
 return <><Polyline positions={result.coordinates} pathOptions={{color:'#16a34a',weight:5}}/><Polyline positions={result.coordinates.slice(0,progress+1)} pathOptions={{color:'#64748b',weight:5}}/><Polyline positions={[result.origin,result.coordinates[0]]} pathOptions={{dashArray:'5 8',color:'#64748b'}}/><Polyline positions={[result.coordinates.at(-1),[result.shelter.latitude,result.shelter.longitude]]} pathOptions={{dashArray:'5 8',color:'#64748b'}}/><CircleMarker center={result.origin} radius={7}><Popup>مبدأ</Popup></CircleMarker><CircleMarker center={[result.shelter.latitude,result.shelter.longitude]} radius={9} pathOptions={{color:'#15803d'}}><Popup>{result.shelter.name}</Popup></CircleMarker>{live&&<CircleMarker center={[live.latitude,live.longitude]} radius={9} pathOptions={{color:'#2563eb'}}/>}{[...closed].map(id=><CircleMarker key={'c'+id} center={result.nodes[id]} radius={2} pathOptions={{color:'#64748b'}}/>)}{[...open].map(id=><CircleMarker key={'o'+id} center={result.nodes[id]} radius={3} pathOptions={{color:'#f59e0b'}}/>)}</>;
}
