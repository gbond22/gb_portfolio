import { Nav } from "@/components/bond-lead-gen/Nav";
import { Hero } from "@/components/bond-lead-gen/Hero";
import { ProcessCards } from "@/components/bond-lead-gen/ProcessCards";
import { TestimonialSlider } from "@/components/bond-lead-gen/TestimonialSlider";
import { Services } from "@/components/bond-lead-gen/Services";
import { ClosingCTA } from "@/components/bond-lead-gen/ClosingCTA";
import { Footer } from "@/components/bond-lead-gen/Footer";

// Archived exhibit of the Bond Lead Gen landing page — rebuilt as componentized
// React (not copied Webflow output). Single-scroll, top to bottom.
export default function BondLeadGenPage() {
  return (
    <main className="bg-ink">
      <Nav />
      <Hero />
      <ProcessCards />
      <TestimonialSlider />
      <Services />
      <ClosingCTA />
      <Footer />
    </main>
  );
}
