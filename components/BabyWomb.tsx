"use client";

import type { CSSProperties, PointerEvent } from "react";
import { useState } from "react";

const sparkleHalo = [
  "left-[14%] top-[23%] h-6 w-6 bg-white/90 shadow-[0_0_22px_rgba(255,255,255,0.95)]",
  "right-[17%] top-[32%] h-5 w-5 bg-gold/70 shadow-[0_0_20px_rgba(230,185,95,0.5)] [animation-delay:0.8s]",
  "left-[16%] bottom-[24%] h-6 w-6 bg-gold/60 shadow-[0_0_22px_rgba(230,185,95,0.48)] [animation-delay:1.4s]",
  "right-[20%] bottom-[35%] h-5 w-5 bg-lavender/70 shadow-[0_0_20px_rgba(203,183,255,0.5)] [animation-delay:2s]"
];

const extraWombSparkles = [
  "left-[31%] top-[25%] h-2.5 w-2.5 bg-white/95 shadow-[0_0_18px_rgba(255,255,255,0.95)]",
  "right-[29%] top-[27%] h-2 w-2 bg-blush/78 shadow-[0_0_18px_rgba(255,143,189,0.64)] [animation-delay:0.35s]",
  "left-[29%] top-[49%] h-2 w-2 bg-bubble/78 shadow-[0_0_18px_rgba(143,207,255,0.64)] [animation-delay:0.75s]",
  "right-[24%] top-[53%] h-2.5 w-2.5 bg-gold/74 shadow-[0_0_19px_rgba(230,185,95,0.64)] [animation-delay:1.1s]",
  "left-[39%] bottom-[28%] h-2 w-2 bg-ivory/90 shadow-[0_0_17px_rgba(255,255,255,0.92)] [animation-delay:1.45s]",
  "right-[36%] bottom-[31%] h-2 w-2 bg-lavender/78 shadow-[0_0_17px_rgba(203,183,255,0.64)] [animation-delay:1.8s]",
  "left-[48%] top-[22%] h-1.5 w-1.5 bg-gold/80 shadow-[0_0_16px_rgba(230,185,95,0.68)] [animation-delay:2.15s]",
  "right-[43%] top-[68%] h-1.5 w-1.5 bg-blush/80 shadow-[0_0_16px_rgba(255,143,189,0.68)] [animation-delay:2.55s]"
];

const celebrationWombSparkles = [
  "left-[34%] top-[24%] h-3 w-3 bg-white/95 shadow-[0_0_22px_rgba(255,255,255,0.96)]",
  "right-[33%] top-[25%] h-2.5 w-2.5 bg-gold/84 shadow-[0_0_22px_rgba(230,185,95,0.72)] [animation-delay:0.25s]",
  "left-[25%] top-[38%] h-2.5 w-2.5 bg-blush/82 shadow-[0_0_21px_rgba(255,143,189,0.7)] [animation-delay:0.55s]",
  "right-[25%] top-[42%] h-3 w-3 bg-bubble/82 shadow-[0_0_21px_rgba(143,207,255,0.7)] [animation-delay:0.85s]",
  "left-[35%] bottom-[27%] h-2 w-2 bg-lavender/86 shadow-[0_0_20px_rgba(203,183,255,0.68)] [animation-delay:1.15s]",
  "right-[35%] bottom-[25%] h-2.5 w-2.5 bg-ivory/95 shadow-[0_0_20px_rgba(255,255,255,0.9)] [animation-delay:1.45s]",
  "left-[48%] top-[18%] h-2 w-2 bg-gold/88 shadow-[0_0_19px_rgba(230,185,95,0.72)] [animation-delay:1.75s]",
  "left-[23%] bottom-[40%] h-2 w-2 bg-white/92 shadow-[0_0_19px_rgba(255,255,255,0.86)] [animation-delay:2.05s]",
  "right-[24%] bottom-[39%] h-2 w-2 bg-blush/82 shadow-[0_0_19px_rgba(255,143,189,0.68)] [animation-delay:2.35s]",
  "left-[53%] bottom-[19%] h-1.5 w-1.5 bg-bubble/86 shadow-[0_0_18px_rgba(143,207,255,0.68)] [animation-delay:2.65s]"
];

