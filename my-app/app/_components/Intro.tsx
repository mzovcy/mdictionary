"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, REDUCED_MOTION_OK } from "../_lib/gsap";
import { PRODUCT_NAME } from "../_lib/site";
import Image, { type StaticImageData } from "next/image";
import Logo from "./Logo";
import shotStart from "../_assets/screens/1-start.webp";
import shotPlay from "../_assets/screens/2-play.webp";
import shotSwipe from "../_assets/screens/3-swipe.webp";
import shotStreak from "../_assets/screens/4-streak.webp";
import shotAdd from "../_assets/screens/5-add-words.webp";

const SHOTS: { src: StaticImageData; alt: string }[] = [
  { src: shotStart, alt: "Step 1 · Start for free — choose a free or premium account" },
  { src: shotPlay, alt: "Step 2 · Play and learn — match each word to its definition" },
  { src: shotSwipe, alt: "Step 3 · Swipe your cards — swipe right if you knew it" },
  { src: shotStreak, alt: "Step 4 · Learn every day — keep your daily learning streak" },
  { src: shotAdd, alt: "Step 5 · Add your words — write a word, save it, learn it" },
];

export default function Intro() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Floating brand mark hides while scrolling down, returns on scroll up / at top.
      const markOut = gsap.to("[data-intro='mark-wrap']", {
        yPercent: -180,
        autoAlpha: 0,
        duration: 0.35,
        ease: "power2.out",
        paused: true,
      });
      ScrollTrigger.create({
        start: 120,
        end: "max",
        onUpdate: (self) => {
          if (self.direction === 1) markOut.play();
          else markOut.reverse();
        },
        onLeaveBack: () => markOut.reverse(),
      });

      const mm = gsap.matchMedia();

      mm.add(REDUCED_MOTION_OK, () => {
        // Stage is hidden by CSS until this point, so the start state never flashes.
        gsap.set("[data-intro='stage']", { autoAlpha: 1 });

        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from("[data-intro='mark']", { autoAlpha: 0, y: -16, duration: 0.6 })
          .from("[data-intro='pill']", { autoAlpha: 0, y: 20, duration: 0.6 }, "-=0.3")
          .from("[data-intro='line'] > span", { yPercent: 110, duration: 0.9, stagger: 0.12 }, "-=0.3")
          .from("[data-intro='entry']", { autoAlpha: 0, y: 20, duration: 0.7 }, "-=0.5")
          .from("[data-intro='cta'] > *", { autoAlpha: 0, y: 20, duration: 0.6, stagger: 0.1 }, "-=0.4")
          .from("[data-intro='shot']", { autoAlpha: 0, y: 60, duration: 0.8, stagger: 0.08 }, "-=0.4");
      });
    },
    { scope: root },
  );

  return (
    <section
      id="top"
      ref={root}
      className="relative z-10 flex min-h-[50svh] flex-col px-6 sm:px-12"
    >
      {/* Decorative circle, as on the store screenshots (clipped to the intro). */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="absolute -bottom-[40vmax] -right-[25vmax] h-[90vmax] w-[90vmax] rounded-full bg-[#134535]" />
      </div>

      {/* Floating brand mark — intentionally not a classic header bar. */}
      <div data-intro="mark-wrap" className="fixed left-6 top-6 z-50 sm:left-12">
        <a
          href="#top"
          data-intro="mark"
          className="flex items-center gap-2.5 rounded-full border border-snow/10 bg-forest/80 py-1.5 pl-1.5 pr-4 text-sm font-semibold tracking-tight backdrop-blur"
        >
          <Logo />
          {PRODUCT_NAME}
        </a>
      </div>

      <div
        data-intro="stage"
        className="relative mx-auto flex w-full max-w-6xl flex-col gap-12 pt-28"
      >

        <h1 className="text-6xl font-extrabold leading-[0.95] tracking-tight sm:text-8xl lg:text-9xl">
          <span data-intro="line" className="block overflow-hidden pb-2">
            <span className="block">Every word,</span>
          </span>
          <span data-intro="line" className="block overflow-hidden pb-2">
            <span className="block">
              in your <span className="text-mint">pocket.</span>
            </span>
          </span>
        </h1>

        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div data-intro="entry" className="max-w-xl border-l-2 border-mint pl-6">
            <p className="text-3xl font-bold">
              lex·i·con{" "}
              <span className="text-base font-normal text-snow/55">/ˈlɛksɪk(ə)n/ · noun</span>
            </p>
            <p className="mt-3 text-lg font-light text-snow/80">
              The vocabulary of a person, language, or branch of knowledge.
              {` ${PRODUCT_NAME}`} gives you yours — save your words, play with
              them and keep them for good. Lorem ipsum dolor sit amet,
              consectetur adipiscing elit.
            </p>
          </div>

          
        </div>

        {/* App screenshots — the lower half overlays the next section. */}
        <ul
          aria-label="App screenshots"
          className="-mx-6 -mb-40 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none] sm:-mx-12 sm:-mb-48 sm:px-12 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {SHOTS.map((shot, i) => (
            <li key={shot.alt} data-intro="shot" className="w-[62vw] shrink-0 snap-center sm:w-64 lg:w-auto">
              <Image
                src={shot.src}
                alt={shot.alt}
                priority={i < 2}
                sizes="(min-width: 1024px) 220px, 62vw"
                className="h-auto w-full rounded-3xl shadow-2xl shadow-black/40 ring-1 ring-snow/10"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
