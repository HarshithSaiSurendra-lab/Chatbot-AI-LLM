import { getDb } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const db = getDb();
    const today = new Date().toISOString().slice(0, 10);

    const todayRow = db
      .prepare("SELECT * FROM api_usage WHERE date = ?")
      .get(today) as { input_tokens: number; output_tokens: number; request_count: number } | undefined;

    const totalRow = db
      .prepare("SELECT SUM(input_tokens) as ti, SUM(output_tokens) as to_, SUM(request_count) as rc FROM api_usage")
      .get() as { ti: number; to_: number; rc: number };

    const totalInputTokens = totalRow.ti || 0;
    const totalOutputTokens = totalRow.to_ || 0;
    const totalRequests = totalRow.rc || 0;

    // Haiku: $1.00/MTok input, $5.00/MTok output
    const totalCost =
      (totalInputTokens / 1_000_000) * 1.0 +
      (totalOutputTokens / 1_000_000) * 5.0;
    const budgetPct = Math.min((totalCost / 5.0) * 100, 100);

    const todayCost =
      ((todayRow?.input_tokens || 0) / 1_000_000) * 1.0 +
      ((todayRow?.output_tokens || 0) / 1_000_000) * 5.0;

    return NextResponse.json({
      today: {
        inputTokens: todayRow?.input_tokens || 0,
        outputTokens: todayRow?.output_tokens || 0,
        requests: todayRow?.request_count || 0,
        cost: todayCost.toFixed(4),
      },
      total: {
        inputTokens: totalInputTokens,
        outputTokens: totalOutputTokens,
        requests: totalRequests,
        cost: totalCost.toFixed(4),
        budgetPct: budgetPct.toFixed(1),
      },
    });
  } catch (err: unknown) {
    console.error("Usage API error:", err);
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
