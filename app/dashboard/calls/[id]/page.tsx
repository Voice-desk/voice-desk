import Link from "next/link";
import { ArrowLeft, Clock3, FileText, PhoneCall } from "lucide-react";
import { notFound } from "next/navigation";
import { query } from "@/server/db";
import { requirePageSession, workspaceFor } from "@/server/session";

export const dynamic = "force-dynamic";

export default async function CallDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const current = await requirePageSession(); const workspace = await workspaceFor(current.user.id); const { id } = await params;
  const result = await query(`SELECT caller_name, phone_number, status, summary, transcript, duration_seconds, started_at FROM calls WHERE id = $1 AND organization_id = $2`, [id, workspace.id]);
  const call = result.rows[0]; if (!call) notFound();
  return <div className="space-y-8"><Link href="/dashboard" className="inline-flex items-center gap-2 text-sm font-bold text-[#58736b]"><ArrowLeft className="size-4" />Back to calls</Link><div className="page-heading"><div><p className="eyebrow">Call outcome</p><h1>{call.caller_name}</h1><p>{call.phone_number}</p></div><span className="status-pill">{String(call.status).replaceAll("_", " ")}</span></div><div className="grid gap-6 lg:grid-cols-2"><section className="panel"><div className="section-title"><span><PhoneCall className="size-5" /></span><div><h2>Summary</h2><p>{call.duration_seconds ? `${Math.floor(Number(call.duration_seconds) / 60)}m ${Number(call.duration_seconds) % 60}s` : "Duration pending"}</p></div></div><p className="mt-6 whitespace-pre-wrap text-sm leading-7 text-[#58736b]">{call.summary || "No summary was produced for this call."}</p></section><section className="panel"><div className="section-title"><span><FileText className="size-5" /></span><div><h2>Transcript</h2><p>Conversation record</p></div></div><p className="mt-6 max-h-[520px] overflow-auto whitespace-pre-wrap text-sm leading-7 text-[#58736b]">{call.transcript || "The transcript is not available yet."}</p></section></div></div>;
}
