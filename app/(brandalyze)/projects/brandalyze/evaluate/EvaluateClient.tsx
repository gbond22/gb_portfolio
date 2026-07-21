"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { FileText } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { OfferInputForm } from "@/components/forms/OfferInputForm";
import { runScoringEngine } from "@/lib/scoring/engine";
import {
  buildScoringInput,
  brandInfoFromOffer,
  type OfferFormValues,
} from "@/lib/brandalyze/form";
import type { BrandalyzeExample } from "@/lib/brandalyze/examples";
import type { CreatorProfileInput } from "@/lib/validation/schemas";
import { useBrandalyze } from "../state";

const PHASES = [
  "Parsing offer...",
  "Looking up benchmarks...",
  "Computing score...",
];
const PHASE_DURATION_MS = 1000;
const TOTAL_DELAY_MS = PHASES.length * PHASE_DURATION_MS;

export function EvaluateClient() {
  const router = useRouter();
  const { hydrated, profile, setProfile, setEvaluation } = useBrandalyze();

  const [loading, setLoading] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Once hydrated, if there's still no profile (direct link / cleared state) → step 1.
  useEffect(() => {
    if (hydrated && !profile) router.replace("/projects/brandalyze/profile");
  }, [hydrated, profile, router]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  // Run the deterministic engine, store the result, then play the loading
  // animation and advance to the results page.
  function runAndGo(useProfile: CreatorProfileInput, offer: OfferFormValues) {
    const result = runScoringEngine(buildScoringInput(useProfile, offer));
    setEvaluation(result, brandInfoFromOffer(offer), new Date().toISOString());

    setPhaseIndex(0);
    setLoading(true);
    let idx = 0;
    intervalRef.current = setInterval(() => {
      idx += 1;
      if (idx < PHASES.length) setPhaseIndex(idx);
      else clearInterval(intervalRef.current!);
    }, PHASE_DURATION_MS);

    timeoutRef.current = setTimeout(() => {
      router.push("/projects/brandalyze/results");
    }, TOTAL_DELAY_MS);
  }

  function handleSubmitOffer(offer: OfferFormValues) {
    if (!profile) return;
    runAndGo(profile, offer);
  }

  function handleLoadExample(example: BrandalyzeExample) {
    // Examples carry their own profile so they reliably produce their decision.
    setProfile(example.profile);
    runAndGo(example.profile, example.offer);
  }

  // Avoid a flash of the form before hydration decides whether to redirect.
  if (!hydrated || !profile) return null;

  if (loading) {
    return (
      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="flex flex-col items-center justify-center gap-8 rounded-2xl border border-[#D4D0CA] bg-[#F5F0EB] px-8 py-20">
          <div className="relative flex h-16 w-16 items-center justify-center">
            <div className="absolute inset-0 animate-spin rounded-full border-4 border-[#D4D0CA] border-t-[#1B6B6D]" />
            <div className="h-6 w-6 rounded-full bg-[#1B6B6D]/10" />
          </div>
          <div className="text-center space-y-2">
            <p className="text-base font-semibold text-[#1A1A2E] transition-all duration-300">
              {PHASES[phaseIndex]}
            </p>
            <div className="flex items-center justify-center gap-2 pt-1">
              {PHASES.map((_, i) => (
                <div
                  key={i}
                  className={[
                    "h-1.5 rounded-full transition-all duration-500",
                    i <= phaseIndex ? "w-6 bg-[#1B6B6D]" : "w-1.5 bg-[#D4D0CA]",
                  ].join(" ")}
                />
              ))}
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-10 space-y-6">
      <Link
        href="/projects/brandalyze/profile"
        className="inline-flex items-center gap-1 text-sm text-[#1B6B6D] hover:underline"
      >
        ← Back to Profile
      </Link>

      <div className="flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1B6B6D]/10 text-[#1B6B6D]">
          <FileText className="h-4 w-4" />
        </div>
        <div>
          <h2 className="text-sm font-semibold text-[#1A1A2E] uppercase tracking-widest">
            Step 2 — Offer Details
          </h2>
          <p className="text-xs text-[#999999] mt-0.5">
            Enter the deal terms, or load an example
          </p>
        </div>
      </div>

      <OfferInputForm
        onSubmitOffer={handleSubmitOffer}
        onLoadExample={handleLoadExample}
      />
    </main>
  );
}
