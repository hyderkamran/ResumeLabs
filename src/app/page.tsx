"use client";

import { useState } from "react";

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
      <div className="flex items-center gap-3">
        <input
          type="file"
          accept="image/*,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
          onChange={async (e) => {
            const f = e.target.files?.[0];
            if (!f) return;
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
        <span className="text-xs text-slate-500">Upload resume (image, PDF, DOCX, or TXT)</span>
      </div>
      <textarea
        className="w-full h-36 border rounded p-3"
        placeholder="Paste your resume text"
        value={resume}
        onChange={(e) => setResume(e.target.value)}
      />
      <textarea
        className="w-full h-28 border rounded p-3"
        placeholder="Paste job description (preferred) or leave blank and specify industry below"
        value={job}
        onChange={(e) => setJob(e.target.value)}
      />
      <input
        className="w-full border rounded p-3"
        placeholder="Industry (e.g., Fintech, Healthcare, SaaS)"
        value={industry}
        onChange={(e) => setIndustry(e.target.value)}
      />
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
      <div className="flex items-center gap-3">
        <input
          type="file"
          accept="image/*,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
          onChange={async (e) => {
            const f = e.target.files?.[0];
            if (!f) return;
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
        <span className="text-xs text-slate-500">Upload resume (image, PDF, DOCX, or TXT)</span>
      </div>
      <textarea
        className="w-full h-36 border rounded p-3"
        placeholder="Paste your resume text"
        value={resume}
        onChange={(e) => setResume(e.target.value)}
      />
      <textarea
        className="w-full h-28 border rounded p-3"
        placeholder="Paste job description"
        value={job}
        onChange={(e) => setJob(e.target.value)}
      />
      <input
        className="w-full border rounded p-3"
        placeholder="Company (optional)"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />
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
  const [resume, setResume] = useState("");
  const [job, setJob] = useState("");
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
      <div className="flex items-center gap-3">
        <input
          type="file"
          accept="image/*,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
          onChange={async (e) => {
            const f = e.target.files?.[0];
            if (!f) return;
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
        <span className="text-xs text-slate-500">Upload resume (image, PDF, DOCX, or TXT)</span>
      </div>
      <textarea
        className="w-full h-28 border rounded p-3"
        placeholder="Resume (optional)"
        value={resume}
        onChange={(e) => setResume(e.target.value)}
      />
      <textarea
        className="w-full h-24 border rounded p-3"
        placeholder="Job description (preferred) or leave blank and specify industry below"
        value={job}
        onChange={(e) => setJob(e.target.value)}
      />
      <input
        className="w-full border rounded p-3"
        placeholder="Industry (e.g., Data Science, Product Mgmt)"
        value={industry}
        onChange={(e) => setIndustry(e.target.value)}
      />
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
            const data = await postJson<ApiResponse>("/api/interview-prep", { resume, job, industry, seniority });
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
        <header className="rounded-2xl p-6 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-700 text-white">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">ResumeLabs</h1>
            <span className="text-xs opacity-80">AI tools for resume, cover letter, and interviews</span>
          </div>
        </header>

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
