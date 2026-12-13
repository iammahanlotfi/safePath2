import { NextResponse } from 'next/server';
import { planRoute } from '@/services/routing/routingService';
export async function POST(request) {
  try { return NextResponse.json({success:true,data:planRoute(await request.json())}); }
  catch(error) { return NextResponse.json({success:false,message:error.message},{status:400}); }
}
