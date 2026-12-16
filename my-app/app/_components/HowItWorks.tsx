"use client";

import { useRef } from "react";
import { gsap, useGSAP, reveal, REDUCED_MOTION_OK } from "../_lib/gsap";
import { SAMPLE_WORDS } from "../_lib/site";

const STEPS = [
  { title: "Download", body: "Grab the app from the App Store or Google Play. It takes under a minute. Lorem ipsum dolor sit amet." },
  { title: "Pick languages", body: "Choose the dictionaries you need; they sync once and stay offline. Consectetur adipiscing elit." },
  { title: "Look anything up", body: "Type, paste, or point your camera at text. Sed do eiusmod tempor incididunt ut labore." },
];

export default function HowItWorks() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(REDUCED_MOTION_OK, () => {
        reveal("[data-how='heading'] > *", "[data-how='heading']", 0.12);
        reveal("[data-how='step']", "[data-how='steps']", 0.15);
        reveal("[data-how='word-label']", "[data-how='word-label']");
        reveal("[data-how='word']", "[data-how='words']", 0.08);

        // The step line fills in as the steps scroll past.
        gsap.from("[data-how='progress']", {
          scaleY: 0,
          transformOrigin: "top center",
          ease: "none",
          scrollTrigger: { trigger: "[data-how='steps']", start: "top 75%", end: "bottom 60%", scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative flex flex-col bg-forest py-24">
      <div className="mx-auto grid w-full max-w-6xl gap-20 px-6 sm:px-12 lg:grid-cols-2">
        <div>
          <div data-how="heading">
            <span className="inline-block rounded-full bg-lavender px-5 py-2 text-sm font-semibold uppercase tracking-[0.15em] text-lavender-ink">
              How it works
            </span>
            <h2 className="mt-6 text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">
              Three steps to a richer <span className="text-mint">vocabulary.</span>
            </h2>
          </div>

          <ol data-how="steps" className="relative mt-14 space-y-12 pl-12">
            <span aria-hidden className="absolute left-[15px] top-2 h-[calc(100%-1rem)] w-0.5 bg-snow/10" />
            <span
              aria-hidden
              data-how="progress"
              className="absolute left-[15px] top-2 h-[calc(100%-1rem)] w-0.5 bg-mint"
            />
            {STEPS.map((s, i) => (
              <li key={s.title} data-how="step" className="relative">
                <span className="absolute -left-12 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-mint text-sm font-bold text-forest-deep">
                  {i + 1}
                </span>
                <h3 className="text-2xl font-bold tracking-tight">{s.title}</h3>
                <p className="mt-2 max-w-md font-light text-snow/70">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <p data-how="word-label" className="text-sm font-semibold uppercase tracking-[0.3em] text-snow/50">
            Words of the week
          </p>
          <ul data-how="words" className="mt-6 grid gap-4 sm:grid-cols-2">
            {SAMPLE_WORDS.map((w) => (
              <li
                key={w.word}
                data-how="word"
                className="rounded-2xl bg-card p-6 text-card-ink shadow-lg shadow-black/20 transition-[translate] hover:-translate-y-1"
              >
                <p className="text-2xl font-bold tracking-tight">{w.word}</p>
                <p className="mt-1 text-sm text-violet">
                  {w.phonetic} · {w.kind}
                </p>
                <p className="mt-3 text-card-ink/70">{w.meaning}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
