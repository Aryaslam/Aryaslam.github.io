import styles from "./Contact.module.css";

export default function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.layout}>
          <div className={styles.textGroup}>
            <h2 id="contact-heading" className={styles.heading}>
              let&apos;s build something thoughtful.
            </h2>
            <p className={styles.description}>
              Open to discussing software engineering collaborations, product ideas, or technical
              writing.
            </p>
          </div>

          <div className={styles.linksGroup}>
            <a href="mailto:hello@arya.dev" className={styles.emailLink}>
              hello@arya.dev
            </a>

            <ul className={styles.socials}>
              <li>
                <a href="https://github.com/Aryaslam" className={styles.socialLink}>
                  GitHub
                </a>
              </li>
              <li>
                <a href="https://instagram.com/" className={styles.socialLink}>
                  Instagram
                </a>
              </li>
              <li>
                <a href="https://linkedin.com/" className={styles.socialLink}>
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
