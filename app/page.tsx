"use client";

import { useState } from "react";
import questionsData from "./questions.json";

type Question = {
  id: number;
  question: string;
  tip: string;
  category: string;
};

const questions = questionsData as Question[];

const categoryLabels: Record<string, string> = {
  "transition-story": "Transition Story",
  strengths: "Strengths",
  leadership: "Leadership",
  failure: "Failure & Growth",
  motivation: "Motivation",
  "culture-fit": "Culture Fit",
};

export default function Home() {
  const [current, setCurrent] = useState<Question | null>(null);
  const [animKey, setAnimKey] = useState(0);
  const [flies, setFlies] = useState<number[]>([]);

  const pickRandom = () => {
    let next: Question;
    if (questions.length === 1) {
      next = questions[0];
    } else {
      do {
        next = questions[Math.floor(Math.random() * questions.length)];
      } while (current && next.id === current.id);
    }
    setCurrent(next);
    setAnimKey((k) => k + 1);
    const id = Date.now() + Math.random();
    setFlies((arr) => [...arr, id]);
    setTimeout(() => {
      setFlies((arr) => arr.filter((x) => x !== id));
    }, 1200);
  };

  return (
    <main className="min-h-screen bg-[#B0E0E6] text-[#0a0a0a] flex flex-col items-center justify-start px-6 py-16 sm:py-24">
      <div className="w-full max-w-2xl flex flex-col items-center text-center">
        <div className="inline-block px-3 py-1 mb-8 text-[11px] font-bold tracking-[0.25em] uppercase bg-[#FF3366] text-white">
          Interview Prep
        </div>

        <h1 className="text-5xl sm:text-7xl font-black tracking-tight leading-[0.95] mb-6">
          Hi <span className="text-[#FF3366]">Saloni</span>
          <br />
          <span className="text-[#0a0a0a]">— let&apos;s practice.</span>
        </h1>

        <p className="text-lg sm:text-xl text-[#0a0a0a]/70 mb-12 max-w-md leading-relaxed">
          15 questions, just for Tech Designers. Click the button when you&apos;re ready.
        </p>

        <button
          onClick={pickRandom}
          className="px-10 py-5 bg-[#FF3366] hover:bg-[#ff1f56] active:scale-[0.98] text-white font-black text-lg sm:text-xl tracking-wide uppercase transition-all duration-150 shadow-[6px_6px_0_0_#0a0a0a] hover:shadow-[4px_4px_0_0_#0a0a0a] hover:translate-x-[2px] hover:translate-y-[2px] rounded-2xl"
        >
          {current ? "Give me another" : "Give me a question"}
        </button>

        {current && (
          <div
            key={animKey}
            className="mt-14 w-full bg-white text-[#0a0a0a] p-8 sm:p-10 rounded-2xl text-left animate-reveal shadow-[6px_6px_0_0_#0a0a0a]"
          >
            <span className="inline-block px-3 py-1 mb-5 text-[10px] font-bold tracking-[0.2em] uppercase bg-[#0a0a0a] text-[#FF3366] rounded-full">
              {categoryLabels[current.category] ?? current.category}
            </span>
            <p className="text-2xl sm:text-3xl font-bold leading-tight mb-6">
              {current.question}
            </p>
            <div className="border-t-2 border-[#0a0a0a]/10 pt-5">
              <p className="text-xs font-black tracking-[0.2em] uppercase text-[#FF3366] mb-2">
                Tip
              </p>
              <p className="text-base sm:text-lg leading-relaxed text-[#0a0a0a]/80">
                {current.tip}
              </p>
            </div>
          </div>
        )}
      </div>

      {flies.map((id) => (
        <div
          key={id}
          aria-hidden="true"
          className="pointer-events-none fixed bottom-0 left-0 text-7xl sm:text-8xl animate-fly z-40 select-none"
        >
          🦋
        </div>
      ))}

      <a
        href="https://buildbeautifully.lovable.app/"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-2 right-3 z-50 text-[11px] opacity-70 hover:opacity-100 px-2 py-1 bg-white/40 backdrop-blur-sm rounded-md no-underline text-[#0a0a0a] transition-opacity"
      >
        Learn how to build sites and apps like this with{" "}
        <span className="underline">Build Beautifully</span>
      </a>
    </main>
  );
}
