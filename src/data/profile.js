// Site-wide identity, links and education.
// Source of truth: Arya_Jay_Wadhwani_Master_Profile.md (see AGENTS.md).

export const profile = {
  name: "Arya Wadhwani",
  fullName: "Arya Jay Wadhwani",
  role: "Software Engineer",
  location: "Los Angeles, CA",
  relocation: "Open to remote and relocation",
  status: "MS CS at USC · Open to 2027 new-grad roles",
  // Hero statement: failure testing at HPE, building reliable AI systems now.
  headline: {
    lead: "I break systems on purpose, so I can build ones that",
    emphasis: "don't.",
  },
  intro:
    "Software engineer finishing an MS in Computer Science at USC. At Hewlett Packard Enterprise I automated testing for enterprise storage systems. Now I build multi-agent and retrieval-augmented (RAG) apps, from the model calls all the way to CI/CD.",
  facts: [
    ["Previously", "Software Engineer I, Hewlett Packard Enterprise"],
    ["Now", "MS Computer Science, USC · May 2027"],
  ],
  demoCaption:
    "Go on, click a node to fail it. A toy version of the failure testing I did at HPE: the hardware dies, the data moves, nothing gets lost.",
  contact: {
    lead: "Let's build something that",
    emphasis: "doesn't break.",
    sub: "Hiring for 2027 new-grad software, backend or AI roles? Or building something ambitious? My inbox is open.",
    references: "References from HPE engineering leadership and from Workflo are available on request.",
  },
  email: "arya.wadhwani@gmail.com",
  phone: { display: "+1 213 296 4961", href: "tel:+12132964961" },
  links: {
    linkedin: "https://linkedin.com/in/arya-wadhwani-9a5171212",
    github: "https://github.com/Arya-Wadhwani07",
    resume:
      "https://drive.google.com/file/d/1Er4ewXISSRqp9cs5oCefVDtgGLfcqAPH/view?usp=sharing",
  },
  languages: "English, Hindi, Marathi, Sindhi, and basic German",
};

export const about = {
  title: { lead: "Engineer by training,", emphasis: "builder", tail: "by habit." },
  paragraphs: [
    "It started with a spark: watching Siri answer back, then sitting through Her and asking what it would take for machines to truly connect with people. That question still drives what I build.",
    "From an emergency triage app during COVID-19 to test automation that about 40 engineers at HPE rely on, I like work where the code clearly makes someone's day better.",
    "The long game is to build a company where great engineering and real human impact are the same thing.",
  ],
  now: [
    ["Studying", "MS CS at USC: Agentic AI, Applied NLP"],
    ["Building", "An ML paper reproducibility auditor"],
    ["Looking for", "2027 new-grad SWE, backend, AI/ML and forward-deployed roles"],
    ["Based in", "Los Angeles, open to relocation"],
  ],
};

export const education = [
  {
    school: "University of Southern California",
    degree: "MS, Computer Science",
    period: "Aug 2025 - May 2027",
    place: "Los Angeles, CA",
    grade: "3.65",
    gradeUnit: "GPA / 4.0",
    courses: ["Agentic AI", "Applied NLP", "Analysis of Algorithms", "Machine Learning"],
  },
  {
    school: "Vellore Institute of Technology",
    degree: "BTech, Computer Science and Engineering",
    period: "Sep 2020 - May 2024",
    place: "Tamil Nadu, India",
    grade: "9.58",
    gradeUnit: "CGPA / 10",
    courses: ["Operating Systems", "Data Structures & Algorithms", "Computer Networks"],
  },
];

// Big numbers shown in the impact strip (all from confirmed resume bullets).
export const impact = [
  { value: 48, prefix: "~", suffix: "%", label: "less manual test-suite time at HPE" },
  { value: 25, prefix: "~", suffix: "", label: "critical storage bugs caught, 5 of them P0" },
  { value: 6, prefix: "", suffix: " PB+", label: "storage clusters scaled from 8 to 16 nodes" },
  { value: 40, prefix: "~", suffix: "", label: "QA and dev teammates using my automation" },
];
