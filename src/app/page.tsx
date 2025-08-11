"use client";

import { useState } from "react";
import { WidgetCard, LabeledTextArea, LabeledInput, ChipGroup, FileDropzone } from "@/components/widgets";

type ApiResponse = { result?: string; error?: string };

async function postJson<T>(url: string, payload: unknown): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const msg = (await res.json().catch(() => ({}))) as ApiResponse;
    throw new Error(msg.error || res.statusText);
  }
  return (await res.json()) as T;
}

function SectionShell({ title, subtitle, children, accent }: { title: string; subtitle?: string; children: React.ReactNode; accent: string }) {
  return (
    <div className="bg-white rounded-2xl shadow border border-slate-100 overflow-hidden">
      <div className={`px-5 py-3 text-white ${accent}`}>
        <h2 className="font-semibold text-lg">{title}</h2>
        {subtitle ? <p className="text-xs opacity-90">{subtitle}</p> : null}
      </div>
      <div className="p-5 space-y-4">{children}</div>
    </div>
  );
}

async function uploadAndExtract(file: File): Promise<string> {
  const fd = new FormData();
  fd.append("file", file);
  const res = await fetch("/api/extract-resume", { method: "POST", body: fd });
  if (!res.ok) {
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(data.error || res.statusText);
  }
  const data = (await res.json()) as { text: string };
  return data.text || "";
}

function ResumeOptimizer() {
  const [resume, setResume] = useState("");
  const [job, setJob] = useState("");
  const [industry, setIndustry] = useState("");
  const [loading, setLoading] = useState(false);
  const [out, setOut] = useState("");

  return (
    <SectionShell
      title="Resume Optimizer"
      subtitle="ATS-friendly rewrite, keyword gaps, and feedback"
      accent="bg-gradient-to-r from-blue-600 to-indigo-600"
    >
      <WidgetCard title="Upload Resume" description="Image, PDF, DOCX, or TXT">
        <FileDropzone
          accept="image/*,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
          onFile={async (f) => {
            setLoading(true);
            try {
              const text = await uploadAndExtract(f);
              setResume(text);
            } catch (err: any) {
              alert(err.message || "Failed to extract text");
            }
            setLoading(false);
          }}
        />
      </WidgetCard>
      <LabeledTextArea label="Resume Text" placeholder="Paste your resume text" value={resume} onChange={setResume} />
      <LabeledTextArea label="What to emphasize or improve" helper="Skills, achievements, keywords, ATS" value={job} onChange={setJob} rows={5} />
      <LabeledInput label="Preferred style/design" helper="Tone, format, sections, length" value={industry} onChange={setIndustry} />
      <button
        className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded p-3 disabled:opacity-60"
        disabled={loading}
        onClick={async () => {
          setOut("");
          setLoading(true);
          try {
            const data = await postJson<ApiResponse>("/api/optimize-resume", { resume, job, industry });
            setOut(data.result || "");
          } catch (e: any) {
            setOut(e.message || "Request failed");
          }
          setLoading(false);
        }}
      >
        {loading ? "Working..." : "Optimize Resume"}
      </button>
      <pre className="prose max-w-none whitespace-pre-wrap text-sm">{out}</pre>
    </SectionShell>
  );
}

function CoverLetterWriter() {
  const [resume, setResume] = useState("");
  const [job, setJob] = useState("");
  const [company, setCompany] = useState("");
  const [loading, setLoading] = useState(false);
  const [out, setOut] = useState("");

  return (
    <SectionShell
      title="Cover Letter Writer"
      subtitle="Tailored 250–400 words with quantifiable alignment"
      accent="bg-gradient-to-r from-emerald-600 to-teal-600"
    >
      <LabeledTextArea label="Add Your Cover Letter" value={resume} onChange={setResume} />
      <LabeledTextArea label="Job description" value={job} onChange={setJob} rows={5} />
      <LabeledInput label="Company (optional)" value={company} onChange={setCompany} />
      <button
        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded p-3 disabled:opacity-60"
        disabled={loading}
        onClick={async () => {
          setOut("");
          setLoading(true);
          try {
            const data = await postJson<ApiResponse>("/api/cover-letter", { resume, job, company });
            setOut(data.result || "");
          } catch (e: any) {
            setOut(e.message || "Request failed");
          }
          setLoading(false);
        }}
      >
        {loading ? "Working..." : "Generate Cover Letter"}
      </button>
      <pre className="prose max-w-none whitespace-pre-wrap text-sm">{out}</pre>
    </SectionShell>
  );
}

function InterviewPrep() {
  const [job, setJob] = useState("");
  const [company, setCompany] = useState("");
  const [industry, setIndustry] = useState("");
  const [seniority, setSeniority] = useState("mid");
  const [loading, setLoading] = useState(false);
  const [out, setOut] = useState("");

  return (
    <SectionShell
      title="Interview Prep"
      subtitle="Likely questions, model answers, elevator pitch, study plan"
      accent="bg-gradient-to-r from-violet-600 to-fuchsia-600"
    >
      <LabeledInput label="Add Company" value={company} onChange={setCompany} />
      <LabeledTextArea label="Job description" value={job} onChange={setJob} rows={4} />
      <LabeledInput label="Industry" helper="e.g., Data Science, Product Mgmt" value={industry} onChange={setIndustry} />
      <select
        className="w-full border rounded p-3"
        value={seniority}
        onChange={(e) => setSeniority(e.target.value)}
      >
        <option value="junior">Junior</option>
        <option value="mid">Mid</option>
        <option value="senior">Senior</option>
        <option value="lead">Lead</option>
      </select>
      <button
        className="w-full bg-violet-600 hover:bg-violet-700 text-white rounded p-3 disabled:opacity-60"
        disabled={loading}
        onClick={async () => {
          setOut("");
          setLoading(true);
          try {
            const jobCombined = company ? `Company: ${company}\n${job}` : job;
            const data = await postJson<ApiResponse>("/api/interview-prep", { job: jobCombined, industry, seniority });
            setOut(data.result || "");
          } catch (e: any) {
            setOut(e.message || "Request failed");
          }
          setLoading(false);
        }}
      >
        {loading ? "Working..." : "Generate Interview Prep"}
      </button>
      <pre className="prose max-w-none whitespace-pre-wrap text-sm">{out}</pre>
    </SectionShell>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="max-w-6xl mx-auto p-6 space-y-8">

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <ResumeOptimizer />
          <CoverLetterWriter />
          <InterviewPrep />
        </section>

        <footer className="text-center text-xs text-slate-500">
          Built with Next.js + OpenAI. Set OPENAI_API_KEY in .env.local.
        </footer>
      </div>
    </div>
  );
}
