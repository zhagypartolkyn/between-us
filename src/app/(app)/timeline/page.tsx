export default function TimelinePage() {
  return (
    <section className="py-8 space-y-6">
      <header className="space-y-2">
        <p className="text-xs font-medium text-rose-400 uppercase tracking-wide">
          Timeline
        </p>
        <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900">
          Your relationship timeline
        </h1>
        <p className="text-sm text-slate-600 max-w-xl">
          Every shared answer becomes part of your story. Scroll back through
          the days, weeks, and months you&apos;ve spent answering together.
        </p>
      </header>

      <div className="space-y-4">
        <div className="rounded-3xl bg-white/95 p-5 sm:p-6 border border-slate-100 shadow-sm">
          <p className="text-xs text-slate-500 mb-1">
            Example view (data coming from Supabase)
          </p>
          <ul className="space-y-4 text-sm text-slate-800">
            <li className="border-l-2 border-rose-200 pl-3">
              <p className="text-xs text-slate-500 mb-0.5">March 10, 2026</p>
              <p className="font-medium">
                “What’s something small I did recently that made you feel
                cared for?”
              </p>
              <p className="text-xs text-slate-600 mt-1">
                You · “When you made tea for me before my call.” <br />
                Partner · “When you put your phone away at dinner.”
              </p>
            </li>
            <li className="border-l-2 border-rose-200 pl-3">
              <p className="text-xs text-slate-500 mb-0.5">March 9, 2026</p>
              <p className="font-medium">
                “What&apos;s one thing you&apos;re looking forward to with us?”
              </p>
              <p className="text-xs text-slate-600 mt-1">
                Answers hidden in this mockup—but in the app, you&apos;ll see
                both side by side.
              </p>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl bg-white/95 p-4 border border-slate-100 shadow-sm text-xs text-slate-700">
          <p className="font-medium text-slate-900 mb-1">Export as PDF</p>
          <p className="mb-2">
            Premium members will be able to export this timeline as a
            keepsake-style PDF—perfect for anniversaries or quiet evenings
            together.
          </p>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full bg-slate-900 text-white px-4 py-2 text-xs font-medium shadow-md hover:bg-slate-800"
          >
            Export timeline (Premium)
          </button>
        </div>
      </div>
    </section>
  );
}

