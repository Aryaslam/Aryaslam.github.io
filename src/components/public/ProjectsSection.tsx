import styles from "./Projects.module.css";
import { projects } from "@/features/projects";
import type { Project } from "@/features/projects";

interface ProjectsSectionProps {
  projects?: Project[];
}

export default function ProjectsSection({ projects: projectList = projects }: ProjectsSectionProps) {
  const visible = projectList
    .filter((p) => p.isVisible)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const countLabel = String(visible.length).padStart(2, "0");

  return (
    <section id="projects" aria-labelledby="projects-heading" className={styles.section}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h2 id="projects-heading" className={styles.heading}>
            selected work.
          </h2>
          <span className={styles.count}>
            {countLabel} {visible.length === 1 ? "PROJECT" : "PROJECTS"}
          </span>
        </header>

        <div className={styles.grid}>
          {visible.map((project, index) => {
            const num = String(index + 1).padStart(2, "0");
            const hasLinks = Boolean(project.githubUrl || project.liveDemoUrl);

            return (
              <article
                key={project.id}
                className={`${styles.item} ${index % 2 === 1 ? styles.itemOffset : ""}`}
              >
                <div className={styles.media}>
                  <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    className={styles.image}
                    width={640}
                    height={400}
                  />
                </div>

                <div className={styles.meta}>
                  <span className={styles.index}>{num}</span>
                  <div className={styles.info}>
                    <h3 className={styles.title}>{project.title}</h3>
                    {project.description ? (
                      <p className={styles.description}>{project.description}</p>
                    ) : null}
                    {hasLinks ? (
                      <div className={styles.links}>
                        {project.liveDemoUrl ? (
                          <a href={project.liveDemoUrl} className={styles.link}>
                            Live Demo
                          </a>
                        ) : null}
                        {project.githubUrl ? (
                          <a href={project.githubUrl} className={styles.link}>
                            GitHub
                          </a>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
