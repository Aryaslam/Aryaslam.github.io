"use client";

import Link from "next/link";
import { blogPosts } from "@/features/blogs";
import type { BlogPost } from "@/features/blogs";

interface BlogListingProps {
  posts?: BlogPost[];
}

export default function BlogListingPage({ posts: postList = blogPosts }: BlogListingProps) {
  const published = postList.filter((p) => p.status === "published");

  return (
    <div style={{ paddingInline: "var(--page-margin)", paddingBlock: "64px", maxWidth: "1152px", marginInline: "auto" }}>
      <h1 style={{ fontFamily: "var(--font-headline)", fontWeight: 700, fontSize: "34px", lineHeight: "42px", color: "var(--on-surface)", marginBottom: "32px" }}>
        Blog
      </h1>
      <p style={{ fontFamily: "var(--font-body)", fontSize: "16px", color: "var(--on-surface-variant)", marginBottom: "48px" }}>
        Notes on developer tooling, typography, and lightweight system architecture.
      </p>

      {published.length === 0 ? (
        <p style={{ color: "var(--on-surface-variant)" }}>No published articles yet.</p>
      ) : (
        <div style={{ display: "grid", gap: "24px", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))" }}>
          {published.map((post) => (
            <article key={post.id} style={{ border: "2px solid var(--outline-variant)", borderRadius: "var(--radius-default)", padding: "20px", background: "var(--surface-container-lowest)", display: "flex", flexDirection: "column", gap: "12px" }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--primary)" }}>{post.publishedAt}</span>
              <h2 style={{ fontFamily: "var(--font-headline)", fontWeight: 600, fontSize: "20px", lineHeight: "28px", margin: 0 }}>
                <Link href={`/blogs/${post.slug}`} style={{ color: "var(--on-surface)", textDecoration: "none" }}>
                  {post.title}
                </Link>
              </h2>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "14px", lineHeight: "22px", color: "var(--on-surface-variant)", margin: 0 }}>
                {post.excerpt}
              </p>
              <div style={{ marginTop: "auto", paddingTop: "8px" }}>
                <Link href={`/blogs/${post.slug}`} style={{ fontFamily: "var(--font-label)", fontSize: "14px", fontWeight: 500, color: "var(--primary)", textDecoration: "underline" }}>
                  Read article →
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
