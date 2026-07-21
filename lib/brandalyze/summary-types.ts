// Local replacements for the types ExportSummary imported from the (now cut)
// lib/db/evaluation module. Same shapes — just no database behind them.

export interface ProfileSummary {
  platform: string;
  niche: string;
  followers: number;
  engagement_rate: number;
  handle: string | null;
  geography: string;
}

export interface BrandSummary {
  name: string | null;
  handle: string | null;
  url: string | null;
}

/** Brand info captured from the offer form and held in Brandalyze state. */
export interface BrandInfo {
  name?: string;
  url?: string;
  handle?: string;
}
