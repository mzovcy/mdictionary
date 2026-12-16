"use client";

import { useRef } from "react";
import { gsap, useGSAP, reveal, REDUCED_MOTION_OK } from "../_lib/gsap";

const FEATURES = [
  {
    n: "01",
    title: "Works offline",
    body: "The full dictionary lives on your device. No signal, no problem. Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  {
    n: "02",
    title: "Instant search",
    body: "Results appear as you type, with fuzzy matching for half-remembered spellings. Sed do eiusmod tempor incididunt.",
  },
  {
    n: "03",
    title: "Pronunciation",
    body: "Hear every entry spoken in multiple accents, with IPA notation alongside. Ut enim ad minim veniam, quis nostrud.",
  },
  {
    n: "04",
    title: "Word lists",
    body: "Save words into collections and review them with spaced repetition. Duis aute irure dolor in reprehenderit.",
  },
];

const WORD_ROW = [
  "serendipity",
  "mellifluous",
  "eloquence",
  "solitude",
  "aurora",
  "quintessential",
  "epiphany",
  "luminous",
];

export default function Features() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(REDUCED_MOTION_OK, () => {
        reveal("[data-feat='heading'] > *", "[data-feat='heading']", 0.12);
        reveal("[data-feat='card']", "[data-feat='grid']");
        reveal("[data-feat='words']", "[data-feat='words']");
      });
    },
    { scope: root },
  );

  return (
    <section
      id="features"
      ref={root}
      className="relative flex flex-col gap-20 overflow-hidden bg-forest-2 pb-24 pt-64 sm:pt-72"
    >
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-12">
        <div data-feat="heading" className="max-w-3xl">
          <span className="inline-block rounded-full bg-lavender px-5 py-2 text-sm font-semibold uppercase tracking-[0.15em] text-lavender-ink">
            Features
          </span>
          <h2 className="mt-6 text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl">
            A dictionary that feels like a <span className="text-mint">game</span>, works like an app.
          </h2>
          <p className="mt-6 max-w-xl text-lg font-light text-snow/75">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer
            posuere erat a ante venenatis dapibus posuere velit aliquet.
          </p>
        </div>

        <div data-feat="grid" className="mt-16 grid gap-4 sm:grid-cols-2">
          {FEATURES.map((f) => (
            <article
              key={f.n}
              data-feat="card"
              className="rounded-3xl border border-snow/5 bg-forest p-8 transition-colors hover:border-mint/30 hover:bg-forest-3 sm:p-10"
            >
              <span className="text-lg font-bold text-mint">{f.n}</span>
              <h3 className="mt-6 text-2xl font-bold tracking-tight">{f.title}</h3>
              <p className="mt-3 font-light text-snow/70">{f.body}</p>
            </article>
          ))}
        </div>
      </div>

      {/* Quiet, static band of sample words. */}
      <div
        data-feat="words"
        aria-hidden
        className="flex flex-col gap-2 text-6xl font-extrabold text-snow/[0.06] sm:text-8xl"
      >
        <div className="flex gap-12 whitespace-nowrap">
          {WORD_ROW.map((w) => (
            <span key={`a-${w}`}>{w}</span>
          ))}
        </div>
        <div className="-ml-48 flex gap-12 whitespace-nowrap">
          {[...WORD_ROW].reverse().map((w) => (
            <span key={`b-${w}`}>{w}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
