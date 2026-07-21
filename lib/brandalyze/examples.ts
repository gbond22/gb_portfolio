import type {
  CreatorProfileInput,
  DecisionStatus,
} from "@/lib/validation/schemas";
import { DEFAULT_OFFER_VALUES, type OfferFormValues } from "./form";

/**
 * One-click example scenarios for the evaluate step. Each carries BOTH a
 * profile and an offer so it reliably produces its decision regardless of what
 * the visitor entered. The page loads the profile into context, fills the offer
 * form, and runs the engine; the test suite asserts each `expected` decision
 * via the shared buildScoringInput(). So these examples double as engine tests.
 */
export interface BrandalyzeExample {
  id: string;
  label: string;
  description: string;
  expected: DecisionStatus;
  profile: CreatorProfileInput;
  offer: OfferFormValues;
}

const BASE_PROFILE: CreatorProfileInput = {
  platform: "instagram",
  niche: "beauty",
  followers: 55000,
  engagement_rate: 0.041,
  avg_views: 18000,
  geography: "US",
  handle: "creatorhandle",
};

export const EXAMPLES: BrandalyzeExample[] = [
  {
    id: "glowlab",
    label: "GlowLab",
    description:
      "A near-market reel offer from a brand not in the signal database — decent but worth negotiating.",
    expected: "NEGOTIATE",
    profile: BASE_PROFILE,
    offer: {
      ...DEFAULT_OFFER_VALUES,
      brand_name: "GlowLab",
      brand_url: "",
      compensation_amount: 950,
      compensation_type: "flat_fee",
      deliverables: [{ type: "reel", quantity: 1 }],
      usage_scope: "organic_only",
      usage_duration_months: 3,
      is_exclusive: false,
      payment_timing: "net_30",
    },
  },
  {
    id: "scam",
    label: "Scam-like",
    description:
      "Unknown brand, no payment terms, broad paid-usage rights for 18 months, suspiciously high pay — force-declined.",
    expected: "DECLINE",
    profile: BASE_PROFILE,
    offer: {
      ...DEFAULT_OFFER_VALUES,
      brand_name: "QuickCash Collective",
      brand_url: "",
      compensation_amount: 25000,
      compensation_type: "flat_fee",
      deliverables: [{ type: "reel", quantity: 1 }],
      usage_scope: "broad",
      usage_duration_months: 18,
      is_exclusive: false,
      payment_timing: "unknown",
    },
  },
  {
    id: "incomplete",
    label: "Incomplete (missing usage rights)",
    description:
      "Compensation and deliverables provided, but usage rights are unspecified — the engine asks for more info.",
    expected: "NEED_MORE_INFO",
    profile: BASE_PROFILE,
    offer: {
      ...DEFAULT_OFFER_VALUES,
      brand_name: "Halcyon Skincare",
      brand_url: "",
      compensation_amount: 1200,
      compensation_type: "flat_fee",
      deliverables: [{ type: "reel", quantity: 1 }],
      usage_scope: "unspecified",
      is_exclusive: false,
      payment_timing: "net_30",
    },
  },
];
