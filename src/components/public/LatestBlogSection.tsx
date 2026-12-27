"use client";

import Link from "next/link";
import Image from "next/image";
import styles from "./LatestBlog.module.css";
import { blogPosts } from "@/features/blogs";
import type { BlogPost } from "@/features/blogs";

interface LatestBlogSectionProps {
  posts?: BlogPost[];
}

const LatestBlogSection: React.FC<LatestBlogSectionProps> = ({ posts: postList = blogPosts }) => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.heading}>Latest from the Blog</h2>

        <div className={styles.grid}>
          {postList
            .filter((post) => post.status === "published")
            .slice(0, 2)
            .map((post) => (
              <article key={post.id} className={styles.article}>
                <div className={styles.thumbnail}>
                  <Image
                    src={post.thumbnail || "https://lh3.googleusercontent.com/aida/ALJJyrBvhnx8TqcKt1ziFfp6ErzeDLOn5mdS0eDecKENoiFGiq2TpvAot-_yDu6et_O33nsXRC6BddIyUWf_3T6DrxBVw81kd-Xi0etAjykRUVq5bPexgwvGS6kF40mcRkMLEctKZCL5QtnzZK9t4zvEPCu4zEL_VOKMn3L81ogMiJdKSUZgAG1X35mbhIjv29jkCk9rTv48Gt0VlfSS_Kt5NG-zdCL1kTVWv4fTPGVGVmDkaQ_pReQbR9M4OQ"}
                    alt={post.title}
                    width={400}
                    height={250}
                    className={styles.image}
                  />
                </div>
                <div className={styles.content}>
                  <span className={styles.date}>{post.publishedAt}</span>
                  <h3 className={styles.title}>
                    <Link href={`/blogs/${post.slug}`} className={styles.link}>
                      {post.title}
                    </Link>
                  </h3>
                  <p className={styles.excerpt}>{post.excerpt}</p>
                </div>
                <div className={styles.actions}>
                  <Link href={`/blogs/${post.slug}`} className={styles.readLink}>
                    Read article
                  </Link>
                  <a href="/blogs" className={styles.viewAll}>
                    View all articles
                  </a>
                </div>
              </article>
            ))}
        </div>

        <div className={styles.emptyState}>
          {postList.filter((p) => p.status === "published").length === 0 && <p>No published articles yet.</p>}
        </div>
      </div>
    </section>
  );
};

export default LatestBlogSection;
