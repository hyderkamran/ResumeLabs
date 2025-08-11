import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: NextRequest) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ error: "OPENAI_API_KEY is not set" }, { status: 500 });
    }

    const body = await req.json();
    const resume: string = (body?.resume || "").trim();
    const job: string = (body?.job || "").trim();
    const industry: string = (body?.industry || "").trim();
    const seniority: string = (body?.seniority || "mid").trim();

    if (!(job || industry)) {
      return NextResponse.json({ error: "Provide job or industry" }, { status: 400 });
    }

    const systemPrompt = "You are an interview coach. Provide realistic questions and concise model answers.";
    const userPrompt = `
Resume (optional):
${resume || 'N/A'}

Target role/industry:
${job || industry}

Seniority: ${seniority}

Task:
1) 8–12 likely interview questions (mix of behavioral and technical/domain as appropriate).
2) Brief model answers (2–5 sentences each).
3) A 60-second elevator pitch, with structure bullets.
4) A short study plan (1–2 weeks).
Respond in markdown.
`;

    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      temperature: 0.7,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
    });

    const content = completion.choices[0]?.message?.content?.trim() || "";
    return NextResponse.json({ result: content });
  } catch (error: any) {
    return NextResponse.json({ error: error?.message || "Unexpected error" }, { status: 500 });
  }
}


