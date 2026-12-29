
"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { asset } from "../lib/asset";

type AnimationMode = "idle" | "fast-flip" | "avatar-hold" | "slow-flip";

export default function ProfileMorph(): React.JSX.Element {
  const [showAvatar, setShowAvatar] = useState(false);
  const [animationMode, setAnimationMode] =
    useState<AnimationMode>("idle");
  const [isHovering, setIsHovering] = useState(false);

  const hoveringRef = useRef(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const modeRef = useRef<AnimationMode>("idle");

  const clearAnimation = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const changeMode = useCallback((mode: AnimationMode) => {
    modeRef.current = mode;
    setAnimationMode(mode);
  }, []);

  // Automatic animation cycle
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    let cancelled = false;

    const schedule = (callback: () => void, delay: number) => {
      timeoutRef.current = setTimeout(() => {
        if (!cancelled && !hoveringRef.current) {
          callback();
        }
      }, delay);
    };

    const runCycle = () => {
      if (cancelled || hoveringRef.current) return;

      // Wait in default professional photo state
      changeMode("idle");
      setShowAvatar(false);

      schedule(() => {
        // Fast flip to avatar
        changeMode("fast-flip");
        setShowAvatar(true);

        schedule(() => {
          // Keep avatar visible
          changeMode("avatar-hold");

          schedule(() => {
            // Slow flip back to professional photo
            changeMode("slow-flip");
            setShowAvatar(false);

            schedule(() => {
              runCycle();
            }, 900);
          }, 1500);
        }, 450);
      }, 8000);
    };

    runCycle();

    return () => {
      cancelled = true;
      clearAnimation();
    };
  }, [changeMode, clearAnimation]);

  // Mouse interaction takes priority over automatic animation
  const handlePointerEnter = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (event.pointerType !== "mouse") return;

    hoveringRef.current = true;
    setIsHovering(true);
    clearAnimation();

    setShowAvatar(true);
    changeMode("idle");
  };

  const handlePointerLeave = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (event.pointerType !== "mouse") return;

    hoveringRef.current = false;
    setIsHovering(false);

    setShowAvatar(false);
    changeMode("idle");
  };

  // Mobile tap interaction
  const handleClick = (
    event: React.MouseEvent<HTMLDivElement>
  ) => {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    clearAnimation();

    setShowAvatar((previous) => !previous);
    changeMode("idle");
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLDivElement>
  ) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      clearAnimation();
      setShowAvatar((previous) => !previous);
      changeMode("idle");
    }
  };

  const isFlipping =
    animationMode === "fast-flip" ||
    animationMode === "slow-flip";

  const flipDuration =
    animationMode === "fast-flip" ? "450ms" : "900ms";

  const useCrossfade = isHovering || !isFlipping;

  return (
    <div
      className="relative w-[280px] h-[340px] sm:w-[340px] sm:h-[410px] cursor-pointer select-none"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label="Switch between professional photograph and developer avatar"
      aria-pressed={showAvatar}
    >
      {/* 3D Flip Container */}
      <div
        className="absolute inset-0"
        style={{
          perspective: "1000px",
        }}
      >
        <div
          className="relative w-full h-full"
          style={{
            transformStyle: "preserve-3d",
            transform: isFlipping
              ? `rotateY(${showAvatar ? 180 : 0}deg)`
              : "rotateY(0deg)",
            transition: isFlipping
              ? `transform ${flipDuration} cubic-bezier(0.2, 0.7, 0.3, 1)`
              : "none",
          }}
        >
          {/* Professional Photograph - Front */}
          <div
            className="absolute inset-0"
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              opacity: useCrossfade && showAvatar ? 0 : 1,
              transform: useCrossfade && showAvatar
                ? "scale(0.94)"
                : "scale(1)",
              transition: isFlipping
                ? "none"
                : "opacity 700ms ease, transform 700ms ease",
            }}
          >
            <Image
              src={asset("/assets/atheesh.png")}
              alt="Atheesh - Professional photograph"
              fill
              priority
              sizes="(max-width: 640px) 280px, 340px"
              className="object-contain object-bottom"
            />
          </div>

          {/* Developer Avatar - Back */}
          <div
            className="absolute inset-0"
            style={{
              transform: "rotateY(180deg)",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              opacity: useCrossfade && !showAvatar ? 0 : 1,
              transition: isFlipping
                ? "none"
                : "opacity 700ms ease",
            }}
          >
            <Image
              src={asset("/assets/me.png")}
              alt="Atheesh cartoon developer avatar"
              fill
              sizes="(max-width: 640px) 280px, 340px"
              className="object-contain"
            />
          </div>
        </div>
      </div>

      {/* Subtle Purple Glow */}
      <div className="absolute inset-0 -z-10 rounded-full bg-purple-600/20 blur-3xl pointer-events-none" />
    </div>
  );
}
