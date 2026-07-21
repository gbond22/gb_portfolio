import { z } from "zod";
import {
  ParsedOfferSchema,
  type ParsedOffer,
  type CreatorProfileInput,
} from "@/lib/validation/schemas";
import type { ScoringInput } from "@/lib/scoring/engine";
import type { BrandInfo } from "@/lib/brandalyze/summary-types";

/**
 * Structured OFFER form for the embedded Brandalyze evaluate step.
 *
 * The full product used a local LLM (Ollama) to parse pasted offer text into a
 * ParsedOffer. This client-side build skips the LLM: the user enters structured
 * offer fields, we build a ParsedOffer, validate it with the existing Zod
 * schema, combine it with the profile from context, and run the deterministic
 * engine. The profile fields live on the previous step, so this form is
 * offer-only.
 */

export const DELIVERABLE_TYPES = [
  "reel",
  "post",
  "story",
  "video",
  "tiktok",
  "ugc",
  "livestream",
  "other",
] as const;

// "unspecified" maps to a null usage_rights so the required-fields gate can
// trigger NEED_MORE_INFO — mirroring an incomplete offer.
export const USAGE_SCOPES = [
  "unspecified",
  "none",
  "organic_only",
  "paid_ads",
  "whitelisting",
  "broad",
] as const;

export const COMPENSATION_TYPES = [
  "flat_fee",
  "revenue_share",
  "gifted",
  "affiliate",
  "mixed",
] as const;

export const PAYMENT_TIMINGS = [
  "upfront",
  "net_30",
  "net_60",
  "on_completion",
  "unknown",
] as const;

export const OfferFormSchema = z.object({
  brand_name: z.string().trim().min(1, "Brand name is required"),
  brand_url: z.string().trim().optional(),
  brand_handle: z.string().trim().optional(),
  compensation_amount: z.number({ error: "Enter an amount." }).min(0),
  compensation_type: z.enum(COMPENSATION_TYPES),
  deliverables: z
    .array(
      z.object({
        type: z.enum(DELIVERABLE_TYPES),
        quantity: z.number().int().min(1),
      }),
    )
    .min(1, "Add at least one deliverable"),
  usage_scope: z.enum(USAGE_SCOPES),
  usage_duration_months: z.number().int().min(0).optional(),
  is_exclusive: z.boolean(),
  exclusivity_duration_months: z.number().int().min(0).optional(),
  payment_timing: z.enum(PAYMENT_TIMINGS),
});

export type OfferFormValues = z.infer<typeof OfferFormSchema>;

export const DEFAULT_OFFER_VALUES: OfferFormValues = {
  brand_name: "",
  brand_url: "",
  brand_handle: "",
  compensation_amount: 1000,
  compensation_type: "flat_fee",
  deliverables: [{ type: "reel", quantity: 1 }],
  usage_scope: "organic_only",
  usage_duration_months: 3,
  is_exclusive: false,
  exclusivity_duration_months: undefined,
  payment_timing: "net_30",
};

/** Brand info extracted from the offer form (for display / export). */
export function brandInfoFromOffer(v: OfferFormValues): BrandInfo {
  return {
    name: v.brand_name?.trim() || undefined,
    url: v.brand_url?.trim() || undefined,
    handle: v.brand_handle?.trim() || undefined,
  };
}

/** Build a validated ParsedOffer from offer form values. */
export function buildParsedOffer(v: OfferFormValues): ParsedOffer {
  return ParsedOfferSchema.parse({
    compensation: {
      amount: v.compensation_amount,
      currency: "USD",
      type: v.compensation_type,
    },
    deliverables: v.deliverables.map((d) => ({
      type: d.type,
      quantity: d.quantity,
    })),
    usage_rights:
      v.usage_scope === "unspecified"
        ? null
        : { scope: v.usage_scope, duration_months: v.usage_duration_months },
    exclusivity: {
      is_exclusive: v.is_exclusive,
      duration_months: v.is_exclusive
        ? v.exclusivity_duration_months
        : undefined,
    },
    payment_timing: v.payment_timing,
    brand_name: v.brand_name,
  });
}

/**
 * Combine a profile (from the profile step) with offer form values into the
 * engine's ScoringInput. Shared by the UI and the test suite so the examples
 * provably exercise the same path.
 */
export function buildScoringInput(
  profile: CreatorProfileInput,
  v: OfferFormValues,
): ScoringInput {
  return {
    parsedOffer: buildParsedOffer(v),
    profile,
    brandUrl: v.brand_url?.trim() ? v.brand_url.trim() : undefined,
    brandHandle: v.brand_handle?.trim() ? v.brand_handle.trim() : undefined,
  };
}
