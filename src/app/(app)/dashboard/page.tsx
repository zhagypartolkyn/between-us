export default function DashboardPage() {
  return (
    <section className="py-8 space-y-6">
      <header className="space-y-2">
        <p className="text-xs font-medium text-rose-400 uppercase tracking-wide">
          Dashboard
        </p>
        <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900">
          Welcome back to your space.
        </h1>
        <p className="text-sm text-slate-600 max-w-xl">
          Invite your partner, keep up your daily question streak, and revisit
          the moments you&apos;ve shared together.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-white/90 p-4 border border-rose-50 shadow-sm">
          <p className="text-xs text-slate-500 mb-1">Today&apos;s streak</p>
          <p className="text-3xl font-semibold text-slate-900">0</p>
          <p className="text-xs text-slate-500 mt-1">
            Consecutive days you&apos;ve both answered.
          </p>
        </div>
        <div className="rounded-2xl bg-white/90 p-4 border border-rose-50 shadow-sm">
          <p className="text-xs text-slate-500 mb-1">This week</p>
          <p className="text-sm text-slate-800">
            Answer together at least 4 days to build momentum.
          </p>
        </div>
        <div className="rounded-2xl bg-white/90 p-4 border border-rose-50 shadow-sm">
          <p className="text-xs text-slate-500 mb-1">Premium insights</p>
          <p className="text-sm text-slate-800">
            Unlock weekly reflections and PDF exports with Between Us Premium.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="rounded-3xl bg-white/95 p-5 sm:p-6 border border-slate-100 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900 mb-2">
            Today&apos;s question
          </h2>
          <p className="text-sm text-slate-700 mb-4">
            Head to{" "}
            <a
              href="/today"
              className="font-medium text-rose-500 hover:text-rose-600"
            >
              your daily question
            </a>{" "}
            to answer together and keep your streak alive.
          </p>
          <a
            href="/today"
            className="inline-flex items-center justify-center rounded-full bg-slate-900 text-white px-5 py-2 text-sm font-medium shadow-md hover:bg-slate-800"
          >
            Go to today&apos;s question
          </a>
        </div>

        <div className="rounded-3xl bg-white/95 p-5 sm:p-6 border border-slate-100 shadow-sm space-y-3">
          <h2 className="text-sm font-semibold text-slate-900">
            Invite your partner
          </h2>
          <p className="text-xs text-slate-600">
            Once authentication is connected to Supabase, this card will show a
            personal invite link you can share. For now, imagine a link like:
          </p>
          <code className="block rounded-2xl bg-slate-900 text-white text-[11px] px-3 py-2 overflow-x-auto">
            https://between.us/invite/your-partner-token
          </code>
          <p className="text-xs text-slate-500">
            Anyone with your link can join your private space—just the two of
            you.
          </p>
        </div>
      </div>
    </section>
  );
}

