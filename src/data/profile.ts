export const profile = {
  name: "Muhammad Ahmed Imtiaz",
  role: "AI/ML Engineer",
  tagline: "Biometrics · Document AI · Computer Vision · LLMs",
  headline:
    "AI/ML engineer who built a production KYC/KYB/transaction-monitoring platform from scratch, now owning it end to end.",
  availability: "AI/ML Engineer @ Neuronix Technologies",
  location: "Islamabad, Pakistan",
  email: "ahmedimtqureshi@gmail.com",
  phone: "+92 336 5014829",
  github: "https://github.com/Ahmedimtiaz-github",
  linkedin: "https://www.linkedin.com/in/muhammad-ahmed-imtiaz-68332b282",
  resumeUrl: "/Muhammad_Ahmed_Imtiaz_R.pdf",
  cvUrl: "/Muhammad_Ahmed_Imtiaz_CV.pdf",
  recommendationsUrl:
    "https://www.linkedin.com/in/muhammad-ahmed-imtiaz-68332b282/details/recommendations/",
  /** Web3Forms public access key — safe to expose; it can only deliver mail to the owner. */
  web3formsKey: "bc18a6da-9628-4195-b6e8-85cfb7e99b81",
};

export const stats = [
  { value: "9", label: "Projects shipped" },
  { value: "3", label: "Industry roles" },];

export const about = {
  paragraphs: [
    "I'm an AI/ML Engineer at Neuronix Technologies and a BS Artificial Intelligence graduate from NUML Islamabad (Jan 2026). I got here through internships, a mentor-led deep learning fellowship and my own projects — and my focus has stayed the same throughout: applied ML that actually ships. Before biometrics I built voice AI agents, graph-based recommenders and RAG pipelines.",
    "I joined Neuronix Technologies as an AI/ML intern in Mar 2026 and became an AI/ML Engineer in Sep 2026. I built a multi-tenant identity verification platform with four modules (KYC, KYB, AML transaction screening, AI case management): 20 services across 14 repositories, used by an external integrator through public REST APIs. My work spans biometric and document AI, sanctions/PEP screening, LLM-based case resolution and the secure backend behind them.",
    "I care about evaluation as much as the model itself: honest metrics (FAR/FRR/EER, AUC/F1), tracing failures to their root cause, and systems anyone can deploy and run.",
  ],
};

export type SkillGroup = { title: string; skills: string[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "AI / Machine Learning",
    skills: [
      "PyTorch",
      "TensorFlow",
      "scikit-learn",
      "Hugging Face Transformers",
      "BERT",
      "CNNs (EfficientNet)",
      "XGBoost",
      "ONNX Runtime",
      "MediaPipe",
      "RF-DETR",
      "RAG",
      "FAISS",
      "Embeddings",
      "OpenCV",
      "InsightFace",
      "PaddleOCR",
      "Fine-tuning & LoRA",
      "Gemini API",
      "Local LLMs (OpenAI-compatible)",
      "Rasa",
      "STT/TTS (whisper.cpp, Vosk, Coqui/Piper)",
      "Model evaluation (AUC / F1, mAP, FAR / FRR / EER)",
    ],
  },
  {
    title: "Biometrics & Vision",
    skills: [
      "Face matching (InsightFace)",
      "Liveness detection (ViT)",
      "Fingerprint recognition (Ridgeformer)",
      "Contactless fingerprint R&D",
      "Image enhancement (CLAHE, ridge analysis)",
      "Image quality gates",
      "OCR (PaddleOCR)",
    ],
  },
  {
    title: "Backend & Infrastructure",
    skills: [
      "FastAPI",
      "Flask",
      "Go (Gin, GORM)",
      "REST API design",
      "OpenAPI / Swagger",
      "Microservices",
      "Apache Kafka",
      "PostgreSQL",
      "Redis",
      "MySQL",
      "Docker",
      "Docker Compose",
      "Auth & RBAC (Ed25519, API keys, JWT)",
      "Webhooks (HMAC signing)",
      "API gateway (Apache APISIX)",
      "Linux / Bash",
    ],
  },
  {
    title: "Languages, Frontend & Tooling",
    skills: [
      "Python",
      "Go",
      "SQL",
      "C++",
      "Java",
      "Next.js",
      "React",
      "Git / GitHub / Bitbucket",
      "n8n",
      "Experiment tracking",
      "Reproducible notebooks",
      "Claude Code",
      "Cursor",
      "Windsurf",
    ],
  },
];

