"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import type {
  CreatorProfileInput,
  EvaluationResult,
} from "@/lib/validation/schemas";
import type { BrandInfo } from "@/lib/brandalyze/summary-types";

/**
 * Client-side state that replaces the original database. The profile and the
 * evaluation result are held in React context and mirrored to sessionStorage
 * so a page refresh (or a direct link to /results) survives without a backend.
 */
export type { BrandInfo };

interface BrandalyzeState {
  /** False until sessionStorage has been read — guards must wait for this. */
  hydrated: boolean;
  profile: CreatorProfileInput | null;
  result: EvaluationResult | null;
  brand: BrandInfo | null;
  evaluatedAt: string | null;
  setProfile: (p: CreatorProfileInput) => void;
  setEvaluation: (r: EvaluationResult, brand: BrandInfo, at: string) => void;
  reset: () => void;
}

const STORAGE_KEY = "brandalyze:v1";

const Ctx = createContext<BrandalyzeState | null>(null);

interface Persisted {
  profile: CreatorProfileInput | null;
  result: EvaluationResult | null;
  brand: BrandInfo | null;
  evaluatedAt: string | null;
}

export function BrandalyzeStateProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [profile, setProfileState] = useState<CreatorProfileInput | null>(null);
  const [result, setResultState] = useState<EvaluationResult | null>(null);
  const [brand, setBrandState] = useState<BrandInfo | null>(null);
  const [evaluatedAt, setEvaluatedAt] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const hydratedRef = useRef(false);

  // Hydrate once from sessionStorage on mount.
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw) as Persisted;
        setProfileState(p.profile ?? null);
        setResultState(p.result ?? null);
        setBrandState(p.brand ?? null);
        setEvaluatedAt(p.evaluatedAt ?? null);
      }
    } catch {
      /* ignore malformed storage */
    }
    hydratedRef.current = true;
    setHydrated(true);
  }, []);

  // Persist on any change (after hydration, so we don't clobber on first paint).
  useEffect(() => {
    if (!hydratedRef.current) return;
    try {
      const data: Persisted = { profile, result, brand, evaluatedAt };
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      /* ignore quota errors */
    }
  }, [profile, result, brand, evaluatedAt]);

  const value: BrandalyzeState = {
    hydrated,
    profile,
    result,
    brand,
    evaluatedAt,
    setProfile: (p) => setProfileState(p),
    setEvaluation: (r, b, at) => {
      setResultState(r);
      setBrandState(b);
      setEvaluatedAt(at);
    },
    reset: () => {
      setProfileState(null);
      setResultState(null);
      setBrandState(null);
      setEvaluatedAt(null);
    },
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useBrandalyze(): BrandalyzeState {
  const ctx = useContext(Ctx);
  if (!ctx) {
    throw new Error("useBrandalyze must be used within BrandalyzeStateProvider");
  }
  return ctx;
}
