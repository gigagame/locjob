import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export const runtime = "nodejs";

export async function GET() {
  if (!supabase) {
    return NextResponse.json({ jobs: [], live: false });
  }

  const { data, error } = await supabase
    .from("jobs")
    .select("id,title,company,city,category,contract_type,description,apply_url,source_name,published_at,deadline,featured")
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .limit(100);

  if (error) {
    console.error("LOCJOB jobs API:", error.message);
    return NextResponse.json({ jobs: [], live: false, error: "Unable to load jobs" }, { status: 503 });
  }

  return NextResponse.json({ jobs: data ?? [], live: true });
}
