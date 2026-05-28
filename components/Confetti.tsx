"use client";

import type { CSSProperties } from "react";

const colors = ["#ff8fbd", "#8fcfff", "#f8cf71", "#9de8d4", "#ffffff", "#cbb7ff"];
const standardPieceCount = 72;
const celebrationPieceCount = 118;

type ConfettiIntensity = "standard" | "celebration";

function seededValue(index: number, salt: number) {
  const value = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

function createPieces(count: number, intensity: ConfettiIntensity) {
  const isCelebration = intensity === "celebration";

  return Array.from({ length: count }, (_, index) => ({
    id: index,
    left: `${seededValue(index, 1) * 100}%`,
    drift: `${(seededValue(index, 2) - 0.5) * (isCelebration ? 54 : 42)}vw`,
    duration: `${(isCelebration ? 3.6 : 4.2) + seededValue(index, 3) * (isCelebration ? 3.2 : 2.8)}s`,
    delay: `${seededValue(index, 4) * (isCelebration ? 1.25 : 1.8)}s`,
    color: colors[index % colors.length],
    width: `${(isCelebration ? 8 : 7) + seededValue(index, 5) * (isCelebration ? 11 : 8)}px`,
    height: `${(isCelebration ? 12 : 10) + seededValue(index, 6) * (isCelebration ? 16 : 12)}px`,
    opacity: `${isCelebration ? 0.76 + seededValue(index, 8) * 0.24 : 1}`,
    radius: seededValue(index, 7) > 0.5 ? "999px" : "3px"
  }));
}

const standardPieces = createPieces(standardPieceCount, "standard");
const celebrationPieces = createPieces(celebrationPieceCount, "celebration");

type ConfettiProps = {
  intensity?: ConfettiIntensity;
};

export default function Confetti({ intensity = "standard" }: ConfettiProps) {
  const pieces = intensity === "celebration" ? celebrationPieces : standardPieces;

  return (
    <div
      aria-hidden="true"
      className={`confetti-layer pointer-events-none fixed inset-0 z-30 overflow-hidden ${
        intensity === "celebration" ? "confetti-layer-celebration" : ""
      }`}
    >
      {pieces.map((piece) => (
        <span
          key={piece.id}
          suppressHydrationWarning
          className="confetti-piece absolute top-0 animate-confettiFall"
          style={{
            left: piece.left,
            width: piece.width,
            height: piece.height,
            borderRadius: piece.radius,
            backgroundColor: piece.color,
            opacity: piece.opacity,
            "--drift": piece.drift,
            "--duration": piece.duration,
            "--delay": piece.delay
          } as CSSProperties}
        />
      ))}
    </div>
  );
}
