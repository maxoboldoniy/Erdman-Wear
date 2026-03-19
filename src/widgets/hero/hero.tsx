"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

import { routes } from "@/shared/constants/routes";
import { Button } from "@/shared/ui/button";

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

type DeviceProfile = {
  isTouch: boolean;
  isLowPower: boolean;
};

export const Hero = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const rafRef = useRef<number | null>(null);
  const durationRef = useRef(0);
  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const previousTargetProgressRef = useRef(0);
  const isVisibleRef = useRef(true);
  const isReadyRef = useRef(false);
  const isPrimedRef = useRef(false);
  const isPlayBlockedRef = useRef(false);
  const supportsNativeReverseRef = useRef(false);
  const reverseSeekBusyRef = useRef(false);
  const reverseSeekPendingRef = useRef<number | null>(null);
  const lastFrameTimeRef = useRef(0);
  const lastCorrectionSeekRef = useRef(0);
  const lastReverseCommitRef = useRef(0);
  const scrollMetricsRef = useRef({ startY: 0, distance: 1 });
  const profileRef = useRef<DeviceProfile>({ isTouch: false, isLowPower: false });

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

    const navigatorWithMemory = navigator as Navigator & { deviceMemory?: number };
    const memory = navigatorWithMemory.deviceMemory ?? 8;
    const cores = navigator.hardwareConcurrency ?? 8;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;

    profileRef.current = {
      isTouch,
      isLowPower: memory <= 4 || cores <= 4
    };

    const recalculateScrollMetrics = () => {
      const rect = section.getBoundingClientRect();
      scrollMetricsRef.current.startY = window.scrollY + rect.top;
      scrollMetricsRef.current.distance = Math.max(section.offsetHeight - window.innerHeight, 1);
    };

    const updateTargetProgress = () => {
      const { startY, distance } = scrollMetricsRef.current;
      const travelled = clamp(window.scrollY - startY, 0, distance);
      targetProgressRef.current = travelled / distance;
    };

    const handleResize = () => {
      recalculateScrollMetrics();
      updateTargetProgress();
    };

    const stopPlayback = () => {
      if (!video.paused) {
        video.pause();
      }
      if (video.playbackRate !== 1) {
        video.playbackRate = 1;
      }
    };

    const ensurePlaying = () => {
      if (isPlayBlockedRef.current || !video.paused) {
        return;
      }

      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise.catch(() => {
          isPlayBlockedRef.current = true;
          stopPlayback();
        });
      }
    };

    const detectNativeReverse = () => {
      try {
        video.playbackRate = -1;
        supportsNativeReverseRef.current = video.playbackRate < 0;
      } catch {
        supportsNativeReverseRef.current = false;
      } finally {
        video.playbackRate = 1;
      }
    };

    const commitReverseSeek = (targetTime: number, now: number, isLowPower: boolean) => {
      reverseSeekPendingRef.current = targetTime;

      if (reverseSeekBusyRef.current) {
        return;
      }

      const minInterval = isLowPower ? 30 : 14;
      if (now - lastReverseCommitRef.current < minInterval) {
        return;
      }

      const duration = durationRef.current;
      const currentTime = video.currentTime;
      const maxStep = isLowPower ? 0.06 : 0.045;
      const desiredTime = clamp(Math.max(targetTime, currentTime - maxStep), 0, duration);
      const delta = Math.abs(currentTime - desiredTime);
      const minDelta = isLowPower ? 1 / 45 : 1 / 75;

      if (delta < minDelta) {
        return;
      }

      reverseSeekBusyRef.current = true;
      lastReverseCommitRef.current = now;

      try {
        if (typeof video.fastSeek === "function" && delta > 0.08) {
          video.fastSeek(desiredTime);
        } else {
          video.currentTime = desiredTime;
        }
      } catch {
        reverseSeekBusyRef.current = false;
      }
    };

    const primeVideoDecoder = () => {
      if (isPrimedRef.current || video.readyState < 2) {
        return;
      }

      isPrimedRef.current = true;
      const warmup = video.play();
      if (warmup && typeof warmup.then === "function") {
        warmup
          .then(() => {
            video.pause();
            video.currentTime = 0;
            video.playbackRate = 1;
            isPlayBlockedRef.current = false;
          })
          .catch(() => {
            isPrimedRef.current = false;
          });
      }
    };

    const onUserGesture = () => {
      isPlayBlockedRef.current = false;
    };

    const onSeeked = () => {
      reverseSeekBusyRef.current = false;

      const pending = reverseSeekPendingRef.current;
      if (pending === null) {
        return;
      }

      const isLowPower = profileRef.current.isLowPower;
      const minDelta = isLowPower ? 1 / 45 : 1 / 75;
      if (pending < video.currentTime - minDelta) {
        commitReverseSeek(pending, performance.now(), isLowPower);
      }
    };

    const onLoadedMetadata = () => {
      durationRef.current = Number.isFinite(video.duration) ? video.duration : 0;
      video.pause();
      video.currentTime = 0;
      video.playbackRate = 1;
      detectNativeReverse();
      isReadyRef.current = true;
      recalculateScrollMetrics();
      updateTargetProgress();
      primeVideoDecoder();
    };

    const animate = (now: number) => {
      rafRef.current = window.requestAnimationFrame(animate);

      if (!isVisibleRef.current || !isReadyRef.current) {
        return;
      }

      const { isLowPower, isTouch: touchProfile } = profileRef.current;
      const deltaSeconds = lastFrameTimeRef.current
        ? Math.min((now - lastFrameTimeRef.current) / 1000, 0.08)
        : 1 / 60;
      lastFrameTimeRef.current = now;

      const targetProgress = targetProgressRef.current;
      const progressDamping = 1 - Math.exp(-deltaSeconds * (isLowPower ? 9 : 13));
      smoothProgressRef.current += (targetProgress - smoothProgressRef.current) * progressDamping;

      const smoothProgress = clamp(smoothProgressRef.current, 0, 1);
      const duration = durationRef.current;
      const targetVelocity = (targetProgress - previousTargetProgressRef.current) / Math.max(deltaSeconds, 1 / 120);
      previousTargetProgressRef.current = targetProgress;

      if (duration > 0) {
        const targetTime = smoothProgress * duration;
        const currentTime = video.currentTime;
        const error = targetTime - currentTime;

        const settleZone = isLowPower ? 0.035 : 0.02;
        const correctionThreshold = isLowPower ? 0.07 : 0.045;

        if (error >= settleZone) {
          reverseSeekPendingRef.current = null;
          ensurePlaying();

          const baseRate = isLowPower ? 0.6 : 0.52;
          const velocityBoost = clamp(targetVelocity * 0.11, -0.18, 0.45);
          const followRate = clamp(baseRate + error * 2.7 + velocityBoost, 0.45, isLowPower ? 1.8 : 3.2);

          if (Math.abs(video.playbackRate - followRate) > 0.03) {
            video.playbackRate = followRate;
          }
        } else if (error <= -settleZone) {
          if (supportsNativeReverseRef.current) {
            ensurePlaying();

            const baseReverse = isLowPower ? 0.55 : 0.48;
            const reverseVelocityBoost = clamp(-targetVelocity * 0.1, -0.2, 0.4);
            const reverseRate = clamp(baseReverse + Math.abs(error) * 2.6 + reverseVelocityBoost, 0.4, isLowPower ? 1.6 : 2.8);
            const desiredPlaybackRate = -reverseRate;

            if (Math.abs(video.playbackRate - desiredPlaybackRate) > 0.03) {
              video.playbackRate = desiredPlaybackRate;
            }
          } else {
            stopPlayback();
            commitReverseSeek(targetTime, now, isLowPower);
          }
        } else {
          reverseSeekPendingRef.current = null;
          stopPlayback();

          if (Math.abs(error) > correctionThreshold && now - lastCorrectionSeekRef.current > (isLowPower ? 40 : 24)) {
            video.currentTime = targetTime;
            lastCorrectionSeekRef.current = now;
          }
        }
      }

      const scale = 1 + smoothProgress * (touchProfile ? 0.042 : 0.086);
      const translateY = smoothProgress * (touchProfile ? -12 : -30);
      stage.style.transform = `translate3d(0, ${translateY}px, 0) scale(${scale})`;
      section.style.setProperty("--hero-overlay-opacity", (0.19 + smoothProgress * 0.31).toFixed(3));
      section.style.setProperty("--hero-copy-shift", `${24 - smoothProgress * (touchProfile ? 14 : 27)}px`);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry?.isIntersecting ?? false;
      },
      { rootMargin: "280px 0px 280px 0px" }
    );

    observer.observe(section);
    recalculateScrollMetrics();
    updateTargetProgress();

    window.addEventListener("scroll", updateTargetProgress, { passive: true });
    window.addEventListener("resize", handleResize);
    window.addEventListener("pointerdown", onUserGesture, { passive: true });
    window.addEventListener("touchstart", onUserGesture, { passive: true });
    video.addEventListener("loadedmetadata", onLoadedMetadata);
    video.addEventListener("canplay", primeVideoDecoder);
    video.addEventListener("seeked", onSeeked);

    if (video.readyState >= 1) {
      onLoadedMetadata();
    }

    rafRef.current = window.requestAnimationFrame(animate);

    return () => {
      observer.disconnect();
      stopPlayback();
      window.removeEventListener("scroll", updateTargetProgress);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointerdown", onUserGesture);
      window.removeEventListener("touchstart", onUserGesture);
      video.removeEventListener("loadedmetadata", onLoadedMetadata);
      video.removeEventListener("canplay", primeVideoDecoder);
      video.removeEventListener("seeked", onSeeked);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative mt-6 h-[310vh] md:h-[350vh]">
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
            disablePictureInPicture
            className="h-full w-full object-cover [backface-visibility:hidden]"
          />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_22%,rgba(255,255,255,0.18),transparent_36%),radial-gradient(circle_at_82%_76%,rgba(38,65,84,0.42),transparent_48%)]" />
        </div>

        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/75 will-change-[opacity]"
          style={{ opacity: "var(--hero-overlay-opacity, 0.22)" }}
        />

        <div className="container-x relative z-10 flex h-full items-end pb-10 md:pb-14">
          <div
            className="max-w-3xl space-y-6 will-change-transform"
            style={{ transform: "translate3d(0, var(--hero-copy-shift, 24px), 0)" }}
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

