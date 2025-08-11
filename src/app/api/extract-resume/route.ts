import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

// CommonJS packages interop
// eslint-disable-next-line @typescript-eslint/no-var-requires
const pdfParse = require("pdf-parse");
import mammoth from "mammoth";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function extractFromImage(buffer: Buffer, mimeType: string): Promise<string> {
  if (!process.env.OPENAI_API_KEY) throw new Error("OPENAI_API_KEY is not set");
  const base64 = buffer.toString("base64");
  const completion = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL || "gpt-4o-mini",
    temperature: 0,
    messages: [
      {
        role: "user",
        content: [
          { type: "text", text: "Extract the resume text content. Return only clean plain text." },
          { type: "image_url", image_url: { url: `data:${mimeType};base64,${base64}` } },
        ],
      },
    ],
  });
  return completion.choices[0]?.message?.content?.trim() || "";
}

async function extractFromPdf(buffer: Buffer): Promise<string> {
  const data = await pdfParse(buffer);
  return (data.text || "").trim();
}

async function extractFromDocx(buffer: Buffer): Promise<string> {
  const { value } = await mammoth.extractRawText({ buffer });
  return (value || "").trim();
}

export async function POST(req: NextRequest) {
  try {
    const form = await req.formData();
    const file = form.get("file");
    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "Missing file" }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const mimeType = file.type || "application/octet-stream";

    let text = "";
    if (mimeType.startsWith("image/")) {
      text = await extractFromImage(buffer, mimeType);
    } else if (mimeType === "application/pdf") {
      text = await extractFromPdf(buffer);
    } else if (
      mimeType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
      text = await extractFromDocx(buffer);
    } else if (mimeType.startsWith("text/")) {
      text = buffer.toString("utf8");
    } else {
      return NextResponse.json({ error: `Unsupported file type: ${mimeType}` }, { status: 415 });
    }

    if (!text) {
      return NextResponse.json({ error: "Could not extract text from file" }, { status: 422 });
    }

    return NextResponse.json({ text });
  } catch (error: any) {
    return NextResponse.json({ error: error?.message || "Unexpected error" }, { status: 500 });
  }
}


