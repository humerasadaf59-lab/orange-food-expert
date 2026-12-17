import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
export async function POST(req:NextRequest) {
 try {
  const body=await req.json();
  const {customer_name,phone,address,fulfillment,items,total,notes}=body;
  if(!customer_name || !phone || !address || !Array.isArray(items) || !items.length)
   return NextResponse.json({error:"Please complete your name, phone, address and cart."},{status:400});
  const order={customer_name,phone,address,fulfillment:fulfillment||"delivery",items,total:Number(total)||0,notes:notes||"",status:"pending"};
  if(!supabase) return NextResponse.json({ok:true,mode:"demo",message:"Order details validated. Connect Supabase to save orders permanently."});
  const {data,error}=await supabase.from("orders").insert(order).select("id").single();
  if(error) return NextResponse.json({error:error.message},{status:500});
  return NextResponse.json({ok:true,orderId:data.id,mode:"database"});
 } catch { return NextResponse.json({error:"Invalid order request."},{status:400}); }
}
