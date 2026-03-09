"use client";

import { FormEvent, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabaseClient";

type Mode = "sign-in" | "sign-up";

export default function AuthPage() {
  const [email, setEmail] = useState("");
  const [mode, setMode] = useState<Mode>("sign-in");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setError(null);
    setLoading(true);

    try {
      const supabase = createSupabaseBrowserClient();

      if (mode === "sign-in") {
        const { error: signInError } = await supabase.auth.signInWithOtp({
          email,
          options: {
            emailRedirectTo:
              typeof window !== "undefined"
                ? `${window.location.origin}/dashboard`
                : undefined,
          },
        });

        if (signInError) {
          setError(signInError.message);
        } else {
          setMessage("Check your email for a login link.");
        }
      } else {
        const { error: signUpError } = await supabase.auth.signInWithOtp({
          email,
          options: {
            emailRedirectTo:
              typeof window !== "undefined"
                ? `${window.location.origin}/dashboard`
                : undefined,
          },
        });

        if (signUpError) {
          setError(signUpError.message);
        } else {
          setMessage("We’ve sent you a magic link to get started.");
        }
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="w-full max-w-md rounded-3xl bg-white/90 p-6 sm:p-8 shadow-xl shadow-rose-100 border border-rose-50">
        <h1 className="text-xl sm:text-2xl font-semibold text-slate-900 mb-1">
          Join Between Us
        </h1>
        <p className="text-sm text-slate-600 mb-6">
          We&apos;ll send you a magic link to sign in. No passwords, just a
          calmer way to log in.
        </p>

        <div className="flex gap-2 text-xs mb-4">
          <button
            type="button"
            onClick={() => setMode("sign-in")}
            className={`flex-1 rounded-full px-3 py-1.5 border text-xs ${
              mode === "sign-in"
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-white text-slate-700 border-slate-200"
            }`}
          >
            I already have an account
          </button>
          <button
            type="button"
            onClick={() => setMode("sign-up")}
            className={`flex-1 rounded-full px-3 py-1.5 border text-xs ${
              mode === "sign-up"
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-white text-slate-700 border-slate-200"
            }`}
          >
            I&apos;m new here
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="text-xs font-medium text-slate-700"
            >
              Email address
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none ring-0 focus:border-rose-300 focus:ring-2 focus:ring-rose-100"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-slate-900 text-white py-2.5 text-sm font-medium shadow-md hover:bg-slate-800 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading
              ? "Sending link..."
              : mode === "sign-in"
              ? "Send me a login link"
              : "Send me a magic link"}
          </button>
        </form>

        {message && (
          <p className="mt-4 text-xs text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-2xl px-3 py-2">
            {message}
          </p>
        )}
        {error && (
          <p className="mt-4 text-xs text-rose-600 bg-rose-50 border border-rose-100 rounded-2xl px-3 py-2">
            {error}
          </p>
        )}

        <p className="mt-4 text-[11px] text-slate-500 leading-relaxed">
          By continuing, you&apos;re creating a private space just for you and
          your partner. We&apos;ll never share your answers with anyone else.
        </p>
      </div>
    </div>
  );
}

