"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import crypto from "crypto";
import { createVote } from "@/lib/votes";
import { normalizeGender, normalizeName } from "@/lib/utils";

export type VoteActionState = {
  status: "idle" | "error" | "duplicate";
  message: string;
};

export async function submitVote(
  _previousState: VoteActionState,
  formData: FormData
): Promise<VoteActionState> {
  const guess = normalizeGender(formData.get("guess"));

  if (!guess) {
    return {
      status: "error",
      message: "Please choose Team Boy or Team Girl before casting your guess."
    };
  }

  const cookieStore = await cookies();

  if (cookieStore.get("gender_reveal_voted")?.value === "true") {
    return {
      status: "duplicate",
      message: "You already guessed!"
    };
  }

  const requestHeaders = await headers();
  const userAgent = requestHeaders.get("user-agent");
  const forwardedFor = requestHeaders.get("x-forwarded-for");
  const realIp = requestHeaders.get("x-real-ip");
  const ipAddress = forwardedFor?.split(",")[0]?.trim() || realIp || null;
  const ipHash = ipAddress
    ? crypto
        .createHash("sha256")
        .update(`${ipAddress}:${process.env.IP_HASH_SALT ?? "gender-reveal"}`)
        .digest("hex")
    : null;

  const result = await createVote({
    name: normalizeName(formData.get("name")),
    guess,
    userAgent,
    ipHash
  });

  if (!result.ok) {
    return {
      status: "error",
      message: result.message
    };
  }

  cookieStore.set("gender_reveal_voted", "true", {
    httpOnly: false,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 180
  });

  redirect("/results");
}
