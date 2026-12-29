
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { asset } from "../lib/asset";

const texts = [
  "Software Developer",
  "Java Programmer",
  "Problem Solver",
];

type AnimationMode = "photo" | "fast-flip" | "avatar" | "slow-flip";

// Profile Photo + Avatar Transition
function ProfileTransition(): React.JSX.Element {
  const [mode, setMode] = useState<AnimationMode>("photo");
  const [isHovering, setIsHovering] = useState(false);
  const [manualAvatar, setManualAvatar] = useState(false);

  const interactionActive = isHovering || manualAvatar;

  // Automatic animation loop
  useEffect(() => {
    if (interactionActive) return;

    let timeout: ReturnType<typeof setTimeout>;

    switch (mode) {
      case "photo":
        timeout = setTimeout(() => setMode("fast-flip"), 5000);
        break;

      case "fast-flip":
        timeout = setTimeout(() => setMode("avatar"), 700);
        break;

      case "avatar":
        timeout = setTimeout(() => setMode("slow-flip"), 4000);
        break;

      case "slow-flip":
        timeout = setTimeout(() => setMode("photo"), 1000);
        break;
    }

    return () => clearTimeout(timeout);
  }, [mode, interactionActive]);

  // Mouse hover
  const handlePointerEnter = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (event.pointerType !== "mouse") return;
    setIsHovering(true);
  };

  const handlePointerLeave = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (event.pointerType !== "mouse") return;

    setIsHovering(false);
    setMode("photo");
  };

  // Mobile tap
  const handleClick = () => {
    if (
      window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }

    setManualAvatar((previous) => !previous);
    setMode("photo");
  };

  // Keyboard interaction
  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLDivElement>
  ) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setManualAvatar((previous) => !previous);
      setMode("photo");
    }
  };

  const isFlipping =
    mode === "fast-flip" || mode === "slow-flip";

  const rotation =
    mode === "fast-flip"
      ? "rotateY(180deg)"
      : mode === "avatar"
        ? "rotateY(180deg)"
        : mode === "slow-flip"
          ? "rotateY(360deg)"
          : "rotateY(0deg)";

  const duration =
    mode === "fast-flip" ? "700ms" : "1000ms";

  const showOverlay = interactionActive;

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
      aria-pressed={showOverlay}
    >
      {/* Automatic 3D Flip */}
      <div
        className="absolute inset-0"
        style={{
          perspective: "1200px",
          opacity: showOverlay ? 0 : 1,
          transition: "opacity 650ms ease",
        }}
      >
        <div
          className="relative w-full h-full"
          style={{
            transformStyle: "preserve-3d",
            transform: rotation,
            transition: isFlipping
              ? `transform ${duration} cubic-bezier(0.2, 0.7, 0.3, 1)`
              : "none",
          }}
        >
          {/* Front: Professional Photo */}
          <div
            className="absolute inset-0"
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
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

          {/* Back: Cartoon Avatar */}
          <div
            className="absolute inset-0"
            style={{
              transform: "rotateY(180deg)",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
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

      {/* Manual Hover / Tap Crossfade */}
      <div
        className="absolute inset-0"
        style={{
          opacity: showOverlay ? 1 : 0,
          transform: showOverlay
            ? "scale(1)"
            : "scale(0.94)",
          transition:
            "opacity 650ms ease, transform 650ms ease",
          pointerEvents: "none",
        }}
      >
        <Image
          src={asset("/assets/me.png")}
          alt="Atheesh developer avatar"
          fill
          sizes="(max-width: 640px) 280px, 340px"
          className="object-contain"
        />
      </div>

      {/* Purple Glow */}
      <div className="absolute inset-0 -z-10 rounded-full bg-purple-600/20 blur-3xl pointer-events-none" />
    </div>
  );
}

export default function Banner(): React.JSX.Element {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Typing Animation
  useEffect(() => {
    const currentText = texts[currentTextIndex];

    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting) {
      if (displayedText.length < currentText.length) {
        timeout = setTimeout(() => {
          setDisplayedText(
            currentText.slice(0, displayedText.length + 1)
          );
        }, 100);
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, 1800);
      }
    } else {
      if (displayedText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayedText(
            currentText.slice(0, displayedText.length - 1)
          );
        }, 50);
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(false);
          setCurrentTextIndex(
            (prev) => (prev + 1) % texts.length
          );
        }, 100);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentTextIndex]);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-24 pb-12 px-6"
    >
      <div className="container mx-auto max-w-6xl">

        {/* Hero Main Content */}
        <div className="flex flex-col lg:flex-row items-center gap-8">

          {/* Interactive Profile */}
          <div className="flex justify-center lg:justify-end relative w-full lg:w-auto">
            <div className="relative top-10">

              {/* Mobile Greeting */}
              <div className="lg:hidden relative mb-6 text-center">
                <p className="text-white text-lg whitespace-nowrap">
                  Hello! I Am{" "}
                  <span className="text-purple-400 font-semibold">
                    Atheesh
                  </span>
                </p>
              </div>

              <ProfileTransition />

            </div>
          </div>

          {/* Hero Text Section */}
          <div className="flex-1 space-y-6 text-center lg:text-left">

            {/* Desktop Greeting */}
            <div className="hidden lg:inline-block relative">
              <Image
                src={asset("/assets/arrow.png")}
                alt="Decorative arrow"
                width={100}
                height={100}
                className="absolute"
                style={{
                  left: "-100px",
                  top: "-50px",
                  width: "auto",
                  height: "auto",
                }}
              />

              <p className="text-white text-lg">
                Hello! I Am{" "}
                <span className="text-purple-400 font-semibold">
                  Atheesh
                </span>
              </p>
            </div>

            {/* Main Headline */}
            <div>
              <p className="text-xl sm:text-2xl mb-2">
                An Aspiring Developer who
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-7xl tracking-tight font-semibold text-white leading-tight">
                Builds software
                <br />
                that solves{" "}
                <span className="relative inline-block">
                  <Image
                    src={asset("/assets/circle.png")}
                    alt=""
                    width={200}
                    height={200}
                    className="absolute mt-2 pointer-events-none"
                  />

                  <span className="bg-gradient-to-r from-violet-600 via-violet-400 to-violet-600 bg-clip-text text-transparent">
                    problems
                  </span>
                </span>
                ...
              </h1>

              <p className="text-base sm:text-lg text-white/80 mt-3">
                Turning ideas into practical software solutions.
              </p>
            </div>
          </div>
        </div>

        {/* Developer Introduction */}
        <div className="space-y-5 pt-20 text-center lg:text-left">

          {/* Animated Developer Roles */}
          <p className="text-3xl sm:text-4xl lg:text-5xl text-white font-bold">
            I&apos;m a{" "}
            <span className="text-purple-400">
              {displayedText}
            </span>
            <span className="animate-pulse">|</span>
          </p>

          {/* Technology Stack */}
          <p className="text-lg sm:text-xl text-white/90 tracking-wide">
            <span className="text-purple-400 font-semibold">
              Java
            </span>
            {" · "}
            <span className="text-purple-400 font-semibold">
              C++
            </span>
            {" · "}
            <span className="text-purple-400 font-semibold">
              Web Development
            </span>
          </p>

          {/* Personal Introduction */}
          <p className="text-base sm:text-lg text-white/80 max-w-2xl mt-6 mx-auto lg:mx-0 leading-relaxed">
            I&apos;m a B.Tech Information Technology student
            passionate about software development and
            problem-solving. I enjoy building projects,
            exploring new technologies, and continuously
            improving my programming skills to create
            meaningful digital solutions.
          </p>

        </div>
      </div>
    </section>
  );
}
