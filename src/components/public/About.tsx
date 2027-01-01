import styles from "./About.module.css";

interface ExperienceItem {
  period: string;
  title: string;
  description: string;
}

interface AboutProps {
  title?: string;
  intro?: string;
  bio?: string;
  portraitSrc?: string;
  experiences?: ExperienceItem[];
}

const DEFAULT_EXPERIENCES: ExperienceItem[] = [
  {
    period: "2024 — Present",
    title: "Independent Software Projects",
    description:
      "Editable experience entry placeholder for current development focus and open-source work.",
  },
  {
    period: "Ongoing",
    title: "Technical Writing & Research",
    description:
      "Editable activity entry placeholder for engineering notes and UI craft explorations.",
  },
];

export default function About({
  title = "about me",
  intro = "Hello!, I'm Aryasatya",
  bio = "A student who enjoys building web and desktop applications, exploring new technologies, and turning ideas into functional products. I like experimenting with different tools, solving problems, and continuously improving my skills through hands-on projects. I'm always curious about how things work and constantly looking for new ways to create better software.",
  portraitSrc = "https://lh3.googleusercontent.com/aida/ALJJyrAXxTAqM44Ga6pZXyz3Ky5Siv8vCMjYOuk6ollh2ODGZQZJlayT9aKYh073z3U5SPccZmhw0dyBiI-hLhOLTlDy8MUo9qG2xJzCWXSpVlNWydVG5jicZWV6Gt1r8PM7pnSUivdN5pXufKum3VeFGQi0t2dxc3J55uyN2EamcpOZZnVdlhvw1SNPvCH_MnTH97rfXHq-d36ILgNuOCG0ubrdfEINWO2miyI02UqEzbdTDwM3eMnXRlrVOg",
  experiences = DEFAULT_EXPERIENCES,
}: AboutProps) {
  return (
    <section id="about" aria-labelledby="about-heading" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.leftColumn}>
            <h2 id="about-heading" className={styles.heading}>
              {title}
            </h2>
            <div className={styles.portraitWrap}>
              <img
                src={portraitSrc}
                alt="Portrait of Arya"
                className={styles.portraitImage}
              />
            </div>
          </div>

          <div className={styles.rightColumn}>
            <p className={styles.intro}>{intro}</p>
            <p className={styles.bio}>{bio}</p>

            <div className={styles.experienceList} role="list">
              {experiences.map((exp) => (
                <div key={exp.title} className={styles.experienceRow} role="listitem">
                  <span className={styles.experiencePeriod}>{exp.period}</span>
                  <div className={styles.experienceBody}>
                    <h3 className={styles.experienceTitle}>{exp.title}</h3>
                    <p className={styles.experienceDescription}>{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
