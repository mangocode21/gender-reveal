import BabyWomb from "@/components/BabyWomb";
import { SectionCard } from "@/components/Card";
import Confetti from "@/components/Confetti";
import type { Gender } from "@/lib/utils";

type ResultsRevealProps = {
  actualGender: Gender;
};

export default function ResultsReveal({ actualGender }: ResultsRevealProps) {
  const isBoy = actualGender === "boy";
  const revealLabel = isBoy ? "Boy" : "Girl";
  const message = isBoy
    ? "A sweet baby boy is on the way. Welcome, baby Sunlight."
    : "A sweet baby girl is on the way. Welcome, baby Sunlight.";

  return (
    <SectionCard className="compact-screen-card relative grid p-4 sm:p-7 lg:grid-cols-[minmax(18rem,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-8 xl:p-9">
      <Confetti intensity="celebration" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" />
      <div className="mx-auto w-full max-w-[min(17rem,30vh)] sm:max-w-[min(24rem,38vh)] lg:max-w-[min(31rem,48vh)]">
        <BabyWomb celebrating />
      </div>
      <div className="relative z-10 py-2 text-center lg:text-left">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-plum/65 sm:text-sm">
          The big reveal is here!
        </p>
        <h1 className="mt-2 whitespace-nowrap font-display text-[clamp(2.15rem,9.2vw,5.25rem)] font-black leading-none text-plum sm:mt-4 lg:text-[clamp(3.5rem,5vw,5.6rem)]">
          The baby is a…
        </h1>
        <div
          className={`reveal-ribbon relative mt-3 inline-flex animate-revealPop overflow-hidden rounded-[1.35rem] bg-gradient-to-br px-7 py-3 text-4xl font-black text-white shadow-2xl [text-shadow:_0_2px_16px_rgba(86,48,87,0.22)] sm:mt-5 sm:rounded-[1.8rem] sm:px-10 sm:py-5 sm:text-6xl lg:text-7xl ${
            isBoy ? "from-bubble via-[#62b8f5] to-bubbleDeep" : "from-blush via-[#ff6fad] to-blushDeep"
          }`}
          aria-label={`The baby is a ${revealLabel}`}
        >
          <span className="relative z-10">{isBoy ? "Boy 💙" : "Girl 💖"}</span>
        </div>
        <p className="mt-4 text-lg font-black leading-7 text-plum sm:mt-6 sm:text-2xl sm:leading-9">
          {message}
        </p>
      </div>
    </SectionCard>
  );
}