const burstSparkles = [
  "left-[47%] top-[22%] h-3 w-3 bg-white",
  "left-[62%] top-[31%] h-2.5 w-2.5 bg-gold",
  "left-[63%] top-[55%] h-3 w-3 bg-blush",
  "left-[42%] top-[61%] h-2.5 w-2.5 bg-bubble",
  "left-[33%] top-[41%] h-3 w-3 bg-lavender",
  "left-[51%] top-[72%] h-2.5 w-2.5 bg-white"
];

const pearlBubbles = [
  "left-[21%] bottom-[16%] h-7 w-7 bg-white/38",
  "right-[19%] top-[24%] h-4 w-4 bg-bubble/25",
  "right-[28%] bottom-[21%] h-5 w-5 bg-white/48",
  "left-[35%] top-[68%] h-2.5 w-2.5 bg-gold/60"
];

const floatingShapes = [
  {
    className: "left-[3%] top-[10%] h-6 w-6 text-2xl text-blush/70 [animation-delay:0.2s]",
    symbol: "heart"
  },
  {
    className: "right-[6%] top-[12%] h-5 w-5 text-xl text-gold/75 [animation-delay:1.1s]",
    symbol: "star"
  },
  {
    className: "left-[9%] top-[47%] h-4 w-4 rounded-full bg-bubble/38 [animation-delay:1.7s]",
    symbol: "circle"
  },
  {
    className: "right-[4%] top-[50%] h-4 w-4 rotate-12 rounded-[0.35rem] bg-lavender/48 [animation-delay:0.6s]",
    symbol: "square"
  },
  {
    className: "left-[3%] bottom-[18%] h-5 w-5 text-xl text-plum/35 [animation-delay:2.1s]",
    symbol: "star"
  },
  {
    className: "right-[10%] bottom-[15%] h-5 w-5 text-xl text-blush/62 [animation-delay:1.4s]",
    symbol: "heart"
  },
  {
    className: "left-[21%] top-[4%] h-3.5 w-3.5 rotate-45 rounded-[0.25rem] bg-gold/58 [animation-delay:2.6s]",
    symbol: "square"
  },
  {
    className: "right-[24%] bottom-[6%] h-4 w-4 rounded-full bg-ivory/90 shadow-[0_0_18px_rgba(255,255,255,0.7)] [animation-delay:0.9s]",
    symbol: "circle"
  }
];

type BabyWombProps = {
  interactive?: boolean;
  celebrating?: boolean;
};

type Motion = {
  x: number;
  y: number;
};