export const marqueeSkills = [
  "Python",
  "PyTorch",
  "TensorFlow",
  "scikit-learn",
  "Transformers",
  "RAG",
  "FAISS",
  "XGBoost",
  "FastAPI",
  "Flask",
  "Go",
  "Kafka",
  "PostgreSQL",
  "Redis",
  "Docker",
  "Next.js",
  "OpenCV",
  "InsightFace",
  "LoRA",
];

export type Experience = {
  role: string;
  company: string;
  period: string;
  /** Optional sub-line shown under the title, e.g. role progression. */
  note?: string;
  /** Optional work-activity summary shown under the note line. */
  activity?: string;
  bullets: string[];
  tech: string[];
};

export const experience: Experience[] = [
  {
    role: "AI/ML Engineer",
    company: "Neuronix Technologies",
    period: "Mar 2026 – Present",
    note: "AI/ML Intern Mar – Aug 2026; AI/ML Engineer since Sep 2026.",
    activity: "893 commits · 14 private repositories · 69 pull requests reviewed and merged · Bitbucket history since Mar 2026",
    bullets: [
      "KYC platform: Built the KYC module from scratch: Go services calling Python/FastAPI AI models in parallel, a Kafka pipeline, a PostgreSQL rule engine, an idempotent async API and Next.js dashboards.",
      "Security and integrations: Designed a shared Go auth library (Ed25519 tokens, Redis sessions, custom-role RBAC, rate-limited API keys) and HMAC-signed webhooks; closed a cross-tenant data leak.",
      "Document AI: Trained RF-DETR forgery models for CNIC, passport and licence (CNIC mAP@50 99.8%), added photocopy and pixel-tampering checks, and rebuilt PaddleOCR extraction with MRZ checks.",
      "Biometrics investigation: Traced fingerprint false accepts to a scanner-trained model, added a quality gate and alignment, then moved to Ridgeformer (0/400 false accepts); reviewed model licences.",
      "Screening and AI decisions: Combined OpenSanctions and Dilisense with custom name scoring; built an LLM layer that decides KYC, KYB and AML cases against written policies, escalating the rest to humans.",
      "KYB and AML: Initiated both modules and took full ownership in Dec 2026: agentic KYB (registry lookups, web search, Gemini agents, UBO screening) and AML screening (rules, XGBoost, Isolation Forest).",
    ],
    tech: ["Python", "FastAPI", "Go", "Kafka", "PostgreSQL", "Redis", "Next.js", "RF-DETR", "PaddleOCR", "Ridgeformer"],
  },
  {
    role: "AI/ML Intern & Team Lead",
    company: "Codecelix (NASTP)",
    period: "Nov 2025 – Feb 2026",
    bullets: [
      "Team lead for applied ML prototypes built with open-source tools.",
      "Voice Customer Support Agent — built a low-latency voice-to-voice pipeline (speech → text → LLM response → speech) with open-source STT, LLM and TTS, in a modular design.",
      "EchoSee — developed AI accessibility and safety features: sound-event detection, 360° directional audio awareness and a real-time lip-reading prototype for captions.",
    ],
    tech: ["Python", "Whisper", "TTS", "YAMNet", "FastAPI"],
  },
  {
    role: "AI Intern",
    company: "Dam Techhub",
    period: "Jul 2025 – Aug 2025",
    bullets: [
      "Built a graph-based product recommender on the Amazon co-purchase graph: Node2Vec embeddings and a GraphSAGE link-prediction model (AUC ≈ 0.85 on validation/test).",
      "Mapped internal node IDs to real Amazon ASINs for frontend use.",
      "Served recommendations through a FastAPI /recommend endpoint with JWT authentication and environment-based configuration.",
    ],
    tech: ["PyTorch Geometric", "Node2Vec", "GraphSAGE", "FastAPI", "JWT"],
  },
  {
    role: "Fellow — DL/ML Track",
    company: "Buildables (formerly Bytewise)",
    period: "Aug 2025 – Nov 2025",
    bullets: [
      "Selected for a competitive 12-week mentor-led fellowship on deep learning best practices, experiment tracking and reproducible pipelines, with weekly code reviews from industry mentors.",
      "Final project: Agentic RAG-based Smart Farming Advisor — crop predictor (0.86 acc), EfficientNet disease detector (0.92 acc), FAISS retrieval (hit-rate@5 0.78) behind a rule-based agent router (0.88 routing acc).",
      "Completed applied experiments including ANN vs CNN on MNIST and a transfer-learning cat-vs-dog classifier.",
    ],
    tech: ["PyTorch", "XGBoost", "EfficientNet", "FAISS", "SentenceTransformers"],
  },
];

