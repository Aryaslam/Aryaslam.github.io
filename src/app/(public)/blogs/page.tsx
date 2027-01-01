import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { blogPosts } from "@/features/blogs";
import styles from "./blogs.module.css";

const DEFAULT_THUMBNAIL =
  "https://lh3.googleusercontent.com/aida/ALJJyrBvhnx8TqcKt1ziFfp6ErzeDLOn5mdS0eDecKENoiFGiq2TpvAot-_yDu6et_O33nsXRC6BddIyUWf_3T6DrxBVw81kd-Xi0etAjykRUVq5bPexgwvGS6kF40mcRkMLEctKZCL5QtnzZK9t4zvEPCu4zEL_VOKMn3L81ogMiJdKSUZgAG1X35mbhIjv29jkCk9rTv48Gt0VlfSS_Kt5NG-zdCL1kTVWv4fTPGVGVmDkaQ_pReQbR9M4OQ";

export const metadata: Metadata = {
  title: "Writing — Arya",
  description: "Notes on developer tooling, typography, and lightweight system architecture.",
};

export default function BlogListingPage() {
  const published = blogPosts.filter((p) => p.status === "published");
  const countLabel = String(published.length).padStart(2, "0");

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <header className={styles.masthead}>
          <h1 className={styles.heading}>writing.</h1>
          <div className={styles.mastheadMeta}>
            <p className={styles.subtitle}>
              Notes on developer tooling, typography, and lightweight system architecture.
            </p>
            <span className={styles.count}>
              {countLabel} {published.length === 1 ? "ARTICLE" : "ARTICLES"} PUBLISHED
            </span>
          </div>
        </header>

        {published.length === 0 ? (
          <div className={styles.emptyState}>
            <p className={styles.emptyTitle}>No published articles yet.</p>
            <p className={styles.emptyText}>Check back soon for new notes and technical essays.</p>
            <Link href="/" className={styles.returnLink}>
              Back to Home
            </Link>
          </div>
        ) : (
          <div className={styles.list}>
            {published.map((post) => (
              <article key={post.id} className={styles.row}>
                <div className={styles.dateCol}>
                  <span className={styles.date}>{post.publishedAt}</span>
                </div>

                <div className={styles.bodyCol}>
                  <h2 className={styles.title}>
                    <Link href={`/blogs/${post.slug}`} className={styles.titleLink}>
                      {post.title}
                    </Link>
                  </h2>
                  <p className={styles.excerpt}>{post.excerpt}</p>
                  <Link href={`/blogs/${post.slug}`} className={styles.readLink}>
                    Read article
                  </Link>
                </div>

                <Link
                  href={`/blogs/${post.slug}`}
                  className={styles.thumbnailLink}
                  aria-label={`Read ${post.title}`}
                >
                  <Image
                    src={post.thumbnail || DEFAULT_THUMBNAIL}
                    alt={post.title}
                    width={400}
                    height={250}
                    className={styles.image}
                  />
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
