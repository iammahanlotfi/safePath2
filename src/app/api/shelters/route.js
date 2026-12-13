import { NextResponse } from 'next/server';
import { getShelterService } from '@/services/shelters/shelterService';
export const dynamic = 'force-dynamic';
export function GET(request) {
  try {
    const service = getShelterService(), params = new URL(request.url).searchParams;
    if (params.has('id')) { const data = service.getById(params.get('id')); return NextResponse.json({success: !!data, data}, {status: data ? 200 : 404}); }
    const data = params.has('status') ? service.getByStatus(params.get('status')) : service.getAll();
    return NextResponse.json({success:true, source:'SafePath Simulated Dataset', attribution:'© OpenStreetMap contributors', summary:{...service.getSummary(), returned:data.length}, data});
  } catch (error) { console.error(error); return NextResponse.json({success:false,message:'خطا در دریافت پناهگاه‌ها'}, {status:500}); }
}
