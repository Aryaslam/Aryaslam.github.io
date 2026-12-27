import Link from "next/link";
import { blogPosts } from "@/features/blogs";

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div style={{ paddingInline: "var(--page-margin)", paddingBlock: "80px", maxWidth: "800px", marginInline: "auto", textAlign: "center" }}>
        <h1 style={{ fontFamily: "var(--font-headline)", fontSize: "34px", marginBottom: "16px", color: "var(--on-surface)" }}>
          Article Not Found
        </h1>
        <p style={{ fontFamily: "var(--font-body)", color: "var(--on-surface-variant)", marginBottom: "32px" }}>
          The article you are looking for does not exist or has been removed.
        </p>
        <Link href="/blogs" style={{ fontFamily: "var(--font-label)", color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
          ← Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <main style={{ paddingInline: "var(--page-margin)", paddingBlock: "64px", maxWidth: "800px", marginInline: "auto" }}>
      <div style={{ marginBottom: "32px" }}>
        <Link href="/blogs" style={{ fontFamily: "var(--font-label)", fontSize: "14px", color: "var(--on-surface-variant)", textDecoration: "none" }}>
          ← Back to Blog
        </Link>
      </div>

      <article>
        <header style={{ marginBottom: "32px" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "var(--primary)" }}>{post.publishedAt}</span>
          <h1 style={{ fontFamily: "var(--font-headline)", fontWeight: 700, fontSize: "38px", lineHeight: "46px", color: "var(--on-surface)", margin: "12px 0 16px 0" }}>
            {post.title}
          </h1>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "18px", lineHeight: "28px", color: "var(--on-surface-variant)" }}>
            {post.excerpt}
          </p>
        </header>

        <div style={{ borderTop: "2px solid var(--outline-variant)", paddingTop: "32px", fontFamily: "var(--font-body)", fontSize: "16px", lineHeight: "28px", color: "var(--on-surface)", display: "flex", flexDirection: "column", gap: "20px" }}>
          <p>
            {post.title} explores core ideas in modern web design and lightweight tooling. When building systems with clean separation of concerns, maintaining restraint in abstractions prevents unnecessary maintenance overhead.
          </p>
          <h2 style={{ fontFamily: "var(--font-headline)", fontSize: "24px", fontWeight: 600, color: "var(--on-surface)", marginTop: "16px" }}>
            Design and Architecture Principles
          </h2>
          <p>
            By sticking to foundational primitives, standard CSS modules, and structured content models, applications remain performant and easy to reason about across different platforms and viewports.
          </p>
          <blockquote style={{ borderLeft: "4px solid var(--primary)", margin: "16px 0", paddingLeft: "16px", fontStyle: "italic", color: "var(--on-surface-variant)" }}>
            &ldquo;Simplicity is prerequisite for reliability.&rdquo;
          </blockquote>
          <p>
            This section is managed directly from the private CMS or local mock repository. Stay tuned for deeper technical notes and continuous updates.
          </p>
        </div>
      </article>

      <div style={{ marginTop: "64px", borderTop: "2px solid var(--outline-variant)", paddingTop: "24px" }}>
        <Link href="/blogs" style={{ fontFamily: "var(--font-label)", fontSize: "14px", color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
          ← View all articles
        </Link>
      </div>
    </main>
  );
}
