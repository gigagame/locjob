import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export const runtime = "nodejs";

type IncomingJob = {
  title: string; company?: string; city?: string; category?: string;
  contract_type?: string; description?: string; apply_url: string;
  source_name: string; source_url?: string; published_at?: string;
  deadline?: string | null;
};

export async function POST(req: NextRequest) {
  const token = req.headers.get("x-locjob-token");
  if (!process.env.LOCJOB_IMPORT_TOKEN || token !== process.env.LOCJOB_IMPORT_TOKEN) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!supabase) return NextResponse.json({ error: "Supabase is not configured" }, { status: 503 });

  const body = await req.json().catch(() => null);
  const jobs: IncomingJob[] = Array.isArray(body?.jobs) ? body.jobs : [];
  if (!jobs.length || jobs.length > 200) {
    return NextResponse.json({ error: "Send between 1 and 200 jobs in { jobs: [...] }" }, { status: 400 });
  }

  const rows = jobs.filter(j => j.title && j.apply_url && j.source_name).map(j => ({
    title: j.title.trim().slice(0, 220),
    company: (j.company || "Entreprise non précisée").slice(0, 180),
    city: (j.city || "Maroc").slice(0, 100),
    category: (j.category || "Autre").slice(0, 100),
    contract_type: (j.contract_type || "Non précisé").slice(0, 80),
    description: (j.description || "").slice(0, 3000),
    apply_url: j.apply_url,
    source_name: j.source_name.slice(0, 180),
    source_url: j.source_url || j.apply_url,
    published_at: j.published_at || new Date().toISOString(),
    deadline: j.deadline || null,
    status: "published",
    dedupe_key: awaitHash(j.apply_url)
  }));
  if (!rows.length) return NextResponse.json({ error: "No valid jobs found" }, { status: 400 });

  const { data, error } = await supabase.from("jobs").upsert(rows, { onConflict: "dedupe_key", ignoreDuplicates: true }).select("id");
  if (error) return NextResponse.json({ error: "Import failed", detail: error.message }, { status: 500 });
  return NextResponse.json({ imported: data?.length ?? 0, received: rows.length });
}

function awaitHash(value: string) {
  // Stable deterministic key; URL is normalized by the SQL-side uniqueness convention.
  return value.trim().toLowerCase().replace(/\/+$/, "").slice(0, 500);
}
