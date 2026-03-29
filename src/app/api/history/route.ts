import { getDb } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const db = getDb();

    const conversations = db
      .prepare(`
        SELECT c.id, c.created_at,
               (SELECT content FROM messages WHERE conversation_id = c.id AND role = 'user' ORDER BY created_at ASC LIMIT 1) as first_message,
               (SELECT COUNT(*) FROM messages WHERE conversation_id = c.id) as message_count
        FROM conversations c
        ORDER BY c.created_at DESC
        LIMIT 20
      `)
      .all() as {
      id: string;
      created_at: string;
      first_message: string | null;
      message_count: number;
    }[];

    return NextResponse.json({ conversations });
  } catch (err: unknown) {
    console.error("History API error:", err);
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
