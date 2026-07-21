import { BookACallButton } from "./BookACallButton";
import { ArchiveBadge } from "./ArchiveBadge";
import { IMG } from "./content";

/** Hero: styled headline, subtext, self-hosted VSL video, archived CTA. */
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink px-6 pt-24 pb-16 sm:pt-28">
      {/* Radial green glow (from the original .section-16 background-image) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_farthest-side_at_50%_70%,#219c6f38,transparent)]"
      />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
        <h1 className="font-[family-name:var(--font-jost)] text-4xl font-bold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
          We <span>Find New </span>
          <span className="[text-shadow:0_0_7px_#fff]">Dream Customers</span>
          <span> for</span> Tech Companies
        </h1>

        <p className="mt-6 text-xl font-medium text-white/90 sm:text-2xl">
          Sign up and get your first 5 calls on us!
        </p>

        {/* VSL video — responsive 16:9, click-to-play from the poster */}
        <div className="mt-10 w-full">
          <div className="mx-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl">
            <video
              className="aspect-video h-auto w-full"
              controls
              preload="metadata"
              poster={`${IMG}/vsl-thumbnail.jpg`}
            >
              <source src={`${IMG}/vsl.mp4`} type="video/mp4" />
              Your browser can’t play this video.{" "}
              <a href={`${IMG}/vsl.mp4`} className="underline">
                Download it instead
              </a>
              .
            </video>
          </div>
        </div>

        {/* Archived CTA */}
        <div className="mt-10 flex flex-col items-center gap-3">
          <BookACallButton variant="primary" />
          <ArchiveBadge variant="pill" />
        </div>
      </div>
    </section>
  );
}