export default function BabyWomb({ interactive = false, celebrating = false }: BabyWombProps) {
  const [motion, setMotion] = useState<Motion>({ x: 0, y: 0 });
  const [burstKey, setBurstKey] = useState(0);
  const [reactionKey, setReactionKey] = useState(0);

  const motionStyle = {
    "--baby-womb-x": `${motion.x}px`,
    "--baby-womb-y": `${motion.y}px`,
    "--baby-womb-rotate": `${motion.x * 0.62}deg`
  } as CSSProperties;

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!interactive) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const x = Math.max(-8, Math.min(8, ((event.clientX - centerX) / rect.width) * 16));
    const y = Math.max(-6, Math.min(6, ((event.clientY - centerY) / rect.height) * 12));

    setMotion({ x, y });
  }

  function handlePointerLeave() {
    if (interactive) {
      setMotion({ x: 0, y: 0 });
    }
  }

  function handleSparkleBurst() {
    if (interactive) {
      setBurstKey((key) => key + 1);
      setReactionKey((key) => key + 1);
    }
  }

  return (
    <div
      className={`relative mx-auto aspect-[0.86] w-full max-w-[min(20rem,38vh)] animate-softEnter overflow-visible sm:max-w-[min(28rem,48vh)] lg:max-w-[min(34rem,62vh)] ${
        interactive ? "baby-womb-interactive cursor-pointer" : ""
      } ${celebrating ? "baby-womb-celebrating" : ""}`}
      aria-label="Sweet cherub baby floating inside a neutral glowing storybook womb"
      onClick={handleSparkleBurst}
      onKeyDown={(event) => {
        if ((event.key === "Enter" || event.key === " ") && interactive) {
          event.preventDefault();
          handleSparkleBurst();
        }
      }}
      onPointerLeave={handlePointerLeave}
      onPointerMove={handlePointerMove}
      role="img"
      tabIndex={interactive ? 0 : undefined}
    >
      <div className="absolute -inset-[12%] animate-pulseGlow rounded-full bg-blush/18 blur-3xl" />
      <div className="absolute -inset-[10%] animate-slowDrift rounded-full bg-bubble/14 blur-3xl [animation-delay:1.1s]" />
      <div className="absolute inset-[7%] rounded-full bg-gold/10 blur-[4rem]" />

      <div className="premium-floating-shape-field absolute -inset-[8%]" aria-hidden="true">
        {floatingShapes.map(({ className, symbol }) => (
          <span
            className={`premium-floating-shape absolute animate-slowDrift ${className}`}
            key={className}
          >
            {symbol === "heart" ? "♥" : symbol === "star" ? "✦" : null}
          </span>
        ))}
      </div>

      <div className="premium-womb-shell premium-womb-neutral-shell womb-gradient-pink-blue absolute inset-[4%] overflow-hidden">
        <div className="premium-womb-refraction absolute inset-[8%] rounded-[49%_51%_50%_50%/57%_57%_43%_43%]" />
        <div className="absolute left-[23%] top-[18%] h-[30%] w-[34%] rounded-full bg-white/36 blur-2xl" />
        <div className="absolute left-[38%] top-[28%] h-[28%] w-[34%] rounded-full bg-white/20 blur-3xl" />
        <div className="absolute bottom-[12%] left-[21%] h-8 w-8 rounded-full bg-white/42" />
        <div className="absolute bottom-[29%] left-[46%] h-2.5 w-2.5 rounded-full bg-gold/58" />

        <div className="premium-baby-separation-halo absolute left-1/2 top-[26%] h-[49%] w-[54%] -translate-x-1/2 rounded-full" />
        <div
          className="premium-baby-motion-shell absolute left-1/2 top-[27%] h-[46%] w-[50%]"
          style={motionStyle}
        >
          <div
            className={`premium-baby-celebration-shell absolute inset-0 ${
              celebrating ? "baby-womb-celebration-dance" : ""
            }`}
          >
            <div
              className={`premium-baby-reaction-shell absolute inset-0 ${
                reactionKey > 0 ? "baby-womb-reacting" : ""
              }`}
              key={reactionKey}
            >
              <div className="premium-baby-body premium-baby-soft-realistic premium-baby-sweet-cherub absolute inset-0 animate-floaty">
                <div className="absolute left-[18%] top-[39%] h-[45%] w-[66%] -rotate-6 rounded-[49%_51%_52%_48%/50%_48%_55%_52%] bg-[#ffcdbb] shadow-[inset_-18px_-12px_0_rgba(194,111,96,0.12),inset_9px_10px_0_rgba(255,244,231,0.3)]" />
                <div className="absolute left-[24%] top-[2%] z-20 h-[48%] w-[60%] rounded-[51%_49%_50%_50%] bg-[#ffd8ca] shadow-[inset_-13px_-14px_0_rgba(194,111,96,0.12),inset_8px_9px_0_rgba(255,246,237,0.36)]" />
                <div className="absolute left-[43%] top-[-1%] z-30 h-[10%] w-[13%] rotate-[-22deg] rounded-full border-t-[4px] border-[#eaa18f]/58" />
                <div className="absolute left-[11%] top-[23%] z-10 h-[15%] w-[16%] rounded-full bg-[#ffc5b5] shadow-[inset_-4px_-3px_0_rgba(194,111,96,0.12)]" />
                <div className="absolute right-[9%] top-[23%] z-10 h-[15%] w-[16%] rounded-full bg-[#ffc5b5] shadow-[inset_-4px_-3px_0_rgba(194,111,96,0.12)]" />
                <div className="absolute left-[3%] top-[54%] z-10 h-[22%] w-[35%] rotate-[20deg] rounded-full bg-[#ffc7b8] shadow-[inset_-6px_-5px_0_rgba(194,111,96,0.1)]" />
                <div className="absolute left-[10%] top-[69%] z-20 flex h-[8%] w-[18%] rotate-[17deg] gap-[2px]">
                  <span className="h-full w-1/4 rounded-full bg-[#ffd9cd]" />
                  <span className="h-[88%] w-1/4 rounded-full bg-[#ffd9cd]" />
                  <span className="h-[78%] w-1/4 rounded-full bg-[#ffd9cd]" />
                </div>
                <div className="absolute right-[6%] top-[68%] z-10 h-[23%] w-[40%] -rotate-[28deg] rounded-full bg-[#ffc7b8] shadow-[inset_-8px_-5px_0_rgba(194,111,96,0.12)]" />
                <div className="absolute right-[16%] top-[78%] z-20 h-[12%] w-[18%] rounded-full bg-[#f2ab9a]/70 blur-[1px]" />
                <div className="absolute left-[43%] top-[56%] z-20 h-[10%] w-[10%] rounded-full bg-[#eaa18f]/78" />
                <div className="absolute left-[52%] top-[59%] z-10 h-[38%] w-[30%] rounded-full border-b-[5px] border-l-[5px] border-[#c9909f]/55" />

                <div className="premium-baby-face absolute left-[32%] top-[22%] z-30 h-[23%] w-[40%]">
                  <div className="absolute left-[6%] top-[16%] h-3 w-3.5 rounded-full bg-plum/75">
                    <span className="absolute left-[28%] top-[18%] h-1 w-1 rounded-full bg-white/82" />
                  </div>
                  <div className="absolute right-[6%] top-[16%] h-3 w-3.5 rounded-full bg-plum/75">
                    <span className="absolute left-[28%] top-[18%] h-1 w-1 rounded-full bg-white/82" />
                  </div>
                  <div className="absolute left-1/2 top-[33%] h-2.5 w-1.5 -translate-x-1/2 rounded-full border-r-[2px] border-[#c98b7f]/55" />
                  <div className="absolute left-[-10%] top-[40%] h-5 w-9 rounded-full bg-[#f5a7ad]/40 blur-sm" />
                  <div className="absolute right-[-10%] top-[40%] h-5 w-9 rounded-full bg-[#f5a7ad]/40 blur-sm" />
                  <div className="absolute left-1/2 top-[51%] h-2.5 w-9 -translate-x-1/2 rounded-b-full border-b-[3px] border-plum/48" />
                  <div className="absolute left-[18%] top-[62%] h-1.5 w-1.5 rounded-full bg-plum/24" />
                  <div className="absolute right-[18%] top-[62%] h-1.5 w-1.5 rounded-full bg-plum/24" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="premium-sparkle-halo absolute inset-0">
          {sparkleHalo.map((className) => (
            <span
              aria-hidden="true"
              className={`absolute rotate-45 animate-twinkle rounded-[0.2rem] ${className}`}
              key={className}
            />
          ))}
          {pearlBubbles.map((className) => (
            <span
              aria-hidden="true"
              className={`absolute animate-pulseGlow rounded-full ${className}`}
              key={className}
            />
          ))}
        </div>
        <div className="womb-extra-sparkle-field absolute inset-0" aria-hidden="true">
          {extraWombSparkles.map((className) => (
            <span
              className={`womb-extra-sparkle absolute rotate-45 animate-twinkle rounded-[0.16rem] ${className}`}
              key={className}
            />
          ))}
        </div>
        {celebrating && (
          <div className="womb-celebration-sparkle-field absolute inset-0" aria-hidden="true">
            {celebrationWombSparkles.map((className) => (
              <span
                className={`womb-celebration-sparkle absolute rotate-45 animate-twinkle rounded-[0.18rem] ${className}`}
                key={className}
              />
            ))}
          </div>
        )}
        {interactive && burstKey > 0 ? (
          <div className="womb-sparkle-burst absolute inset-0" aria-hidden="true" key={burstKey}>
            {burstSparkles.map((className, index) => (
              <span
                className={`absolute rotate-45 rounded-[0.16rem] ${className}`}
                key={`${className}-${index}`}
                style={{ "--burst-index": index } as CSSProperties}
              />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
