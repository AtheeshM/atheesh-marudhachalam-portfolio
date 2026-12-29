
"use client";

import Image from "next/image";
import { useState } from "react";
import { asset } from "../lib/asset";

export default function ProfileCoin(): React.JSX.Element {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className="w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] cursor-pointer"
      style={{ perspective: "1200px" }}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={() => setIsFlipped((prev) => !prev)}
      role="button"
      tabIndex={0}
      aria-label="Flip profile coin"
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          setIsFlipped((prev) => !prev);
        }
      }}
    >
      <div
        className="relative w-full h-full transition-transform duration-700"
        style={{
          transformStyle: "preserve-3d",
          transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front: Your Photograph */}
        <div
          className="absolute inset-0 rounded-full overflow-hidden border-[7px] border-purple-400 shadow-[0_0_35px_rgba(168,85,247,0.45)] bg-gradient-to-br from-purple-950 via-[#110720] to-purple-900"
          style={{ backfaceVisibility: "hidden" }}
        >
          <Image
            src={asset("/assets/atheesh.png")}
            alt="Atheesh - Professional photograph"
            fill
            priority
            sizes="(max-width: 640px) 280px, 340px"
            className="object-cover object-top"
          />
        </div>

        {/* Back: Existing Avatar */}
        <div
          className="absolute inset-0 rounded-full overflow-hidden border-[7px] border-purple-400 shadow-[0_0_35px_rgba(168,85,247,0.45)] bg-gradient-to-br from-purple-950 via-[#110720] to-purple-900"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <Image
            src={asset("/assets/me.png")}
            alt="Atheesh cartoon developer avatar"
            fill
            sizes="(max-width: 640px) 280px, 340px"
            className="object-contain p-3"
          />
        </div>
      </div>
    </div>
  );
}
