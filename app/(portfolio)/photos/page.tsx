import type { Metadata } from "next";
import { StubSection } from "@/components/ui/StubSection";

export const metadata: Metadata = {
  title: "Photos",
  description: "Photo album — coming soon.",
};

// TODO: Build out the photo album.
// Suggested approach (mirrors the projects pattern):
//   1. Create content/photos.ts exporting an array of { id, src, alt, caption }.
//   2. Drop images in /public/images/photos/.
//   3. Build a components/photos/PhotoGrid.tsx (masonry or aspect-ratio grid)
//      and render it here instead of <StubSection />.
export default function PhotosPage() {
  return (
    <StubSection
      eyebrow="Gallery"
      title="Photo Album"
      description="A place for photography and visual work."
      todos={[
        "Create content/photos.ts with your image list (src, alt, caption).",
        "Add images to /public/images/photos/.",
        "Build components/photos/PhotoGrid.tsx and render it here.",
      ]}
    />
  );
}
