export default function OfferingsPage() {
  return (
    <main className="bg-slate-50 text-slate-900">
      <div className="max-w-6xl mx-auto p-6 space-y-8">
        <section className="rounded-2xl bg-white shadow p-8">
          <h1 className="text-2xl font-bold mb-2">What We Have to Offer</h1>
          <p className="text-slate-600">Tools and guidance designed to help you land interviews faster.</p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl bg-white shadow p-6 space-y-2">
            <h2 className="font-semibold">AI Resume Optimization</h2>
            <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
              <li>ATS-friendly structure and formatting</li>
              <li>Keyword gap analysis</li>
              <li>Quantified bullet improvements</li>
            </ul>
          </div>
          <div className="rounded-xl bg-white shadow p-6 space-y-2">
            <h2 className="font-semibold">Cover Letters That Convert</h2>
            <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
              <li>Tailored to job description and company</li>
              <li>Tone and style controls</li>
              <li>Concise, impactful narratives</li>
            </ul>
          </div>
          <div className="rounded-xl bg-white shadow p-6 space-y-2">
            <h2 className="font-semibold">Interview Preparation</h2>
            <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
              <li>Likely questions by role/seniority</li>
              <li>Model answers and elevator pitch</li>
              <li>Focused short-term study plan</li>
            </ul>
          </div>
          <div className="rounded-xl bg-white shadow p-6 space-y-2">
            <h2 className="font-semibold">File & Image Support</h2>
            <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
              <li>Upload images, PDFs, DOCX, or text</li>
              <li>OCR for images using OpenAI</li>
              <li>Local parsing for PDFs/DOCX</li>
            </ul>
          </div>
        </section>

        <section className="rounded-2xl bg-white shadow p-8">
          <h2 className="text-xl font-semibold mb-2">Why ResumeLabs?</h2>
          <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
            <li>Fast iteration with clear, actionable output</li>
            <li>Privacy-friendly: your key stays server-side</li>
            <li>Built on modern web stack</li>
          </ul>
        </section>
      </div>
    </main>
  );
}


