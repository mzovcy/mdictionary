"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export const REDUCED_MOTION_OK = "(prefers-reduced-motion: no-preference)";

/** The one scroll animation used across the page: a plain staggered fade-up. */
export function reveal(targets: gsap.TweenTarget, trigger: gsap.DOMTarget, stagger = 0.1) {
  return gsap.from(targets, {
    autoAlpha: 0,
    y: 40,
    duration: 0.8,
    stagger,
    ease: "power3.out",
    scrollTrigger: { trigger, start: "top 85%" },
  });
}

export { gsap, ScrollTrigger, useGSAP };
