import type { Metadata } from "next";
import { StubSection } from "@/components/ui/StubSection";

export const metadata: Metadata = {
  title: "Reading",
  description: "Reading list / Goodreads — coming soon.",
};

// TODO: Build out the reading list.
// Suggested approach:
//   1. Create content/reading.ts exporting an array of
//      { title, author, status: "reading" | "read" | "want", rating?, link? }.
//      (You can export your Goodreads library to CSV and hand-curate from it —
//       Goodreads has no stable public API, so keep this file-driven.)
//   2. Build components/reading/BookList.tsx and render it here.
export default function ReadingPage() {
  return (
    <StubSection
      eyebrow="Bookshelf"
      title="Reading List"
      description="Books I'm reading, have read, and want to read."
      todos={[
        "Create content/reading.ts with your books (title, author, status, rating).",
        "Optionally export your Goodreads library to CSV and curate from it.",
        "Build components/reading/BookList.tsx and render it here.",
      ]}
    />
  );
}
