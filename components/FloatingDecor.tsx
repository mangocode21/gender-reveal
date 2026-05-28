const decorations = [
  { label: "heart", value: "♥", className: "left-[5%] top-[13%] text-blush", delay: "0s" },
  { label: "sparkle", value: "✦", className: "left-[16%] top-[78%] text-gold", delay: "1.2s" },
  { label: "star", value: "★", className: "right-[8%] top-[17%] text-bubble", delay: "0.8s" },
  { label: "bubble", value: "○", className: "right-[17%] top-[70%] text-mint", delay: "1.8s" },
  { label: "sparkle", value: "✧", className: "left-[45%] top-[8%] text-white", delay: "2.4s" },
  { label: "heart", value: "♥", className: "right-[42%] bottom-[8%] text-blush/70", delay: "1.5s" },
  { label: "sparkle", value: "✶", className: "left-[78%] top-[44%] text-lavender", delay: "2.1s" },
  { label: "bubble", value: "○", className: "left-[8%] top-[48%] text-white/80", delay: "2.7s" }
];

export default function FloatingDecor() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 sparkle-bg">
      <div className="absolute -left-28 top-24 h-72 w-72 animate-slowDrift rounded-full bg-blush/20 blur-3xl" />
      <div className="absolute -right-24 top-10 h-80 w-80 animate-slowDrift rounded-full bg-bubble/24 blur-3xl [animation-delay:1.4s]" />
      <div className="absolute bottom-0 left-[32%] h-64 w-64 animate-slowDrift rounded-full bg-lavender/16 blur-3xl [animation-delay:2.6s]" />
      {decorations.map((item, index) => (
        <span
          key={`${item.label}-${index}`}
          className={`absolute select-none text-3xl opacity-70 blur-[0.2px] animate-twinkle sm:text-4xl ${item.className}`}
          style={{ animationDelay: item.delay }}
        >
          {item.value}
        </span>
      ))}
    </div>
  );
}
