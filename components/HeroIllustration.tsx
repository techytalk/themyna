import Image from "next/image";
import heroImage from "@/images/hero-illustration.png";

/**
 * Hero art: bundled PNG (transparent) — lives in /images so it ships with every build/deploy.
 */
export function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-2xl">
      <Image
        src={heroImage}
        alt="Project milestones, staffing insights, and technology dashboards on a connected circuit-style background"
        className="h-auto w-full select-none"
        priority
        sizes="(max-width: 1024px) 100vw, 672px"
      />
    </div>
  );
}
