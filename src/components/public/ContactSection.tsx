"use client";

import styles from "./Contact.module.css";

const ContactSection: React.FC = () => {
  return (
    <section className={styles.section} id="contact">
      <div className={styles.container}>
        <div className={styles.card}>
          <div className={styles.textGroup}>
            <h2 className={styles.heading}>Let's build something thoughtful.</h2>
            <p className={styles.description}>
              Open to discussing software engineering collaborations, product ideas, or technical writing.
            </p>
          </div>

          <div className={styles.actions}>
            <a href="mailto:hello@arya.dev" className={styles.emailButton}>
              hello@arya.dev
            </a>
            <div className={styles.socials}>
              <a href="https://github.com/Aryaslam" className={styles.socialLink}>GitHub</a>
              <a href="https://instagram.com/" className={styles.socialLink}>Instagram</a>
              <a href="https://linkedin.com/" className={styles.socialLink}>LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
