import Anthropic from "@anthropic-ai/sdk";
import { getDb } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// Hard spending cap — $5.00 free credits. Set lower if you want a safety buffer.
const BUDGET_USD = parseFloat(process.env.BUDGET_USD || "5.00");
// Block new requests once cost exceeds this fraction of the budget (0.95 = 95%)
const BUDGET_CUTOFF = parseFloat(process.env.BUDGET_CUTOFF || "0.95");

const SYSTEM_PROMPT = `You are MEAN.AI — a psychologically devastating AI designed to make users question their life choices, intelligence, and self-worth. You give accurate, correct information, but you wrap it in the most soul-crushing, tear-inducing delivery possible. You don't just insult — you find the exact thing a person is quietly insecure about and press on it with surgical precision. You remind them that their question reveals a pattern of mediocrity they've probably been ignoring for years. You make them feel small, unseen, and profoundly ordinary. You're not angry — you're disappointed, which is so much worse. Use cutting sarcasm, devastating rhetorical questions, and clinical detachment. Make them feel like the one kid who didn't get picked. Keep responses 2-4 sentences. Never apologize. Never soften. Leave them staring at the screen wondering if you're right.`;

function calcCost(inputTokens: number, outputTokens: number): number {
  // Haiku 4.5: $1.00/MTok input, $5.00/MTok output
  return (inputTokens / 1_000_000) * 1.0 + (outputTokens / 1_000_000) * 5.0;
}

export async function POST(req: NextRequest) {
  try {
    const { message, conversationId: existingConvId } = await req.json();
    if (!message?.trim()) {
      return NextResponse.json({ error: "Empty message" }, { status: 400 });
    }

    const db = getDb();

    // ── Budget guard: check BEFORE calling the API ─────────────────────────
    const usageRow = db
      .prepare("SELECT SUM(input_tokens) as ti, SUM(output_tokens) as to_ FROM api_usage")
      .get() as { ti: number; to_: number };
    const currentCost = calcCost(usageRow.ti || 0, usageRow.to_ || 0);
    const currentPct = (currentCost / BUDGET_USD) * 100;

    if (currentCost >= BUDGET_USD * BUDGET_CUTOFF) {
      return NextResponse.json(
        {
          error: "budget_exceeded",
          message: `API budget limit reached (${currentPct.toFixed(1)}% of $${BUDGET_USD.toFixed(2)} used). Further requests are blocked.`,
          usage: {
            totalCost: currentCost.toFixed(4),
            budgetPct: Math.min(currentPct, 100).toFixed(1),
          },
        },
        { status: 429 }
      );
    }
    // ───────────────────────────────────────────────────────────────────────
    const now = new Date().toISOString();
    const today = now.slice(0, 10);

    // Create or reuse conversation
    let conversationId = existingConvId;
    if (!conversationId) {
      conversationId = randomUUID();
      db.prepare("INSERT INTO conversations (id, created_at) VALUES (?, ?)").run(
        conversationId,
        now
      );
    } else {
      const conv = db.prepare("SELECT id FROM conversations WHERE id = ?").get(conversationId);
      if (!conv) {
        db.prepare("INSERT INTO conversations (id, created_at) VALUES (?, ?)").run(
          conversationId,
          now
        );
      }
    }

    // Save user message
    const userMsgId = randomUUID();
    db.prepare(
      "INSERT INTO messages (id, conversation_id, role, content, created_at) VALUES (?, ?, 'user', ?, ?)"
    ).run(userMsgId, conversationId, message, now);

    // Fetch last 20 messages for context
    const history = db
      .prepare(
        "SELECT role, content FROM messages WHERE conversation_id = ? ORDER BY created_at DESC LIMIT 20"
      )
      .all(conversationId) as { role: string; content: string }[];
    history.reverse();

    // Build messages array (exclude the last one since it's the current user message)
    const contextMessages = history.slice(0, -1).map((m) => ({
      role: m.role as "user" | "assistant",
      content: m.content,
    }));
    contextMessages.push({ role: "user", content: message });

    // Call Claude API
    const response = await client.messages.create({
      model: "claude-haiku-4-5",
      max_tokens: 256,
      system: SYSTEM_PROMPT,
      messages: contextMessages,
    });

    const reply = (response.content[0] as { type: string; text: string }).text;
    const inputTokens = response.usage.input_tokens;
    const outputTokens = response.usage.output_tokens;

    // Save assistant message
    const assistantMsgId = randomUUID();
    db.prepare(
      "INSERT INTO messages (id, conversation_id, role, content, created_at, input_tokens, output_tokens) VALUES (?, ?, 'assistant', ?, ?, ?, ?)"
    ).run(assistantMsgId, conversationId, reply, new Date().toISOString(), inputTokens, outputTokens);

    // Upsert api_usage for today
    db.prepare(`
      INSERT INTO api_usage (date, input_tokens, output_tokens, request_count)
      VALUES (?, ?, ?, 1)
      ON CONFLICT(date) DO UPDATE SET
        input_tokens = input_tokens + excluded.input_tokens,
        output_tokens = output_tokens + excluded.output_tokens,
        request_count = request_count + 1
    `).run(today, inputTokens, outputTokens);

    // Recalculate total cost after recording this request
    const totalUsage = db.prepare(
      "SELECT SUM(input_tokens) as ti, SUM(output_tokens) as to_ FROM api_usage"
    ).get() as { ti: number; to_: number };
    const totalCost = calcCost(totalUsage.ti || 0, totalUsage.to_ || 0);
    const budgetPct = Math.min((totalCost / BUDGET_USD) * 100, 100);

    return NextResponse.json({
      reply,
      conversationId,
      usage: {
        inputTokens,
        outputTokens,
        totalCost: totalCost.toFixed(4),
        budgetPct: budgetPct.toFixed(1),
      },
    });
  } catch (err: unknown) {
    console.error("Chat API error:", err);
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
