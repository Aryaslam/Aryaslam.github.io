import Link from "next/link";
import Image from "next/image";
import { blogPosts } from "@/features/blogs";
import styles from "./blog-article.module.css";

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
      <div className={styles.page}>
        <div className={styles.notFound}>
          <span className={styles.notFoundCode}>404</span>
          <h1 className={styles.notFoundTitle}>article not found.</h1>
          <p className={styles.notFoundText}>
            The article you are looking for does not exist or has been removed.
          </p>
          <Link href="/blogs" className={styles.footerLink}>
            Back to Writing
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.topNav}>
          <Link href="/blogs" className={styles.backLink}>
            Back to Writing
          </Link>
        </div>

        <article className={styles.article}>
          <header className={styles.header}>
            <span className={styles.date}>{post.publishedAt}</span>
            <h1 className={styles.title}>{post.title}</h1>
            <p className={styles.excerpt}>{post.excerpt}</p>
            <div className={styles.titleRule} aria-hidden="true" />
          </header>

          {post.thumbnail ? (
            <figure className={styles.media}>
              <Image
                src={post.thumbnail}
                alt={post.title}
                width={960}
                height={540}
                className={styles.image}
              />
            </figure>
          ) : null}

          <div className={styles.prose}>
            <p>
              {post.title} explores core ideas in modern web design and lightweight tooling. When
              building systems with clean separation of concerns, maintaining restraint in
              abstractions prevents unnecessary maintenance overhead.
            </p>
            <h2>Design and Architecture Principles</h2>
            <p>
              By sticking to foundational primitives, standard CSS modules, and structured content
              models, applications remain performant and easy to reason about across different
              platforms and viewports.
            </p>
            <blockquote>
              &ldquo;Simplicity is prerequisite for reliability.&rdquo;
            </blockquote>
            <p>
              This section is managed directly from the private CMS or local mock repository. Stay
              tuned for deeper technical notes and continuous updates.
            </p>
          </div>
        </article>

        <footer className={styles.articleFooter}>
          <Link href="/blogs" className={styles.footerLink}>
            View all articles
          </Link>
          <Link href="/" className={styles.footerLinkMuted}>
            Back to Home
          </Link>
        </footer>
      </div>
    </div>
  );
}
