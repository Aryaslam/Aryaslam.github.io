import styles from "./About.module.css";

interface AboutProps {
  title?: string;
  intro?: string;
  bio?: string;
  portraitSrc?: string;
}

const About: React.FC<AboutProps> = ({
  title = "",
  intro = "Halo!, I'm Arya.",
  //bio = "Editable biography placeholder: I enjoy exploring developer tooling, typography-driven web design, and lightweight system architecture. This section is managed directly from the private CMS so background notes and current activities stay up to date.",
  bio = "An Indonesian highschool student currently ",
  portraitSrc = "https://lh3.googleusercontent.com/aida/ALJJyrAXxTAqM44Ga6pZXyz3Ky5Siv8vCMjYOuk6ollh2ODGZQZJlayT9aKYh073z3U5SPccZmhw0dyBiI-hLhOLTlDy8MUo9qG2xJzCWXSpVlNWydVG5jicZWV6Gt1r8PM7pnSUivdN5pXufKum3VeFGQi0t2dxc3J55uyN2EamcpOZZnVdlhvw1SNPvCH_MnTH97rfXHq-d36ILgNuOCG0ubrdfEINWO2miyI02UqEzbdTDwM3eMnXRlrVOg",
}) => {
  return (
    <section id="about" aria-labelledby="about-heading" className={styles.section}>
      <div className={styles.container}>
        <h2 id="about-heading" className={styles.heading}>
          {title}
        </h2>

        <div className={styles.grid}>
          <div className={styles.portraitColumn}>
            <div className={styles.portraitCard}>
              <img
                src={portraitSrc}
                alt="Portrait of Arya"
                className={styles.portraitImage}
              />
            </div>
          </div>

          <div className={styles.contentColumn}>
            <div className={styles.textContent}>
              <div className={styles.textTop}>
                <p className={styles.intro}>{intro}</p>
                <p className={styles.bio}>{bio}</p>
              </div>

              <div className={styles.experienceGrid}>
                <div className={styles.experienceCard}>
                  <span className={styles.experiencePeriod}>2024 — Present</span>
                  <h3 className={styles.experienceTitle}>Independent Software Projects</h3>
                  <p className={styles.experienceDescription}>
                    Editable experience entry placeholder for current development focus and open-source work.
                  </p>
                </div>
                <div className={styles.experienceCard}>
                  <span className={styles.experiencePeriod}>Ongoing</span>
                  <h3 className={styles.experienceTitle}>Technical Writing & Research</h3>
                  <p className={styles.experienceDescription}>
                    Editable activity entry placeholder for engineering notes and UI craft explorations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
