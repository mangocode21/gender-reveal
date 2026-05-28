import { SectionCard } from "@/components/Card";
import type { VoteResults } from "@/lib/votes";

type VoteStatsProps = {
  result: VoteResults;
};

export default function VoteStats({ result }: VoteStatsProps) {
  if (!result.ok) {
    return (
      <SectionCard className="compact-screen-card p-4 text-center sm:p-6">
        <h2 className="font-display text-2xl font-black text-plum sm:text-3xl">
          Votes are taking a tiny pause
        </h2>
        <p className="mx-auto mt-3 max-w-2xl font-semibold leading-7 text-plum/70">
          {result.message}
        </p>
      </SectionCard>
    );
  }

  const { counts, percentages } = result;

  return (
    <SectionCard className="compact-screen-card p-4 sm:p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-plum/65 sm:text-sm">
            Live voting data
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-black text-plum sm:mt-3 sm:text-4xl">
            Team guesses
          </h2>
        </div>
        <p className="rounded-full border border-white/80 bg-white/62 px-3 py-1.5 text-xs font-black text-plum/70 sm:px-4 sm:py-2 sm:text-sm">
          {counts.total} total votes
        </p>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 text-center sm:mt-6 sm:gap-3">
        <StatTile label="Boy votes" value={counts.boy} tone="blue" />
        <StatTile label="Girl votes" value={counts.girl} tone="pink" />
        <StatTile label="Total votes" value={counts.total} tone="neutral" />
      </div>

      <div className="mt-5 grid gap-3 sm:mt-7 sm:gap-5">
        <ProgressBar
          label="Team Boy"
          percent={percentages.boy}
          count={counts.boy}
          className="from-bubble via-[#6ab9f5] to-bubbleDeep"
        />
        <ProgressBar
          label="Team Girl"
          percent={percentages.girl}
          count={counts.girl}
          className="from-blush via-[#ff75af] to-blushDeep"
        />
      </div>
    </SectionCard>
  );
}

type StatTileProps = {
  label: string;
  value: number;
  tone: "blue" | "pink" | "neutral";
};

function StatTile({ label, value, tone }: StatTileProps) {
  const toneClass =
    tone === "blue"
      ? "bg-bubble/20 text-[#267ac6]"
      : tone === "pink"
        ? "bg-blush/20 text-[#c92d78]"
        : "bg-white/65 text-plum";

  return (
    <div className={`rounded-[1.15rem] p-3 shadow-inner sm:rounded-[1.35rem] sm:p-4 ${toneClass}`}>
      <p className="safe-wrap text-2xl font-black sm:text-3xl">{value}</p>
      <p className="mt-1 text-[0.64rem] font-black uppercase tracking-[0.08em] sm:text-xs sm:tracking-[0.12em]">
        {label}
      </p>
    </div>
  );
}

type ProgressBarProps = {
  label: string;
  percent: number;
  count: number;
  className: string;
};

function ProgressBar({ label, percent, count, className }: ProgressBarProps) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="text-sm font-black text-plum sm:text-base">{label}</span>
        <span className="text-sm font-black text-plum/70 sm:text-base">
          {percent}% ({count})
        </span>
      </div>
      <div className="h-3.5 overflow-hidden rounded-full bg-white/70 shadow-inner sm:h-5">
        <div
          className={`progress-origin h-full animate-progressFill rounded-full bg-gradient-to-r ${className}`}
          style={{ width: `${percent}%` }}
          role="progressbar"
          aria-label={`${label} votes`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
        />
      </div>
    </div>
  );
}
