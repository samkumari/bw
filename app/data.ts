export type Program = {
  slug: string;
  name: string;
  shortName: string;
  category: string;
  age: string;
  duration: string;
  format: string;
  description: string;
  color: string;
  focus: string[];
  activities: string[];
  outcomes: string[];
  requirements: string[];
};

export const programs: Program[] = [
  {
    slug: "agentic-ai-creators",
    name: "Agentic AI Creators",
    shortName: "AI",
    category: "Artificial Intelligence",
    age: "Classes 8-12",
    duration: "1-3 days",
    format: "Workshop or bootcamp",
    description: "Explore AI foundations, prompting and practical assistants while learning responsible use.",
    color: "#2563EB",
    focus: ["Artificial intelligence fundamentals", "Generative AI", "Prompt engineering", "AI agents", "Practical AI assistant creation", "Responsible AI usage"],
    activities: ["Prompt experiments", "Agent design canvas", "AI assistant prototype", "Responsibility review"],
    outcomes: ["Explain core AI concepts", "Create effective prompts", "Prototype a useful AI assistant", "Identify responsible-use considerations"],
    requirements: ["Projector or display", "Internet access", "One laptop or shared device per 2-3 students"]
  },
  {
    slug: "creative-inventors-lab",
    name: "Creative Inventors Lab",
    shortName: "Innovation",
    category: "Innovation and Design Thinking",
    age: "Classes 6-10",
    duration: "1-3 days",
    format: "Workshop or innovation lab",
    description: "Turn everyday problems into testable ideas through design thinking and rapid prototyping.",
    color: "#7C3AED",
    focus: ["Design thinking", "Problem identification", "Idea generation", "Rapid prototyping", "Testing and improvement", "Project presentations"],
    activities: ["Empathy interview", "Problem framing", "Rapid prototype", "Feedback sprint"],
    outcomes: ["Frame real-world problems", "Generate multiple ideas", "Build a rapid prototype", "Present evidence from testing"],
    requirements: ["Tables for team work", "Basic craft materials", "Display for presentations"]
  },
  {
    slug: "speak-up-and-lead",
    name: "Speak Up and Lead",
    shortName: "Leadership",
    category: "Communication and Leadership",
    age: "Classes 6-12",
    duration: "1-2 days",
    format: "Workshop",
    description: "Build confidence, storytelling and teamwork through practical speaking challenges.",
    color: "#0D9488",
    focus: ["Public speaking", "Confidence building", "Storytelling", "Communication", "Teamwork", "Idea pitching"],
    activities: ["Voice and presence exercises", "Story-building", "Peer feedback", "Team pitch"],
    outcomes: ["Speak with greater clarity", "Structure a compelling story", "Give constructive feedback", "Pitch ideas confidently"],
    requirements: ["Open presentation space", "Projector or display", "Optional microphone"]
  },
  {
    slug: "entrepreneurship-studio",
    name: "Entrepreneurship Studio",
    shortName: "Enterprise",
    category: "Entrepreneurship",
    age: "Classes 8-12",
    duration: "1-3 days",
    format: "Studio or bootcamp",
    description: "Explore customer needs, value creation and the practical decisions behind new ventures.",
    color: "#F59E0B",
    focus: ["Identifying real-world problems", "Business fundamentals", "Value creation", "Branding", "Product development", "Entrepreneurial pitching"],
    activities: ["Customer discovery", "Value proposition canvas", "Brand sketch", "Investment pitch"],
    outcomes: ["Identify underserved customer needs", "Define a value proposition", "Create a basic business model", "Communicate an entrepreneurial idea"],
    requirements: ["Team tables", "Projector or display", "Basic craft or presentation materials"]
  }
];

export const founders = [
  {
    name: "Sowmya Kumari",
    role: "Founder",
    image: "/images/bridgeway/sowmya-kumari.png",
    phone: "+91 93987 23520",
    phoneLink: "+919398723520",
    linkedin: "https://www.linkedin.com/in/sowmya-kumari-264482295",
    introduction:
      "Sowmya makes data science and technology feel intuitive, engaging and accessible. She leads partnerships and creates learning experiences that help young people grow.",
    focus: ["Data science education", "Student mentorship", "Workshop facilitation"]
  },
  {
    name: "Yash Raj Thakur",
    role: "Co-Founder",
    image: "/images/bridgeway/yash-raj-thakur.png",
    phone: "+91 70936 34108",
    phoneLink: "+917093634108",
    linkedin: "https://www.linkedin.com/in/yashraj-thakur-5a0779291",
    introduction:
      "Yash brings emerging technology to life through hands-on building. His work spans agentic AI, cloud, DevOps and helping learners turn ideas into real projects.",
    focus: ["Agentic AI", "Hands-on technology", "Design and prototyping"]
  }
];

export const journeyPhotos = [
  {
    title: "Big ideas, shared with a room",
    category: "Keynotes & AI vision",
    image: "/images/bridgeway/journey-keynote.jpg",
    alt: "BridgeWay facilitator speaking to a packed student auditorium"
  },
  {
    title: "Learning by making",
    category: "Hands-on AI lab",
    image: "/images/bridgeway/journey-hands-on-lab.jpg",
    alt: "Students working together at computers during a BridgeWay workshop"
  },
  {
    title: "Finding your voice",
    category: "Student stage",
    image: "/images/bridgeway/journey-student-stage.jpg",
    alt: "A student presenting an idea to an auditorium"
  },
  {
    title: "A room full of possibility",
    category: "Community & celebration",
    image: "/images/bridgeway/journey-showcase.jpg",
    alt: "BridgeWay workshop participants gathered together"
  },
  {
    title: "Making AI make sense",
    category: "Data science & AI/ML",
    image: "/images/bridgeway/journey-data-science-talk.jpg",
    alt: "BridgeWay founder presenting a data science and AI/ML session on stage"
  }
];
