"use client";

import styles from "./Projects.module.css";
import { projects } from "@/features/projects";
import type { Project } from "@/features/projects";

interface ProjectsSectionProps {
  projects?: Project[];
}

const ProjectsSection: React.FC<ProjectsSectionProps> = ({ projects: projectList = projects }) => {
  return (
    <section id="projects" className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.heading}>Projects</h2>
        <div className={styles.grid}>
          {projectList.map((project) => (
            <article key={project.id} className={styles.card}>
              <img
                src={project.image}
                alt={project.title}
                className={styles.image}
                width={400}
                height={240}
              />
              <h3 className={styles.title}>{project.title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
