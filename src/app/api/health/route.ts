import { db } from "@/db";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

/**
 * Deployment health check.
 *
 * Reports `ok: true` only when the optional database is reachable. When no
 * DATABASE_URL is configured (this site does not require one) it reports
 * `ok: false` instead of throwing, so the route can always be imported and
 * built.
 */
export async function GET() {
  if (!db) {
    return Response.json(
      { ok: false, reason: "DATABASE_URL not configured" },
      { status: 503 },
    );
  }

  try {
    await db.execute(sql`select 1`);
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false }, { status: 500 });
  }
}
