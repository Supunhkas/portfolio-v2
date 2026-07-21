import { NextResponse } from "next/server";
import { getAnthropicClient } from "@/lib/anthropic";
import { checkRateLimit } from "@/lib/rate-limit";
import { assistantRequestSchema } from "@/lib/validations/assistant";
import { buildSystemPrompt } from "@/lib/assistant-prompt";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = assistantRequestSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const { success } = await checkRateLimit(ip);
  if (!success) {
    return NextResponse.json(
      { error: "Too many messages right now — please try again in a minute." },
      { status: 429 }
    );
  }

  const client = getAnthropicClient();
  if (!client) {
    return NextResponse.json(
      { error: "The assistant isn't configured yet. Please use the contact form instead." },
      { status: 503 }
    );
  }

  const { messages } = parsed.data;
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      try {
        const anthropicStream = client.messages.stream({
          model: "claude-haiku-4-5",
          max_tokens: 500,
          system: buildSystemPrompt(),
          messages,
        });

        anthropicStream.on("text", (text) => {
          controller.enqueue(encoder.encode(text));
        });

        await anthropicStream.finalMessage();
        controller.close();
      } catch {
        controller.error(new Error("Assistant request failed."));
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache",
    },
  });
}
