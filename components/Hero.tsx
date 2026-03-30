import { HeroIllustration } from "./HeroIllustration";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-myna-purple pb-0 pt-24 text-white sm:pt-28"
    >
      <div
        className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-violet-500/25 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-0 top-40 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl"
        aria-hidden
      />

      <div className="relative z-[1] mx-auto grid max-w-6xl gap-10 px-4 pb-32 pt-6 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-12 lg:px-8 lg:pb-40 lg:pt-10">
        <div>
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
            <span className="block">TheMyna</span>
            <span className="mt-1 block font-bold text-white/95">
              Creating a Better Future with
            </span>
            <span className="mt-1 block text-white">IT Solutions</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            In today&apos;s digital era, technology drives progress. At TheMyna, we craft
            state-of-the-art solutions tailored for your business. Dive into a world where
            efficiency meets innovation, and let us take your business to the next level.
          </p>
        </div>
        <div className="flex justify-center lg:justify-end">
          <HeroIllustration />
        </div>
      </div>

      <div className="relative z-[2] -mt-px leading-[0]">
        <svg
          className="block w-full text-white"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
        >
          <path
            fill="currentColor"
            d="M0,64L60,69.3C120,75,240,85,360,80C480,75,600,53,720,48C840,43,960,53,1080,58.7C1200,64,1320,64,1380,64L1440,64L1440,120L1380,120C1320,120,1200,120,1080,120C960,120,840,120,720,120C600,120,480,120,360,120C240,120,120,120,60,120L0,120Z"
          />
        </svg>
      </div>
    </section>
  );
}
