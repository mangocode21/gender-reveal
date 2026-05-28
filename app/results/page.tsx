import { LinkButton } from "@/components/Button";
import FloatingDecor from "@/components/FloatingDecor";
import RecentGuesses from "@/components/RecentGuesses";
import ResultsReveal from "@/components/ResultsReveal";
import VoteStats from "@/components/VoteStats";
import { getVoteResults } from "@/lib/votes";
import { normalizeGender } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function ResultsPage() {
  const actualGender = normalizeGender(process.env.ACTUAL_GENDER);

  if (!actualGender) {
    return (
      <main className="adaptive-page relative flex items-center px-4 py-6 sm:px-6 lg:px-8 xl:px-12">
        <FloatingDecor />
        <section className="dream-card relative z-10 mx-auto w-full max-w-3xl animate-softEnter rounded-[2rem] p-8 text-center sm:p-12">
          <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-plum/65">
            Setup needed
          </p>
          <h1 className="mt-4 font-display text-4xl font-black text-plum sm:text-5xl">
            The reveal is almost ready
          </h1>
          <p className="mt-5 text-lg font-semibold leading-8 text-plum/75">
            Set the server-side environment variable{" "}
            <span className="rounded-md bg-white/70 px-2 py-1 font-mono text-sm">
              ACTUAL_GENDER
            </span>{" "}
            to either{" "}
            <span className="rounded-md bg-white/70 px-2 py-1 font-mono text-sm">
              boy
            </span>{" "}
            or{" "}
            <span className="rounded-md bg-white/70 px-2 py-1 font-mono text-sm">
              girl
            </span>{" "}
            before sharing this page.
          </p>
          <LinkButton href="/" className="mt-8">
            Back to Home
          </LinkButton>
        </section>
      </main>
    );
  }

  const voteData = await getVoteResults();

  return (
    <main className="adaptive-page results-page relative px-4 py-3 sm:px-6 sm:py-5 lg:px-8 xl:px-12">
      <FloatingDecor />
      <section className="adaptive-results-stage results-stage compact-screen-gap relative z-10 mx-auto flex w-full max-w-[92rem] flex-col gap-4 py-2">
        <ResultsReveal actualGender={actualGender} />
        <div className="results-data-grid grid gap-4 lg:grid-cols-[0.92fr_1.08fr]">
          <VoteStats result={voteData} />
          {voteData.ok ? (
            <RecentGuesses
              votes={voteData.recentVotes}
              totalVotes={voteData.counts.total}
            />
          ) : null}
        </div>
        <div className="flex justify-center pb-1">
          <LinkButton href="/" tone="ghost">
            Back to Home
          </LinkButton>
        </div>
      </section>
    </main>
  );
}
