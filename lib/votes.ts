import { getSupabaseClient, SupabaseConfigError } from "@/lib/supabase";
import { percentage, type Gender } from "@/lib/utils";

export type VoteRecord = {
  id: string;
  name: string | null;
  guess: Gender;
  created_at: string;
};

export type VoteResults =
  | {
      ok: true;
      counts: {
        boy: number;
        girl: number;
        total: number;
      };
      percentages: {
        boy: number;
        girl: number;
      };
      recentVotes: VoteRecord[];
    }
  | {
      ok: false;
      message: string;
    };

export async function createVote(input: {
  name: string;
  guess: Gender;
  userAgent: string | null;
  ipHash: string | null;
}): Promise<{ ok: true } | { ok: false; message: string }> {
  try {
    const supabase = getSupabaseClient();
    const { error } = await supabase.from("gender_votes").insert({
      name: input.name,
      guess: input.guess,
      user_agent: input.userAgent,
      ip_hash: input.ipHash
    });

    if (error) {
      return {
        ok: false,
        message:
          "We could not save your guess right now. Please try again in a moment."
      };
    }

    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      message:
        error instanceof SupabaseConfigError
          ? error.message
          : "Something went wrong while saving your guess. Please try again."
    };
  }
}

export async function getVoteResults(): Promise<VoteResults> {
  try {
    const supabase = getSupabaseClient();

    const [boyResult, girlResult, totalResult, recentResult] = await Promise.all([
      supabase
        .from("gender_votes")
        .select("id", { count: "exact", head: true })
        .eq("guess", "boy"),
      supabase
        .from("gender_votes")
        .select("id", { count: "exact", head: true })
        .eq("guess", "girl"),
      supabase.from("gender_votes").select("id", { count: "exact", head: true }),
      supabase
        .from("gender_votes")
        .select("id,name,guess,created_at")
        .order("created_at", { ascending: false })
        .limit(12)
    ]);

    const firstError =
      boyResult.error || girlResult.error || totalResult.error || recentResult.error;

    if (firstError) {
      return {
        ok: false,
        message:
          "We could not load the vote totals right now. Please refresh in a moment."
      };
    }

    const boy = boyResult.count ?? 0;
    const girl = girlResult.count ?? 0;
    const total = totalResult.count ?? boy + girl;

    return {
      ok: true,
      counts: {
        boy,
        girl,
        total
      },
      percentages: {
        boy: percentage(boy, total),
        girl: percentage(girl, total)
      },
      recentVotes: (recentResult.data ?? []) as VoteRecord[]
    };
  } catch (error) {
    return {
      ok: false,
      message:
        error instanceof SupabaseConfigError
          ? error.message
          : "Something went wrong while loading the votes."
    };
  }
}
