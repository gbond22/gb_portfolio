import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { PostCard } from "@/components/blog/PostCard";
import { getAllPostsMeta } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Essays and notes on finance, data science, and building.",
};

export default function BlogIndexPage() {
  const posts = getAllPostsMeta();

  return (
    <Section
      eyebrow="Writing"
      title="Blog"
      intro="Essays and notes on finance, data science, and whatever I'm building."
      className="pt-24"
    >
      {posts.length === 0 ? (
        <p className="text-ink-500">
          No posts yet. Add an <code>.mdx</code> file to{" "}
          <code>content/posts/</code>.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </Section>
  );
}
