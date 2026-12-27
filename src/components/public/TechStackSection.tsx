"use client";

import { useState } from "react";
import styles from "./TechStack.module.css";
import { skills } from "@/features/skills";
import type { Skill } from "@/features/skills";

interface TechStackSectionProps {
  skills?: Skill[];
}

const TechStackSection: React.FC<TechStackSectionProps> = ({ skills: skillList = skills }) => {
  const categories = ["Programming Languages", "Frameworks", "Tools"] as const;
  const [focusIndex, setFocusIndex] = useState(0);

  const rotateFocus = (dir: number) => {
    setFocusIndex((prev) => (prev + dir + categories.length) % categories.length);
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.heading}>Tech Stack</h2>

        <div className={styles.orbitContainer}>
          {categories.map((category, i) => {
            const sortedSkills = skillList
              .filter((s) => s.category === category)
              .sort((a, b) => a.displayOrder - b.displayOrder);

            const isFocused = i === focusIndex;
            
            // Calculate relative index for 3D positioning
            // 0: current, 1: next, -1: prev
            let relIndex = i - focusIndex;
            if (relIndex > 1) relIndex -= categories.length;
            if (relIndex < -1) relIndex += categories.length;

            const xOffset = relIndex * 240;
            const zOffset = isFocused ? 50 : -100;
            const scale = isFocused ? 1 : 0.8;
            const opacity = isFocused ? 1 : 0.4;
            const blur = isFocused ? 0 : 8;

            return (
              <div
                key={category}
                className={`${styles.category} ${isFocused ? styles.focused : ""}`}
                style={{
                  transform: `translateX(${xOffset}px) translateZ(${zOffset}px) scale(${scale})`,
                  opacity: opacity,
                  filter: `blur(${blur}px)`,
                  zIndex: isFocused ? 10 : 1,
                }}
              >
                <h3 className={styles.categoryHeading}>{category}</h3>
                <ul className={styles.list}>
                  {sortedSkills.map((skill) => (
                    <li key={skill.id} className={styles.listItem}>
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <button
          className={`${styles.navButton} ${styles.prev}`}
          onClick={() => rotateFocus(-1)}
          aria-label="Previous category"
        >
          ‹
        </button>
        <button
          className={`${styles.navButton} ${styles.next}`}
          onClick={() => rotateFocus(1)}
          aria-label="Next category"
        >
          ›
        </button>
      </div>
    </section>
  );
};

export default TechStackSection;
