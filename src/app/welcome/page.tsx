export default function WelcomePage() {
  return (
    <main className="bg-slate-50 text-slate-900">
      <div className="max-w-6xl mx-auto p-6 space-y-10">
        <section className="rounded-2xl bg-white shadow p-8">
          <h1 className="text-3xl font-bold mb-2">Welcome to ResumeLabs</h1>
          <p className="text-slate-600">Your AI assistant for career documents and interview preparation.</p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-xl bg-white shadow p-6">
            <h2 className="font-semibold mb-1">Resume Optimizer</h2>
            <p className="text-sm text-slate-600">ATS-friendly rewrite, keyword gaps, and strategic feedback.</p>
          </div>
          <div className="rounded-xl bg-white shadow p-6">
            <h2 className="font-semibold mb-1">Cover Letter Writer</h2>
            <p className="text-sm text-slate-600">Tailored letters that highlight measurable impact and fit.</p>
          </div>
          <div className="rounded-xl bg-white shadow p-6">
            <h2 className="font-semibold mb-1">Interview Prep</h2>
            <p className="text-sm text-slate-600">Likely questions, concise model answers, pitch, and study plan.</p>
          </div>
        </section>

        <section className="rounded-2xl bg-white shadow p-8">
          <h2 className="text-xl font-semibold mb-2">Get Started</h2>
          <ol className="list-decimal list-inside space-y-1 text-sm text-slate-700">
            <li>Go to the Tools tab.</li>
            <li>Add your resume (or upload a file) to optimize it.</li>
            <li>Paste a job description to generate cover letters or interview prep.</li>
          </ol>
        </section>
      </div>
    </main>
  );
}


