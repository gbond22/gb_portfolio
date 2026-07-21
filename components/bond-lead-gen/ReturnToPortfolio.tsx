import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/**
 * Floating "Return to portfolio" button (same cross-site convention as the
 * other embedded exhibits). Gold pill so it reads as a portfolio affordance
 * rather than part of the Bond Lead Gen design. Full document load back to the
 * portfolio's Projects section (crosses route groups).
 */
export function ReturnToPortfolio() {
  return (
    <Link
      href="/#projects"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#C9A24B] px-5 py-3 text-sm font-semibold text-[#1A1A2E] shadow-lg ring-1 ring-black/10 transition-colors hover:bg-[#b8922f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden />
      Return to portfolio
    </Link>
  );
}
