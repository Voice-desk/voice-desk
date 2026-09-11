import { json, route } from "@/server/http";
import { query, transaction } from "@/server/db";
import { ApiError } from "@/server/errors";
import { sendCallSummary } from "@/server/email";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Job = {
  id: string;
  destination: string;
  caller_name: string;
  phone_number: string;
  summary: string | null;
  status: string;
  started_at: Date | null;
};

export const POST = route(async request => {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) throw new ApiError(401, "Invalid job credential.");
  const jobs = await transaction(async client => {
    await client.query(`UPDATE notification_jobs SET status = 'pending' WHERE status = 'sending' AND next_attempt_at <= now()`);
    const result = await client.query<Job>(
      `SELECT n.id, n.destination, c.caller_name, c.phone_number, c.summary, c.status, c.started_at
       FROM notification_jobs n JOIN calls c ON c.id = n.call_id
       WHERE n.status = 'pending' AND n.next_attempt_at <= now()
       ORDER BY n.created_at FOR UPDATE SKIP LOCKED LIMIT 10`,
    );
    if (result.rows.length) {
      await client.query(`UPDATE notification_jobs SET status = 'sending', attempts = attempts + 1, next_attempt_at = now() + interval '15 minutes' WHERE id = ANY($1::uuid[])`, [result.rows.map(job => job.id)]);
    }
    return result.rows;
  });

  let sent = 0;
  for (const job of jobs) {
    try {
      await sendCallSummary({
        idempotencyKey: `call-summary/${job.id}`,
        to: job.destination,
        callerName: job.caller_name,
        phone: job.phone_number,
        summary: job.summary || "",
        status: job.status,
        startedAt: job.started_at?.toISOString() || new Date().toISOString(),
      });
      await query(`UPDATE notification_jobs SET status = 'sent' WHERE id = $1`, [job.id]);
      sent += 1;
    } catch {
      await query(
        `UPDATE notification_jobs SET status = CASE WHEN attempts >= 4 THEN 'failed' ELSE 'pending' END,
         next_attempt_at = now() + (interval '5 minutes' * GREATEST(attempts, 1)) WHERE id = $1`,
        [job.id],
      );
    }
  }
  return json({ claimed: jobs.length, sent });
});
