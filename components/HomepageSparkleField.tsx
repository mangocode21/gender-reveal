const pageSparkles = [
  "left-[7%] top-[9%] h-2.5 w-2.5 bg-white/85 shadow-[0_0_18px_rgba(255,255,255,0.9)]",
  "left-[18%] top-[26%] h-1.5 w-1.5 bg-gold/70 shadow-[0_0_14px_rgba(230,185,95,0.55)] [animation-delay:0.6s]",
  "left-[8%] bottom-[23%] h-2 w-2 bg-lavender/60 shadow-[0_0_14px_rgba(203,183,255,0.52)] [animation-delay:1.2s]",
  "right-[9%] top-[15%] h-2 w-2 bg-ivory/90 shadow-[0_0_18px_rgba(255,255,255,0.88)] [animation-delay:1.7s]",
  "right-[16%] top-[38%] h-1.5 w-1.5 bg-blush/58 shadow-[0_0_14px_rgba(255,143,189,0.48)] [animation-delay:2.1s]",
  "right-[7%] bottom-[20%] h-2.5 w-2.5 bg-bubble/52 shadow-[0_0_16px_rgba(143,207,255,0.46)] [animation-delay:2.7s]",
  "left-[39%] top-[12%] h-1.5 w-1.5 bg-white/80 shadow-[0_0_14px_rgba(255,255,255,0.86)] [animation-delay:3.1s]",
  "left-[49%] bottom-[11%] h-2 w-2 bg-gold/62 shadow-[0_0_14px_rgba(230,185,95,0.52)] [animation-delay:3.6s]",
  "right-[38%] top-[68%] h-1.5 w-1.5 bg-lavender/62 shadow-[0_0_14px_rgba(203,183,255,0.5)] [animation-delay:4.1s]"
];

const pageShapes = [
  "left-[12%] top-[18%] text-lg text-blush/38 [animation-delay:0.3s]",
  "right-[22%] top-[9%] text-xl text-gold/44 [animation-delay:1s]",
  "left-[24%] bottom-[12%] text-lg text-bubble/42 [animation-delay:1.8s]",
  "right-[12%] bottom-[34%] text-base text-lavender/48 [animation-delay:2.5s]",
  "left-[44%] top-[28%] text-sm text-plum/20 [animation-delay:3.2s]",
  "right-[45%] bottom-[19%] text-lg text-blush/32 [animation-delay:3.8s]"
];

export default function HomepageSparkleField() {
  return (
    <div
      aria-hidden="true"
      className="premium-page-sparkle-field pointer-events-none absolute inset-0 overflow-hidden"
    >
      {pageSparkles.map((className) => (
        <span
          className={`premium-page-sparkle absolute rotate-45 animate-twinkle rounded-[0.18rem] ${className}`}
          key={className}
        />
      ))}
      {pageShapes.map((className, index) => (
        <span
          className={`premium-page-sparkle absolute animate-slowDrift leading-none ${className}`}
          key={className}
        >
          {index % 2 === 0 ? "✦" : "♥"}
        </span>
      ))}
    </div>
  );
}
