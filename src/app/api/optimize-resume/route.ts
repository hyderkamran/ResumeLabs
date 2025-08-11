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
    const guidance: string = (body?.job || "").trim();
    const style: string = (body?.industry || "").trim();

    if (!resume) {
      return NextResponse.json({ error: "Provide resume text" }, { status: 400 });
    }

    const systemPrompt = "You are a seasoned tech recruiter and resume coach. Return clear, concise edits.";
    const userPrompt = `
Resume:
${resume}

User guidance (what to emphasize/improve):
${guidance || 'N/A'}

Preferred style/design (tone, format, sections, length):
${style || 'N/A'}

Task:
1) Provide a revised, optimized resume version (ATS-friendly, quantified bullets where possible).
2) Top 5 keyword gaps and how to cover them.
3) One paragraph of strategic feedback.
Respond in markdown with clear sections.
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


