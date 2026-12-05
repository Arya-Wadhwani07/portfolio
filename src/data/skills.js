// Only skills from the profile's "safe to list" set.
// Names must match the `stack` entries in projects.js / experience.js so the
// "Where I've used it" panel can find them.

export const skillGroups = [
  {
    group: "Languages",
    items: ["Python", "C", "TypeScript", "JavaScript", "SQL", "Bash", "Java (basic)"],
  },
  {
    group: "AI & ML",
    items: ["LangGraph", "LangChain", "MCP", "RAG", "Pinecone", "OpenAI API", "Anthropic API", "BERT / Transformers", "scikit-learn", "TensorFlow", "NLTK", "pandas"],
  },
  {
    group: "Backend & Data",
    items: ["FastAPI", "Flask", "Node.js", "Express", "REST APIs", "PostgreSQL", "MongoDB", "Redis", "Firestore"],
  },
  {
    group: "Frontend",
    items: ["React", "Next.js", "Material UI", "HTML/CSS"],
  },
  {
    group: "Cloud & DevOps",
    items: ["Docker", "Kubernetes", "Google Cloud Run", "GitHub Actions", "Jenkins", "Linux", "Git"],
  },
  {
    group: "Testing & Tools",
    items: ["pytest", "Playwright", "Claude Code", "Codex", "HubSpot", "Salesforce", "Zapier"],
  },
];
