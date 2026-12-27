"use client";

import styles from "./TechStack.module.css";
import { skills } from "@/features/skills";
import type { Skill } from "@/features/skills";

interface TechStackSectionProps {
  skills?: Skill[];
}

const TechStackSection: React.FC<TechStackSectionProps> = ({ skills: skillList = skills }) => {
  const categories = ["Programming Languages", "Frameworks", "Tools"] as const;

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.heading}>Tech Stack</h2>
        <div className={styles.grid}>
          {categories.map((category) => (
            <div key={category} className={styles.category}>
              <h3 className={styles.categoryHeading}>{category}</h3>
              <ul className={styles.list}>
                {skillList
                  .filter((skill) => skill.category === category)
                  .sort((a, b) => a.displayOrder - b.displayOrder)
                  .map((skill) => (
                    <li key={skill.id} className={styles.listItem}>
                      {skill.name}
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
