import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { products } from "@/lib/products";
export async function GET() {
 if (!supabase) return NextResponse.json({products,mode:"demo"});
 const {data,error}=await supabase.from("products").select("*").eq("available",true).order("created_at",{ascending:false});
 if(error) return NextResponse.json({error:error.message},{status:500});
 return NextResponse.json({products:data,mode:"database"});
}
