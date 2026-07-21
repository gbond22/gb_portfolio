import type { Metadata } from "next";
import { EvaluateShell } from "@/components/layout/EvaluateShell";
import { EvaluateClient } from "./EvaluateClient";

export const metadata: Metadata = {
  title: "Offer Details — Brandalyze",
};

export default function EvaluatePage() {
  return (
    <EvaluateShell>
      <EvaluateClient />
    </EvaluateShell>
  );
}
