export interface Skill {
  id: string;
  name: string;
  category: "Programming Languages" | "Frameworks" | "Tools";
  displayOrder: number;
}

export const skills: Skill[] = [
  { id: "s1", name: "TypeScript", category: "Programming Languages", displayOrder: 1 },
  { id: "s2", name: "JavaScript", category: "Programming Languages", displayOrder: 2 },
  { id: "s3", name: "Python", category: "Programming Languages", displayOrder: 3 },
  { id: "s4", name: "SQL", category: "Programming Languages", displayOrder: 4 },
  { id: "s5", name: "React", category: "Frameworks", displayOrder: 1 },
  { id: "s6", name: "Next.js", category: "Frameworks", displayOrder: 2 },
  { id: "s7", name: "Node.js", category: "Frameworks", displayOrder: 3 },
  { id: "s8", name: "Tailwind CSS", category: "Frameworks", displayOrder: 4 },
  { id: "s9", name: "Git", category: "Tools", displayOrder: 1 },
  { id: "s10", name: "Docker", category: "Tools", displayOrder: 2 },
  { id: "s11", name: "PostgreSQL", category: "Tools", displayOrder: 3 },
  { id: "s12", name: "Figma", category: "Tools", displayOrder: 4 },
];
