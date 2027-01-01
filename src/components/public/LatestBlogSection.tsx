import Link from "next/link";
import Image from "next/image";
import styles from "./LatestBlog.module.css";
import { blogPosts } from "@/features/blogs";
import type { BlogPost } from "@/features/blogs";

const DEFAULT_THUMBNAIL =
  "https://lh3.googleusercontent.com/aida/ALJJyrBvhnx8TqcKt1ziFfp6ErzeDLOn5mdS0eDecKENoiFGiq2TpvAot-_yDu6et_O33nsXRC6BddIyUWf_3T6DrxBVw81kd-Xi0etAjykRUVq5bPexgwvGS6kF40mcRkMLEctKZCL5QtnzZK9t4zvEPCu4zEL_VOKMn3L81ogMiJdKSUZgAG1X35mbhIjv29jkCk9rTv48Gt0VlfSS_Kt5NG-zdCL1kTVWv4fTPGVGVmDkaQ_pReQbR9M4OQ";

interface LatestBlogSectionProps {
  posts?: BlogPost[];
}

export default function LatestBlogSection({ posts: postList = blogPosts }: LatestBlogSectionProps) {
  const published = postList.filter((post) => post.status === "published").slice(0, 2);

  return (
    <section id="blog" aria-labelledby="blog-heading" className={styles.section}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h2 id="blog-heading" className={styles.heading}>
            notes &amp; writing.
          </h2>
          <Link href="/blogs" className={styles.viewAll}>
            View all articles
          </Link>
        </header>

        {published.length === 0 ? (
          <div className={styles.emptyState}>
            <p>No published articles yet.</p>
          </div>
        ) : (
          <div className={styles.list}>
            {published.map((post) => (
              <article key={post.id} className={styles.row}>
                <div className={styles.dateCol}>
                  <span className={styles.date}>{post.publishedAt}</span>
                </div>

                <div className={styles.bodyCol}>
                  <h3 className={styles.title}>
                    <Link href={`/blogs/${post.slug}`} className={styles.titleLink}>
                      {post.title}
                    </Link>
                  </h3>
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
    </section>
  );
}
