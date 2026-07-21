import type { Metadata } from "next";
import { EvaluateShell } from "@/components/layout/EvaluateShell";
import { ResultsClient } from "./ResultsClient";

export const metadata: Metadata = {
  title: "Evaluation Results — Brandalyze",
};

export default function ResultsPage() {
  return (
    <EvaluateShell>
      <ResultsClient />
    </EvaluateShell>
  );
}
