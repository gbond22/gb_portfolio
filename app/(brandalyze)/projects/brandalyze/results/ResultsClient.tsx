"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { BarChart3, MessageCircle } from "lucide-react";
import { ScoreCard } from "@/components/evaluation/ScoreCard";
import { RiskFlags } from "@/components/evaluation/RiskFlags";
import { FitSummary } from "@/components/evaluation/FitSummary";
import { NegotiationPoints } from "@/components/evaluation/NegotiationPoints";
import { ReasoningTrace } from "@/components/evaluation/ReasoningTrace";
import { FollowUpChat } from "@/components/chat/FollowUpChat";
import { ExportSummary } from "@/components/evaluation/ExportSummary";
import { Button } from "@/components/ui/button";
import type {
  ProfileSummary,
  BrandSummary,
} from "@/lib/brandalyze/summary-types";
import { useBrandalyze } from "../state";

const EVALUATE_HREF = "/projects/brandalyze/evaluate";

export function ResultsClient() {
  const router = useRouter();
  const { hydrated, result, profile, brand, evaluatedAt } = useBrandalyze();

  // Once hydrated, if there's no result (direct link / cleared state) → restart.
  useEffect(() => {
    if (hydrated && (!result || !profile)) {
      router.replace("/projects/brandalyze/profile");
    }
  }, [hydrated, result, profile, router]);

  // Don't render anything until hydration decides (avoids an empty-state flash).
  if (!hydrated) return null;

  if (!result || !profile) {
    return (
      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-[#D4D0CA] bg-[#F5F0EB] px-8 py-16 text-center">
          <p className="text-lg font-semibold text-[#1A1A2E]">
            No evaluation yet
          </p>
          <p className="text-sm text-[#999999]">
            Start from your profile to evaluate an offer.
          </p>
          <Link
            href="/projects/brandalyze/profile"
            className="text-sm text-[#1B6B6D] hover:underline"
          >
            ← Start over
          </Link>
        </div>
      </main>
    );
  }

  const profileSummary: ProfileSummary = {
    platform: profile.platform,
    niche: profile.niche,
    followers: profile.followers,
    engagement_rate: profile.engagement_rate,
    handle: profile.handle ?? null,
    geography: profile.geography,
  };
  const brandSummary: BrandSummary = {
    name: brand?.name ?? null,
    handle: brand?.handle ?? null,
    url: brand?.url ?? null,
  };
  const evaluationDate = evaluatedAt ?? new Date().toISOString();

  return (
    <main className="mx-auto max-w-5xl px-6 py-10 space-y-10">
      {/* Top navigation row */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <Link
          href={EVALUATE_HREF}
          className="inline-flex items-center gap-1 text-sm text-[#1B6B6D] hover:underline"
        >
          ← Back
        </Link>
        <div className="flex items-center gap-3">
          <ExportSummary
            result={result}
            profile={profileSummary}
            brand={brandSummary}
            evaluationDate={evaluationDate}
          />
          <Link href={EVALUATE_HREF}>
            <Button className="hover:bg-[#155456]">
              Evaluate Another Offer →
            </Button>
          </Link>
        </div>
      </div>

      {/* Section header */}
      <div className="flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1B6B6D]/10 text-[#1B6B6D]">
          <BarChart3 className="h-4 w-4" />
        </div>
        <div>
          <h2 className="text-sm font-semibold text-[#1A1A2E] uppercase tracking-widest">
            Step 3 — Evaluation
          </h2>
          <p className="text-xs text-[#999999] mt-0.5">
            Score, risk flags, and market benchmarks
          </p>
        </div>
      </div>

      {/* Results */}
      <ScoreCard result={result} />
      <p className="text-xs text-[#999999] -mt-6">
        Scored by the deterministic engine — the AI never assigns scores.
      </p>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <RiskFlags result={result} />
        <FitSummary result={result} />
      </div>

      <NegotiationPoints result={result} />

      <ReasoningTrace result={result} />

      {/* Follow-up chat (disabled in this embedded, LLM-free build) */}
      <div className="pt-4 border-t border-[#D4D0CA]">
        <div className="mb-5 flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1B6B6D]/10 text-[#1B6B6D]">
            <MessageCircle className="h-4 w-4" aria-hidden />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-[#1A1A2E] uppercase tracking-widest">
              Ask a Follow-up
            </h2>
            <p className="text-xs text-[#999999] mt-0.5">
              Answers are grounded in the evaluation above
            </p>
          </div>
        </div>
        {/* evaluationId=null → renders the disabled/locked stub */}
        <FollowUpChat evaluationId={null} />
      </div>
    </main>
  );
}
