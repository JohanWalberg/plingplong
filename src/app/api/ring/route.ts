import { addRing, totalRings } from "@/lib/ring-count";

export const dynamic = "force-dynamic";

const headers = { "cache-control": "no-store" };

/** The total so far, for the page to show before anyone has pressed anything. */
export function GET() {
  return Response.json({ total: totalRings() }, { headers });
}

/** One press of the doorbell. Answers with the new total. */
export function POST() {
  return Response.json({ total: addRing() }, { headers });
}
