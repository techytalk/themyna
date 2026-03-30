"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import heroImage from "@/images/hero-illustration.png";

function useInViewOnce<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setVisible(true);
    }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, visible };
}

function AboutIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <Image
        src={heroImage}
        alt="Project milestones, staffing insights, and technology dashboards on a connected circuit-style background"
        className="h-auto w-full select-none rounded-2xl"
        sizes="(max-width: 1024px) 100vw, 576px"
      />
    </div>
  );
}

export function AboutSection() {
  const { ref, visible } = useInViewOnce<HTMLElement>();
  const sat = visible ? 100 : 0;
  const worker = visible ? 90 : 0;

  return (
    <section
      id="about"
      ref={ref}
      className="scroll-mt-20 bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="text-sm font-bold uppercase tracking-wider text-myna-gold">
              About us
            </span>
            <span className="h-px flex-1 max-w-[48px] bg-myna-gold" />
            <span className="h-px flex-1 max-w-[48px] bg-neutral-200" />
          </div>
          <h2 className="text-3xl font-bold text-neutral-900 sm:text-4xl">
            Trusted by 20+ Happy Customers
          </h2>
          <p className="mt-5 text-neutral-600 leading-relaxed">
            We combine deep technical expertise with a client-first mindset. From discovery to
            delivery, TheMyna helps organizations modernize platforms, ship reliable software,
            and scale with confidence.
          </p>

          <div className="mt-8 space-y-6">
            <div>
              <div className="mb-2 flex justify-between text-sm text-neutral-600">
                <span>Client Satisfaction</span>
                <span>100%</span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-neutral-200">
                <div
                  className="h-full rounded-full bg-myna-purple-bright transition-[width] duration-1000 ease-out"
                  style={{ width: `${sat}%` }}
                />
              </div>
            </div>
            <div>
              <div className="mb-2 flex justify-between text-sm text-neutral-600">
                <span>World Class Worker</span>
                <span>90%</span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-neutral-200">
                <div
                  className="h-full rounded-full bg-myna-gold transition-[width] duration-1000 ease-out"
                  style={{ width: `${worker}%` }}
                />
              </div>
            </div>
          </div>

          <a
            href="#contact"
            className="mt-10 inline-flex items-center justify-center rounded-full bg-myna-purple-bright px-8 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-violet-700 hover:shadow-lg"
          >
            Talk To a Consultant
          </a>
        </div>

        <AboutIllustration />
      </div>
    </section>
  );
}
