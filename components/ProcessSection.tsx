"use client";

import { useState } from "react";

const slides = [
  {
    title: "Deployment & Support",
    body: "We ensure smooth deployment and offer continuous support, ensuring your systems run seamlessly.",
  },
  {
    title: "Consultation",
    body: "We start by understanding your business goals and technological needs.",
  },
  {
    title: "Design & Build",
    body: "We architect, build, and iterate with clear milestones and transparent communication.",
  },
  {
    title: "Quality & Launch",
    body: "Rigorous testing and a measured go-live process protect your users and your brand.",
  },
] as const;

function LaptopCodeIcon() {
  return (
    <svg
      className="h-10 w-10 shrink-0 text-myna-purple"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden
    >
      <rect x="3" y="5" width="18" height="12" rx="2" />
      <path d="M2 19h20" strokeLinecap="round" />
      <path d="M8 10l-2 2 2 2M12 10h4M16 14l2 2-2 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ProcessSection() {
  const [index, setIndex] = useState(0);
  const len = slides.length;
  const a = slides[index % len];
  const b = slides[(index + 1) % len];

  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-14">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-myna-gold sm:w-14" />
            <span className="text-sm font-bold uppercase tracking-wider text-myna-gold">
              Process
            </span>
            <span className="h-px w-10 bg-myna-gold sm:w-14" />
          </div>
          <h2 className="text-3xl font-bold text-neutral-900 sm:text-4xl">How we work!</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {[a, b].map((card, i) => (
            <article
              key={`${index}-${i}-${card.title}`}
              className="rounded-2xl bg-neutral-50 p-6 shadow-sm ring-1 ring-neutral-100 sm:p-8"
            >
              <div className="flex items-start gap-4">
                <LaptopCodeIcon />
                <h3 className="text-lg font-bold text-neutral-900">{card.title}</h3>
              </div>
              <p className="mt-4 text-neutral-600 leading-relaxed">{card.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex justify-center gap-3">
          <button
            type="button"
            aria-label="Previous"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-violet-100 text-myna-purple transition hover:bg-violet-200"
            onClick={() => setIndex((i) => (i - 1 + len) % len)}
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-violet-100 text-myna-purple transition hover:bg-violet-200"
            onClick={() => setIndex((i) => (i + 1) % len)}
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
