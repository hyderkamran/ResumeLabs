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
    const company: string = (body?.company || "").trim();

    if (!resume || !job) {
      return NextResponse.json({ error: "Provide resume and job description" }, { status: 400 });
    }

    const systemPrompt = "You are an expert cover letter writer. Keep it 250–400 words, specific and personable.";
    const userPrompt = `
Candidate resume:
${resume}

Job description:
${job}

Company:
${company || 'N/A'}

Task: Write a tailored cover letter. Use the company name if provided. Avoid fluff; show alignment with 2–3 role requirements and 1 quantified achievement. Close with a polite call to action.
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


