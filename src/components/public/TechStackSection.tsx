import styles from "./TechStack.module.css";

const CATEGORIES = [
  {
    key: "Core Skills",
    label: "Core Skills",
    names: ["HTML", "CSS", "JavaScript", "Node.js", "Python", "REST API", "Git", "GitHub"],
  },
  {
    key: "Familiar",
    label: "Familiar",
    names: ["jQuery", "Tauri", "Supabase", "SQL", "Prompt Engineering", "AI Coding Agents"],
  },
  {
    key: "Currently Exploring",
    label: "Currently Exploring",
    names: [
      "TypeScript",
      "React",
      "Gemini API / LLM API Integration",
      "Cloudflare Workers",
      "Appwrite",
    ],
  },
] as const;

export default function TechStackSection() {
  return (
    <section id="tech-stack" aria-labelledby="tech-stack-heading" className={styles.section}>
      <div className={styles.topBand} aria-hidden="true" />

      <div className={styles.canvas}>
        <div className={styles.dotGrid} aria-hidden="true" />

        <div className={styles.container}>
          <div className={styles.layout}>
            <div className={styles.columns}>
              {CATEGORIES.map(({ key, label, names }) => (
                <div key={key} className={styles.category}>
                  <h3 className={styles.categoryHeading}>{label}</h3>
                  <ul className={styles.list}>
                    {names.map((name) => (
                      <li key={name} className={styles.listItem}>
                        {name}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className={styles.anchorColumn}>
              <h2 id="tech-stack-heading" className={styles.heading}>
                skillset &amp;
                <br />
                tools.
              </h2>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
