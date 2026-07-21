import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Container } from "@/components/ui/Container";
import { Tag } from "@/components/ui/Tag";
import { getPost, getPostSlugs } from "@/lib/posts";
import { formatDate } from "@/lib/format";

// Pre-render every post at build time (keeps the site fully static).
export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (!getPostSlugs().includes(slug)) return {};
  const { meta } = getPost(slug);
  return { title: meta.title, description: meta.excerpt };
}

// Tailwind-styled elements for MDX content (headings, links, code, etc.).
type El<T extends keyof React.JSX.IntrinsicElements> =
  React.ComponentPropsWithoutRef<T>;

const mdxComponents = {
  h2: (p: El<"h2">) => (
    <h2 className="mt-10 font-serif text-3xl font-semibold text-forest" {...p} />
  ),
  h3: (p: El<"h3">) => (
    <h3 className="mt-8 font-serif text-2xl font-semibold text-forest" {...p} />
  ),
  p: (p: El<"p">) => <p className="mt-4 leading-relaxed text-ink" {...p} />,
  a: (p: El<"a">) => (
    <a
      className="font-medium text-brass-600 underline underline-offset-2 hover:text-forest"
      {...p}
    />
  ),
  ul: (p: El<"ul">) => (
    <ul className="mt-4 list-disc space-y-1 pl-6 text-ink" {...p} />
  ),
  ol: (p: El<"ol">) => (
    <ol className="mt-4 list-decimal space-y-1 pl-6 text-ink" {...p} />
  ),
  blockquote: (p: El<"blockquote">) => (
    <blockquote
      className="mt-6 border-l-4 border-brass/60 bg-cream-100 px-5 py-3 italic text-ink-500"
      {...p}
    />
  ),
  code: (p: El<"code">) => (
    <code
      className="rounded bg-forest/10 px-1.5 py-0.5 font-mono text-sm text-forest"
      {...p}
    />
  ),
  pre: (p: El<"pre">) => (
    <pre
      className="mt-6 overflow-x-auto rounded-lg bg-forest-800 p-4 text-sm text-cream [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-cream"
      {...p}
    />
  ),
};

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!getPostSlugs().includes(slug)) notFound();

  const { meta, content } = getPost(slug);

  return (
    <article className="py-20">
      <Container className="max-w-3xl">
        <Link
          href="/blog"
          className="text-sm font-medium text-brass-600 hover:underline"
        >
          ← Back to blog
        </Link>

        <header className="mt-6 border-b border-cream-200 pb-8">
          {meta.date && (
            <time
              dateTime={meta.date}
              className="text-xs font-medium uppercase tracking-widest text-brass-600"
            >
              {formatDate(meta.date)}
            </time>
          )}
          <h1 className="mt-2 font-serif text-4xl font-semibold text-forest sm:text-5xl">
            {meta.title}
          </h1>
          {meta.tags && meta.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {meta.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
          )}
        </header>

        <div className="mt-8">
          <MDXRemote source={content} components={mdxComponents} />
        </div>
      </Container>
    </article>
  );
}