export type Recommendation = {
  name: string;
  role: string;
  linkedin: string;
  /** Shown verbatim — do not edit the wording. */
  text: string;
};

/** LinkedIn recommendations, shown in this order. Add new ones to the end. */
export const recommendations: Recommendation[] = [
  {
    name: "Muhammad Sheraz Yaseen",
    role: "AI Product Manager · Direct manager at Neuronix",
    linkedin: "https://www.linkedin.com/in/msyaseen",
    text: "I have managed Ahmed directly on some product features during his time at Neuronix. He has good learning curve to achieve the deadline of tasks while doing the R&D about the AI/ML tools and technologies. He has shown a good speed in working on an MVP for company's portfolio using LLMs properly.",
  },
  {
    name: "Muhammad Sami Ullah",
    role: "AI/ML Engineer · Colleague at Neuronix (different team)",
    linkedin: "https://www.linkedin.com/in/muhammadsamiullah-ai",
    text: "I had the pleasure of working alongside Muhammad Ahmed Imtiaz at Neuronix Technologies, where his dedication as an AI/ML Engineer consistently stood out. Even while working across different teams, he was always remarkably cooperative, approachable, and willing to lend a hand or share insights whenever needed. His technical depth in building production AI systems paired with his collaborative mindset makes him a real asset to any engineering team.",
  },
  {
    name: "Asim Ilyas",
    role: "AI/ML Engineer · Colleague at Neuronix (different team)",
    linkedin: "https://www.linkedin.com/in/asim-ilyas-a38b263a2",
    text: "I had the pleasure of working with Ahmed at Neuronix Technologies as fellow AI/ML Engineers. He has strong technical skills, a great ability to identify optimized models, and a practical approach to problem-solving. He is dedicated, quick to learn, and takes ownership of his work. I highly recommend him as a skilled AI/ML Engineer.",
  },
  {
    name: "Hasan Irfan",
    role: "Full Stack Software Engineer · Colleague at Neuronix (different team)",
    linkedin: "https://www.linkedin.com/in/hasan-irfan",
    text: "Ahmed is a talented AI/ML Engineer with strong expertise in developing intelligent solutions and working in complex technical systems. His work on KYC/KYB solutions, including AI-driven capabilities, machine learning model training, role based access control and much more reflects his solid and technical knowledge. He has a strong problem solving mindset, a genuine interest in emerging technologies and the ability to approach complex requirements with practical solutions.",
  },
  {
    name: "Hamza Janjua",
    role: "Full Stack Software Engineer · Colleague at Neuronix (different team)",
    linkedin: "https://www.linkedin.com/in/hamza-janjua",
    text: "It was a pleasure working alongside Ahmed at Neuronix Technologies. Although we were in different teams, we often exchanged ideas and discussed technical challenges, project decisions, and solutions. Ahmed's dedication to his work, strong technical understanding, and thoughtful approach to problem-solving really stand out. He's approachable, collaborative, and always open to sharing ideas. He's genuinely a great person to have on any team.",
  },
  {
    name: "Muhammad Usman",
    role: "Full Stack Software Engineer · Colleague at Neuronix (same team)",
    linkedin: "https://www.linkedin.com/in/muhammad-usman-devwork",
    text: "I really enjoyed working with Ahmed at Neuronix Technologies. He is a knowledgeable, friendly, and supportive person who is always willing to help others and share his knowledge. I appreciate his positive attitude, eagerness to learn, and passion for AI/ML. He is a great team player, and I'm sure he'll be a valuable addition to any team. Wishing him all the best in his future journey!",
  },
];

