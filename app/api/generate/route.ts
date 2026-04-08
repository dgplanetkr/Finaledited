import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

export async function POST(req: NextRequest) {
  try {
    const { systemPrompt, userContent } = await req.json();

    if (!systemPrompt || !userContent) {
      return NextResponse.json(
        { error: "systemPrompt and userContent are required" },
        { status: 400 }
      );
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "서버에 API 키가 설정되지 않았습니다. 관리자에게 문의하세요." },
        { status: 500 }
      );
    }

    const client = new Anthropic({ apiKey });

    const message = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 2048,
      system: systemPrompt,
      messages: [{ role: "user", content: userContent }],
    });

    const content = message.content[0];
    if (content.type !== "text") {
      return NextResponse.json(
        { error: "Unexpected response type" },
        { status: 500 }
      );
    }

    return NextResponse.json({ result: content.text });
  } catch (error: unknown) {
    console.error("API Error:", error);
    const err = error as { status?: number };
    if (err.status === 401) {
      return NextResponse.json(
        { error: "API 키가 유효하지 않습니다. 관리자에게 문의하세요." },
        { status: 401 }
      );
    }
    return NextResponse.json(
      { error: "콘텐츠 생성에 실패했습니다. 잠시 후 다시 시도해주세요." },
      { status: 500 }
    );
  }
}
