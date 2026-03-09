export default function TodayPage() {
  return (
    <section className="py-8 space-y-6">
      <header className="space-y-2">
        <p className="text-xs font-medium text-rose-400 uppercase tracking-wide">
          Today
        </p>
        <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900">
          Today&apos;s question
        </h1>
        <p className="text-sm text-slate-600 max-w-xl">
          When you&apos;re both ready, write your answers separately. They&apos;ll
          unlock together once you&apos;re both done.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-start">
        <div className="rounded-3xl bg-white/95 p-5 sm:p-6 border border-rose-50 shadow-sm space-y-4">
          <p className="text-xs font-semibold text-rose-400 mb-1">
            Shared question
          </p>
          <p className="text-sm sm:text-base text-slate-900">
            “What&apos;s one thing you&apos;d love for us to do more of together?”
          </p>
          <form className="space-y-3 mt-4">
            <label
              htmlFor="answer"
              className="text-xs font-medium text-slate-700"
            >
              Your answer
            </label>
            <textarea
              id="answer"
              rows={4}
              className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-rose-300 focus:ring-2 focus:ring-rose-100 resize-none"
              placeholder="Write to your partner in your own words..."
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full bg-slate-900 text-white px-5 py-2 text-sm font-medium shadow-md hover:bg-slate-800"
            >
              Save my answer
            </button>
          </form>
          <p className="text-[11px] text-slate-500">
            In the full version, this will save securely to your private
            Supabase database and reveal answers only after you&apos;ve both
            responded.
          </p>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl bg-white/95 p-4 border border-slate-100 shadow-sm text-xs text-slate-700">
            <p className="font-medium text-slate-900 mb-1">
              Answer unlock rules
            </p>
            <ul className="list-disc list-inside space-y-1">
              <li>Your answers stay hidden until both of you have submitted.</li>
              <li>You can always revisit past days from your timeline.</li>
              <li>Missed a day? Your streak resets, but your story stays.</li>
            </ul>
          </div>
          <div className="rounded-2xl bg-white/95 p-4 border border-slate-100 shadow-sm text-xs text-slate-700">
            <p className="font-medium text-slate-900 mb-1">Streak</p>
            <p>
              Once Supabase is connected, this card will show your live streak
              and gentle reminders to check in together.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

