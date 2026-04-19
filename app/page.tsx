"use client";

import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: input }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result || data.text || JSON.stringify(data));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <header className="border-b border-white/10 px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-pink-500/20 border border-pink-500/30 flex items-center justify-center">
            <svg className="w-5 h-5 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-semibold text-white">AI Prenatal Nutrition Guide</h1>
            <p className="text-xs text-gray-400">Nutrition planning for healthy pregnancy</p>
          </div>
        </div>
        <span className="text-xs px-2.5 py-1 rounded-full bg-pink-500/15 text-pink-400 border border-pink-500/20 font-medium">pink</span>
      </header>

      <main className="flex-1 max-w-3xl mx-auto w-full px-6 py-10 flex flex-col gap-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-3">Nourish Both You and Your Baby</h2>
          <p className="text-gray-400 text-base leading-relaxed max-w-xl mx-auto">
            Share your trimester, dietary preferences, restrictions, current lab values, or health goals. The AI will create personalized prenatal nutrition recommendations based on ACOG and NIH guidelines.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2" htmlFor="input">
              Your Pregnancy Profile & Nutrition Details
            </label>
            <textarea
              id="input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Examples:\n• 14 weeks pregnant, vegetarian, experiencing fatigue\n• Iron: 11.2 g/dL, Vitamin D: 18 ng/mL, B12: normal\n• Allergies: shellfish, dislikes fish, budget: moderate\n• Morning sickness managed, no specific restrictions`}
              className="w-full min-h-[140px] rounded-xl bg-gray-800/60 border border-white/10 text-white placeholder-gray-500 px-4 py-3 text-sm resize-y focus:outline-none focus:border-pink-500/50 focus:ring-1 focus:ring-pink-500/20 transition-colors"
              disabled={loading}
            />
          </div>
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="px-6 py-2.5 rounded-xl bg-pink-500 hover:bg-pink-600 disabled:bg-pink-500/30 disabled:text-gray-500 text-gray-900 font-semibold text-sm transition-colors cursor-pointer"
            >
              {loading ? "Generating Guide..." : "Get Nutrition Guide"}
            </button>
            {input && (
              <button
                type="button"
                onClick={() => { setInput(""); setResult(""); setError(""); }}
                className="px-6 py-2.5 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 text-sm transition-colors cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </form>

        {error && (
          <div className="rounded-xl bg-red-900/20 border border-red-800/40 px-4 py-3 text-sm text-red-400">
            <strong>Error:</strong> {error}
          </div>
        )}

        {result && (
          <div className="rounded-xl bg-gray-800/50 border border-white/10 overflow-hidden">
            <div className="px-4 py-3 border-b border-white/10 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-pink-400"></div>
              <span className="text-sm font-medium text-gray-200">Nutrition Guide</span>
            </div>
            <div className="px-5 py-4 text-sm text-gray-300 whitespace-pre-wrap leading-relaxed max-h-96 overflow-y-auto">
              {result}
            </div>
          </div>
        )}

        <div className="rounded-xl bg-pink-900/10 border border-pink-700/20 px-4 py-3 text-xs text-pink-200/70 leading-relaxed">
          <strong>⚠️ Medical Disclaimer:</strong> This guide provides general nutrition information and does not replace medical prenatal care. Always consult your OB-GYN or a registered dietitian for personalized dietary advice during pregnancy.
        </div>
      </main>
    </div>
  );
}
