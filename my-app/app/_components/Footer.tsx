"use client";

import { useRef } from "react";
import { gsap, useGSAP, reveal, REDUCED_MOTION_OK } from "../_lib/gsap";
import { LINKS, PRODUCT_NAME } from "../_lib/site";
import StoreBadges from "./StoreBadges";

const NOTE_COLUMNS = [
  {
    title: "Product",
    items: ["Release notes", "Roadmap", "System requirements", "Changelog"],
  },
  {
    title: "Resources",
    items: ["Help center", "Keyboard shortcuts", "Dictionary sources", "API (beta)"],
  },
  {
    title: "Legal",
    items: ["Privacy policy", "Terms of use", "Licenses", "Cookie settings"],
  },
];

export default function Footer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(REDUCED_MOTION_OK, () => {
        reveal("[data-foot='intro'] > *", "[data-foot='intro']", 0.12);
        reveal("[data-foot='col']", "[data-foot='cols']", 0.08);
        gsap.from("[data-foot='rule']", {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-foot='rule']", start: "top 95%" },
        });
      });
    },
    { scope: root },
  );

  return (
    <footer
      ref={root}
      className="relative flex min-h-[50svh] flex-col justify-between bg-forest-deep px-6 pb-10 pt-24 sm:px-12"
    >
      <div
        data-foot="intro"
        className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[1fr_auto] lg:items-end"
      >
        <div>
          <span className="inline-block rounded-full bg-lavender px-5 py-2 text-sm font-semibold uppercase tracking-[0.15em] text-lavender-ink">
            Get the app
          </span>
          <h2 className="mt-6 text-6xl font-extrabold leading-[0.95] tracking-tight sm:text-8xl">
            Ready when <br />
            you <span className="text-mint">are.</span>
          </h2>
          <p className="mt-8 max-w-md text-lg font-light text-snow/70">
            Get {PRODUCT_NAME} on your phone from your favourite store, or
            download it for desktop. Lorem ipsum dolor sit amet.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <StoreBadges />
          <a
            href={LINKS.download}
            download
            className="w-fit text-sm text-snow/60 underline decoration-snow/30 underline-offset-4 transition-colors hover:text-mint"
          >
            or download for desktop
          </a>
        </div>
      </div>

      <div className="mx-auto mt-24 w-full max-w-6xl">
        <div data-foot="cols" className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div data-foot="col">
            <p className="text-xl font-bold">{PRODUCT_NAME}</p>
            <p className="mt-3 max-w-xs text-sm text-snow/55">
              Notes: definitions shown on this page are sample content. Store
              links open in a new tab and redirect to the Apple App Store and
              Google Play respectively.
            </p>
            <ul className="mt-4 space-y-1 text-sm">
              <li>
                <a href={LINKS.appStore} target="_blank" rel="noopener noreferrer" className="text-snow/75 transition-colors hover:text-mint">
                  App Store ↗
                </a>
              </li>
              <li>
                <a href={LINKS.googlePlay} target="_blank" rel="noopener noreferrer" className="text-snow/75 transition-colors hover:text-mint">
                  Google Play ↗
                </a>
              </li>
            </ul>
          </div>

          {NOTE_COLUMNS.map((col) => (
            <nav key={col.title} data-foot="col" aria-label={col.title}>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-lavender">{col.title}</p>
              <ul className="mt-4 space-y-2">
                {col.items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-snow/75 transition-colors hover:text-mint">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div data-foot="rule" className="mt-16 h-px bg-snow/15" />

        <div className="mt-6 flex flex-col gap-3 text-xs text-snow/45 sm:flex-row sm:justify-between">
          <p>© 2026 {PRODUCT_NAME}. All rights reserved.</p>
          <p>
            Apple and App Store are trademarks of Apple Inc. Google Play is a
            trademark of Google LLC.
          </p>
        </div>
      </div>
    </footer>
  );
}
