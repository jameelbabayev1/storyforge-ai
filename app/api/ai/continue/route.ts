import { NextRequest } from "next/server";
import { anthropic, CLAUDE_MODEL } from "@/lib/anthropic/client";
import { buildContinuePrompt, SYSTEM_PROMPTS } from "@/lib/anthropic/prompts";
import { buildAdaptedSystemPrompt } from "@/lib/ml/writer-adaptation";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { content, style_profile, writer_profile } = body;

  if (!content || content.replace(/<[^>]*>/g, "").trim().length < 10) {
    return new Response(
      JSON.stringify({ error: "Content too short to continue" }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  const plainContent = content.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

  // ML: build adapted system prompt from writer's learned profile + style
  const systemPrompt = buildAdaptedSystemPrompt({
    basePrompt: SYSTEM_PROMPTS.writer,
    writerProfile: writer_profile || null,
    styleProfile: style_profile || null,
    recentContext: plainContent,
  });

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      try {
        const messageStream = await anthropic.messages.stream({
          model: CLAUDE_MODEL,
          max_tokens: 1024,
          system: systemPrompt,
          messages: [
            {
              role: "user",
              content: buildContinuePrompt({ content: plainContent }),
            },
          ],
        });

        for await (const chunk of messageStream) {
          if (
            chunk.type === "content_block_delta" &&
            chunk.delta.type === "text_delta"
          ) {
            const data = `data: ${JSON.stringify({ text: chunk.delta.text })}\n\n`;
            controller.enqueue(encoder.encode(data));
          }
        }

        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
      } catch (err) {
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({ error: "Stream failed" })}\n\n`
          )
        );
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
