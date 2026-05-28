import { SectionCard } from "@/components/Card";
import type { VoteRecord } from "@/lib/votes";
import { formatDateTime } from "@/lib/utils";

type RecentGuessesProps = {
  votes: VoteRecord[];
  totalVotes: number;
};

export default function RecentGuesses({ votes, totalVotes }: RecentGuessesProps) {
  return (
    <SectionCard className="compact-screen-card p-4 sm:p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-plum/65 sm:text-sm">
            Recent guesses
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-black text-plum sm:mt-3 sm:text-4xl">
            Guest love
          </h2>
        </div>
        <p className="text-sm font-black text-plum/60 sm:text-base">{totalVotes} total</p>
      </div>

      {votes.length === 0 ? (
        <div className="mt-4 rounded-[1.25rem] border border-white/75 bg-white/62 p-4 text-center shadow-inner sm:mt-6 sm:rounded-[1.5rem] sm:p-6">
          <p className="text-lg font-black text-plum">No guesses yet</p>
          <p className="mt-2 font-semibold text-plum/65">
            The first little sparkle is still waiting to arrive.
          </p>
        </div>
      ) : (
        <ul className="mt-4 grid max-h-[12rem] gap-2 overflow-auto pr-1 sm:mt-6 sm:max-h-[18rem] lg:max-h-[24vh] xl:max-h-[28vh]">
          {votes.map((vote) => {
            const isBoy = vote.guess === "boy";

            return (
              <li
                key={vote.id}
                className="flex items-center justify-between gap-3 rounded-[1.1rem] border border-white/75 bg-white/66 p-3 shadow-sm transition hover:-translate-y-0.5 hover:bg-white/82 sm:rounded-[1.35rem] sm:p-4"
              >
                <div className="min-w-0">
                  <p className="truncate text-base font-black text-plum sm:text-lg">
                    {vote.name || "Anonymous"}
                  </p>
                  <p className="text-xs font-bold text-plum/55 sm:text-sm">
                    {formatDateTime(vote.created_at)}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-black text-white shadow-sm sm:px-4 sm:py-2 sm:text-sm ${
                    isBoy ? "bg-bubbleDeep" : "bg-blushDeep"
                  }`}
                  aria-label={`Guessed ${isBoy ? "Team Boy" : "Team Girl"}`}
                >
                  {isBoy ? "Team Boy" : "Team Girl"}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </SectionCard>
  );
}
