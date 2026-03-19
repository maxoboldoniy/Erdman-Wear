"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

import { routes } from "@/shared/constants/routes";
import { Button } from "@/shared/ui/button";

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export const Hero = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const rafRef = useRef<number | null>(null);
  const durationRef = useRef(0);
  const targetProgressRef = useRef(0);
  const renderedProgressRef = useRef(0);
  const isVisibleRef = useRef(true);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const video = videoRef.current;

    if (!section || !stage || !video) {
      return;
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      section.style.height = "100vh";
      video.play().catch(() => undefined);

      return () => {
        video.pause();
        section.style.height = "";
      };
    }

    const updateTargetProgress = () => {
      const rect = section.getBoundingClientRect();
      const scrollableDistance = Math.max(section.offsetHeight - window.innerHeight, 1);
      const travelled = clamp(-rect.top, 0, scrollableDistance);
      targetProgressRef.current = travelled / scrollableDistance;
    };

    const onLoadedMetadata = () => {
      durationRef.current = Number.isFinite(video.duration) ? video.duration : 0;
      video.pause();
      video.currentTime = 0;
      updateTargetProgress();
    };

    const animate = () => {
      rafRef.current = window.requestAnimationFrame(animate);

      if (!isVisibleRef.current) {
        return;
      }

      const target = targetProgressRef.current;
      const rendered = renderedProgressRef.current + (target - renderedProgressRef.current) * 0.14;
      renderedProgressRef.current = Math.abs(target - rendered) < 0.0002 ? target : rendered;

      const progress = clamp(renderedProgressRef.current, 0, 1);
      const duration = durationRef.current;

      if (duration > 0) {
        const scrubbedTime = progress * duration;
        if (Math.abs(video.currentTime - scrubbedTime) > 0.016) {
          video.currentTime = scrubbedTime;
        }
      }

      const scale = 1 + progress * 0.08;
      const translateY = progress * -28;
      stage.style.transform = `translate3d(0, ${translateY}px, 0) scale(${scale})`;
      section.style.setProperty("--hero-overlay-opacity", (0.22 + progress * 0.28).toFixed(3));
      section.style.setProperty("--hero-copy-shift", `${28 - progress * 30}px`);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry?.isIntersecting ?? false;
      },
      { rootMargin: "250px 0px 250px 0px" }
    );

    observer.observe(section);
    window.addEventListener("scroll", updateTargetProgress, { passive: true });
    window.addEventListener("resize", updateTargetProgress);
    video.addEventListener("loadedmetadata", onLoadedMetadata);

    if (video.readyState >= 1) {
      onLoadedMetadata();
    }

    updateTargetProgress();
    rafRef.current = window.requestAnimationFrame(animate);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateTargetProgress);
      window.removeEventListener("resize", updateTargetProgress);
      video.removeEventListener("loadedmetadata", onLoadedMetadata);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative mt-6 h-[260vh] md:h-[300vh]">
      <div className="sticky top-0 h-screen overflow-hidden rounded-b-2xl border-b border-border">
        <div
          ref={stageRef}
          className="absolute inset-0 origin-center will-change-transform"
          style={{ transform: "translate3d(0, 0, 0) scale(1)" }}
        >
          <video
            ref={videoRef}
            src="/videos/ui-animation.mp4"
            muted
            playsInline
            preload="auto"
            className="h-full w-full object-cover [backface-visibility:hidden]"
          />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_22%,rgba(255,255,255,0.18),transparent_36%),radial-gradient(circle_at_82%_76%,rgba(38,65,84,0.42),transparent_48%)]" />
        </div>

        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/75"
          style={{ opacity: "var(--hero-overlay-opacity, 0.22)" }}
        />

        <div className="container-x relative z-10 flex h-full items-end pb-10 md:pb-14">
          <div
            className="max-w-3xl space-y-6"
            style={{ transform: "translate3d(0, var(--hero-copy-shift, 28px), 0)" }}
          >
            <p className="editorial-kicker text-foreground/85">SS26 / Cinematic Drop</p>
            <h1 className="font-display text-5xl uppercase leading-[0.84] tracking-tightest sm:text-6xl md:text-8xl">
              Wide Means Freedom.
            </h1>
            <p className="max-w-xl text-sm text-foreground/85 md:text-base">
              Scroll the timeline. Every movement reveals washed denim silhouettes, glossed shadows, and the raw
              editorial attitude of ERDMAN.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button asChild>
                <Link href={routes.catalog}>Shop Drop</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href={routes.lookbook}>View Lookbook</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