export type Project = {
  title: string;
  description: string;
  highlights?: string[];
  tech: string[];
  github?: string;
  /** Shown instead of the GitHub link when there is none. Defaults to "Internship / private work". */
  privateLabel?: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    title: "Identity Verification Platform (KYC · KYB · AML)",
    description:
      "Multi-tenant identity verification platform (KYC, KYB, AML screening, AI case management). Face match, blink liveness, fingerprint (Ridgeformer), document forgery (RF-DETR), OCR (PaddleOCR), sanctions/PEP screening and LLM case resolution.",
    tech: ["Python", "FastAPI", "Go", "Kafka", "PostgreSQL", "Redis", "Docker", "PyTorch"],
    privateLabel: "Proprietary – company work",
    featured: true,
  },
  {
    title: "Agentic RAG Smart Farming Advisor",
    description:
      "Hybrid AI advisor that routes farmer queries to the right expert: an XGBoost crop recommender, an EfficientNet leaf-disease detector, or a FAISS + SentenceTransformers retrieval pipeline with generator fallback.",
    highlights: [
      "Crop predictor 0.86 test accuracy · disease detector 0.92",
      "RAG hit-rate@5 0.78 · agent routing accuracy 0.88",
    ],
    tech: ["PyTorch", "XGBoost", "EfficientNet", "FAISS", "RAG", "Agents"],
    github:
      "https://github.com/Ahmedimtiaz-github/Agentic-Rag-based-Smart-Farming-Advisor",
    featured: true,
  },
  {
    title: "EchoSee — AI Sound Awareness",
    description:
      "Accessibility-focused MVP that classifies environmental sounds in real time with YAMNet served over FastAPI, plus 360° directional audio awareness and an experimental lip-reading captioning prototype.",
    tech: ["YAMNet", "FastAPI", "Python", "Audio ML"],
    github: "https://github.com/Ahmedimtiaz-github/echo-see-mvp",
    featured: true,
  },
  {
    title: "Feedback Flow — Final Year Project",
    description:
      "Sentiment analytics platform: fine-tuned BERT on Uber reviews served to a Flutter app through Flask APIs, plus a Rasa chatbot answering NUML transport queries from MySQL behind an API-key-protected FastAPI proxy, with in-app analytics visualisations.",
    tech: ["BERT", "Rasa", "Flask", "FastAPI", "MySQL", "Flutter"],
    github: "https://github.com/Ahmedimtiaz-github/MODEL_FYP.ipynb",
    featured: false,
  },
  {
    title: "Graph-Based Product Recommender",
    description:
      "Link prediction on the Amazon co-purchase graph — Node2Vec embeddings plus a GraphSAGE model (AUC ≈ 0.85), exposed through a JWT-protected FastAPI /recommend endpoint with real ASIN mapping.",
    tech: ["GraphSAGE", "Node2Vec", "PyTorch", "FastAPI"],
    featured: false,
  },
  {
    title: "Text-to-Video Generation System",
    description:
      "Automated pipeline that turns a script into a finished video: script parsing, visual generation, audio synthesis and final assembly, orchestrated in Python.",
    tech: ["Python", "TTS", "Generative AI", "FFmpeg"],
    github: "https://github.com/Ahmedimtiaz-github/TTV_Final",
    featured: false,
  },
  {
    title: "WhatsApp Automation for Restaurants",
    description:
      "End-to-end WhatsApp ordering workflow in n8n, using the Gemini API as the LLM and Google Sheets as the datastore — an AI agent with conversation memory handles order intake, confirmations and status updates.",
    tech: ["n8n", "Gemini API", "Google Sheets", "Automation"],
    featured: false,
  },
  {
    title: "Voice-Controlled Task Automation",
    description:
      "Python voice assistant that automates repetitive system tasks through speech recognition and text-to-speech — open apps, manage folders, clean downloads, all hands-free.",
    tech: ["Python", "Speech Recognition", "TTS"],
    github:
      "https://github.com/Ahmedimtiaz-github/Voice_Controlled_Repetitive_Task_Automation_System_Final",
    featured: false,
  },
  {
    title: "University Transport Chatbot",
    description:
      "Rasa-powered conversational AI that answers university transport inquiries — routes, schedules and stops — backed by a structured database.",
    tech: ["Rasa", "Python", "NLU"],
    github: "https://github.com/Ahmedimtiaz-github/university-transport-chatbot",
    featured: false,
  },
];

export type Education = {
  degree: string;
  institution: string;
  period: string;
  detail?: string;
};

export const education: Education[] = [
  {
    degree: "BS in Artificial Intelligence",
    institution: "National University of Modern Languages (NUML), Islamabad",
    period: "2022 – 2026",
    detail:
      "Graduated January 2026. Coursework and projects across deep learning, NLP, computer vision and data engineering.",
  },
  {
    degree: "FSc (Pre-Engineering)",
    institution: "Askaria College, Rawalpindi",
    period: "2019 – 2021",
    detail: "Physics, Chemistry, Mathematics.",
  },
  {
    degree: "Matriculation (Science)",
    institution: "F.G. Sir Syed Boys Secondary School, Rawalpindi",
    period: "2017 – 2019",
  },
];

export const certifications = [
  "Buildables Fellowship (Deep Learning / Machine Learning Track) — Completion Certificate",
  "Graphic Designing (CorelDRAW, Photoshop, Illustrator) — Axiom Institute, Rawalpindi",
  "Data Science Foundations — Online MOOCs",
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Recommendations", href: "#recommendations" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
