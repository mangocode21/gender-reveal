"use client";

import type { ReactNode } from "react";
import { useActionState, useEffect, useState, useSyncExternalStore } from "react";
import { useFormStatus } from "react-dom";
import { submitVote, type VoteActionState } from "@/app/actions";
import { LinkButton } from "@/components/Button";
import { Card } from "@/components/Card";
import { cn } from "@/lib/utils";

const initialState: VoteActionState = {
  status: "idle",
  message: ""
};

type GuessFormProps = {
  initialAlreadyVoted: boolean;
};

export default function GuessForm({ initialAlreadyVoted }: GuessFormProps) {
  const [state, formAction] = useActionState(submitVote, initialState);
  const [selectedGuess, setSelectedGuess] = useState<"boy" | "girl" | null>(null);
  const localAlreadyVoted = useSyncExternalStore(
    subscribeToVoteStorage,
    getVoteStorageSnapshot,
    getServerVoteStorageSnapshot
  );
  const alreadyVoted =
    initialAlreadyVoted || localAlreadyVoted || state.status === "duplicate";

  useEffect(() => {
    if (state.status === "error") {
      window.localStorage.removeItem("gender-reveal-voted");
    }

    if (state.status === "duplicate") {
      window.localStorage.setItem("gender-reveal-voted", "true");
    }
  }, [state.status]);

  if (alreadyVoted) {
    return (
      <Card className="guess-panel animate-softEnter text-center lg:text-left">
        <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-plum/60">
          Guess received
        </p>
        <p className="mt-2 text-2xl font-black text-plum">
          You already cast your guess!
        </p>
        <p className="mt-2 font-semibold leading-7 text-plum/70">
          The reveal is waiting with all the sparkle it deserves.
        </p>
        <LinkButton href="/results" className="mt-4 sm:mt-5">
          View the Reveal
        </LinkButton>
      </Card>
    );
  }

  return (
    <form
      action={formAction}
      className="guess-panel animate-softEnter"
    >
      <div>
        <label className="guess-name-label" htmlFor="guest-name">
          <span>Your name</span>
          <span className="guess-name-optional">optional</span>
        </label>
        <div className="guess-input-shell">
          <span className="guess-input-icon" aria-hidden="true" />
          <input
            id="guest-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={80}
            placeholder="e.g. Auntie Esther"
            className="guess-name-input"
            aria-describedby="guest-name-help"
          />
        </div>
        <p id="guest-name-help" className="guess-name-help">
          Leave blank to vote as <em>Anonymous</em>.
        </p>
      </div>

      <div className="guess-choice-grid">
        <GuessButton
          guess="boy"
          selectedGuess={selectedGuess}
          setSelectedGuess={setSelectedGuess}
          tone="boy"
        >
          <span className="guess-choice-icon guess-choice-icon-boy" aria-hidden="true">
            <svg className="guess-choice-heart guess-choice-heart-3d guess-choice-heart-boy" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="guess-heart-boy-gradient" x1="6" x2="19" y1="4" y2="21" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="#b9e5ff" />
                  <stop offset="0.45" stopColor="#3b9bee" />
                  <stop offset="1" stopColor="#1f66bd" />
                </linearGradient>
              </defs>
              <path className="guess-choice-heart-depth" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.27 2 8.5 2 5.41 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.08C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.41 22 8.5c0 3.77-3.4 6.86-8.55 11.53L12 21.35z" />
              <path className="guess-choice-heart-face" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.27 2 8.5 2 5.41 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.08C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.41 22 8.5c0 3.77-3.4 6.86-8.55 11.53L12 21.35z" />
              <path className="guess-choice-heart-gloss" d="M6.8 8.8c1.1-1.9 3.1-2.3 4.7-0.7" />
            </svg>
          </span>
          <span className="guess-choice-copy">
            <span className="guess-choice-title">It&apos;s a Boy</span>
            <span className="guess-choice-team">Team Boy</span>
          </span>
        </GuessButton>
        <GuessButton
          guess="girl"
          selectedGuess={selectedGuess}
          setSelectedGuess={setSelectedGuess}
          tone="girl"
        >
          <span className="guess-choice-icon guess-choice-icon-girl" aria-hidden="true">
            <svg className="guess-choice-heart guess-choice-heart-3d guess-choice-heart-girl" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="guess-heart-girl-gradient" x1="6" x2="19" y1="4" y2="21" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="#ffd1e5" />
                  <stop offset="0.46" stopColor="#ec6da8" />
                  <stop offset="1" stopColor="#b92f72" />
                </linearGradient>
              </defs>
              <path className="guess-choice-heart-depth" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.27 2 8.5 2 5.41 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.08C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.41 22 8.5c0 3.77-3.4 6.86-8.55 11.53L12 21.35z" />
              <path className="guess-choice-heart-face" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.27 2 8.5 2 5.41 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.08C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.41 22 8.5c0 3.77-3.4 6.86-8.55 11.53L12 21.35z" />
              <path className="guess-choice-heart-gloss" d="M6.8 8.8c1.1-1.9 3.1-2.3 4.7-0.7" />
            </svg>
          </span>
          <span className="guess-choice-copy">
            <span className="guess-choice-title">It&apos;s a Girl</span>
            <span className="guess-choice-team">Team Girl</span>
          </span>
        </GuessButton>
      </div>

      <p className="guess-saved-note">
        <svg
          className="guess-saved-icon"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            className="guess-saved-shield"
            d="M12 3.5 5.5 6v5.2c0 4.1 2.7 7.9 6.5 9.3 3.8-1.4 6.5-5.2 6.5-9.3V6L12 3.5Z"
          />
          <path className="guess-saved-check" d="m8.9 12.1 2.1 2.1 4.2-4.4" />
        </svg>
        Your guess will be saved for the reveal.
      </p>

      {state.message ? (
        <p
          className="rounded-2xl border border-white/70 bg-white/75 px-4 py-2 text-sm font-extrabold text-plum sm:py-3"
          role={state.status === "error" ? "alert" : "status"}
          aria-live="polite"
        >
          {state.message}
        </p>
      ) : null}
    </form>
  );
}

type GuessButtonProps = {
  guess: "boy" | "girl";
  selectedGuess: "boy" | "girl" | null;
  setSelectedGuess: (guess: "boy" | "girl") => void;
  tone: "boy" | "girl";
  children: ReactNode;
};

function GuessButton({
  guess,
  selectedGuess,
  setSelectedGuess,
  tone,
  children
}: GuessButtonProps) {
  const { pending } = useFormStatus();
  const isLoading = pending && selectedGuess === guess;

  return (
    <button
      type="submit"
      name="guess"
      value={guess}
      disabled={pending}
      onClick={() => setSelectedGuess(guess)}
      className={cn(
        "guess-choice-button group",
        tone === "boy" ? "guess-choice-button-boy" : "guess-choice-button-girl",
        selectedGuess === guess && "ring-4 ring-white/70"
      )}
      aria-label={`Cast your guess for ${guess}`}
      aria-pressed={selectedGuess === guess}
    >
      <span className="absolute inset-0 bg-white/0 transition group-hover:bg-white/10" />
      <span className="relative flex w-full items-center justify-start gap-3 sm:gap-4">
        {isLoading ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/45 border-t-white" />
            Casting guess...
          </>
        ) : (
          children
        )}
      </span>
    </button>
  );
}

function subscribeToVoteStorage(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);

  return () => {
    window.removeEventListener("storage", onStoreChange);
  };
}

function getVoteStorageSnapshot() {
  return window.localStorage.getItem("gender-reveal-voted") === "true";
}

function getServerVoteStorageSnapshot() {
  return false;
}
