import Link from "next/link";
import type { PostMeta } from "@/lib/types";
import { Tag } from "../ui/Tag";
import { formatDate } from "@/lib/format";

/** A blog post preview shown on the blog index. */
export function PostCard({ post }: { post: PostMeta }) {
  return (
    <article className="rounded-xl border border-cream-200 bg-cream-100 p-6 transition-all hover:-translate-y-1 hover:border-brass/60 hover:shadow-lg">
      <Link href={`/blog/${post.slug}`} className="block">
        {post.date && (
          <time
            dateTime={post.date}
            className="text-xs font-medium uppercase tracking-widest text-brass-600"
          >
            {formatDate(post.date)}
          </time>
        )}
        <h3 className="mt-2 font-serif text-2xl font-semibold text-forest">
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="mt-3 text-sm leading-relaxed text-ink-500">
            {post.excerpt}
          </p>
        )}
      </Link>

      {post.tags && post.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      )}
    </article>
  );
}
