export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  thumbnail?: string;
  publishedAt: string;
  status: "draft" | "published";
}

export const blogPosts: BlogPost[] = [
  {
    id: "b1",
    slug: "structuring-a-lightweight-personal-cms-without-bloat",
    title: "Structuring a Lightweight Personal CMS Without Bloat",
    excerpt:
      "Why a small set of structured content models and clean Markdown editing beats generic page builders.",
    publishedAt: "Dec 18, 2026",
    status: "published",
  },
  {
    id: "b2",
    slug: "typographic-scale-and-restraint-in-developer-interfaces",
    title: "Typographic Scale and Restraint in Developer Interfaces",
    excerpt:
      "Pairing expressive display type with tabular monospace metadata without visual noise.",
    publishedAt: "Dec 04, 2026",
    status: "published",
  },
];
