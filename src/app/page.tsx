export default function Home() {
  return (
    <section className="py-10 sm:py-16">
      <div className="grid gap-10 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-center">
        <div className="space-y-6">
          <p className="inline-flex rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-rose-500 shadow-sm ring-1 ring-rose-100">
            A gentle ritual for the two of you
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-slate-900">
            One meaningful question
            <span className="block text-rose-500">every day, just for you two.</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-xl">
            Between Us creates a private daily pause for you and your partner to
            slow down, share, and really hear each other. Answer one question a
            day, together. See how your story unfolds over time.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href="/auth"
              className="inline-flex items-center justify-center rounded-full bg-slate-900 text-white px-6 py-2.5 text-sm font-medium shadow-md hover:bg-slate-800"
            >
              Start your first question
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center rounded-full bg-white/80 text-slate-800 px-6 py-2.5 text-sm font-medium shadow-sm ring-1 ring-slate-200 hover:bg-white"
            >
              See how it works
            </a>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 text-xs text-slate-600 pt-4">
            <div>
              <p className="font-medium text-slate-800">Daily questions</p>
              <p>Thoughtful prompts to spark honest conversations.</p>
            </div>
            <div>
              <p className="font-medium text-slate-800">Shared timeline</p>
              <p>Watch your relationship story unfold day by day.</p>
            </div>
          </div>
        </div>
        <div className="space-y-4">
          <div className="rounded-3xl bg-white/80 p-5 sm:p-6 shadow-xl shadow-rose-100 border border-rose-50">
            <p className="text-xs font-semibold text-rose-400 mb-1">
              Today&apos;s question
            </p>
            <p className="text-sm sm:text-base text-slate-900 mb-4">
              “What&apos;s one small moment from this week with me that you&apos;re
              grateful for?”
            </p>
            <div className="space-y-3">
              <div className="rounded-2xl bg-rose-50 px-3 py-2 text-xs text-slate-700">
                Your answer is private until you both respond.
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-500">
                <span>Answers unlock together</span>
                <span>Streak · 5 days</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs text-slate-700">
            <div className="rounded-2xl bg-white/80 p-3 border border-slate-100 shadow-sm">
              <p className="font-medium text-slate-900 mb-1">Relationship timeline</p>
              <p>Look back on months of daily reflections, side by side.</p>
            </div>
            <div className="rounded-2xl bg-white/80 p-3 border border-slate-100 shadow-sm">
              <p className="font-medium text-slate-900 mb-1">Gentle insights</p>
              <p>Premium weekly summaries of what you&apos;re both sharing.</p>
            </div>
          </div>
        </div>
      </div>

      <section
        id="how-it-works"
        className="mt-12 sm:mt-16 border-t border-slate-200/70 pt-8 sm:pt-10 space-y-6"
      >
        <h2 className="text-lg sm:text-xl font-semibold text-slate-900">
          How Between Us works
        </h2>
        <div className="grid gap-4 sm:grid-cols-3 text-sm text-slate-700">
          <div className="rounded-2xl bg-white/80 p-4 border border-slate-100 shadow-sm">
            <p className="text-xs font-semibold text-rose-400 mb-1">1 · Create</p>
            <p className="font-medium text-slate-900 mb-1">
              Sign up and invite your partner
            </p>
            <p>
              Use a simple link to bring them in. Once you&apos;re paired, your
              space is just for the two of you.
            </p>
          </div>
          <div className="rounded-2xl bg-white/80 p-4 border border-slate-100 shadow-sm">
            <p className="text-xs font-semibold text-rose-400 mb-1">2 · Answer</p>
            <p className="font-medium text-slate-900 mb-1">
              One shared question each day
            </p>
            <p>
              You both answer in your own words. Answers stay hidden until
              you&apos;re both done.
            </p>
          </div>
          <div className="rounded-2xl bg-white/80 p-4 border border-slate-100 shadow-sm">
            <p className="text-xs font-semibold text-rose-400 mb-1">3 · Grow</p>
            <p className="font-medium text-slate-900 mb-1">
              See your story and insights
            </p>
            <p>
              Revisit your timeline, celebrate your streaks, and (with Premium)
              get gentle weekly reflections.
            </p>
          </div>
        </div>
      </section>
    </section>
  );
}
