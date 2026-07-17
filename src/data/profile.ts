export default {
  basics: {
    name: "Deepanshu Dubey",
    title: "AI Engineer",
    email: "deep.dws.mp@gmail.com",
    phone: "+91 7879287098",
    location: "India",
    summary: "AI Engineer with 2+ years of experience building production LLM applications, multi-agent systems, and AI infrastructure. Experienced developing LangGraph workflows, FastAPI services, RAG pipelines, and cloud-native deployments on AWS with a focus on observability, reliability, and cost optimization.",
    avatar: "/D500.jpeg",
    resume: "/Deepanshu_Dubey.pdf",
    social: [
      { platform: "LinkedIn", url: "https://www.linkedin.com/in/deepanshu500dubey", icon: "linkedin" },
      { platform: "GitHub", url: "https://github.com/Deepanshu500Dubey/", icon: "github" }
    ],
  },
  skills: [
    {
      category: "AI & LLM",
      items: [
        { name: "LangChain", level: 90 },
        { name: "LangGraph", level: 90 },
        { name: "LangFuse", level: 85 },
        { name: "CrewAI", level: 80 },
        { name: "RAG", level: 88 },
        { name: "Multi-Agent Systems", level: 85 },
        { name: "MCP", level: 80 },
        { name: "A2A", level: 75 }
      ]
    },
    {
      category: "Backend & Infrastructure",
      items: [
        { name: "Python", level: 90 },
        { name: "FastAPI", level: 85 },
        { name: "Docker", level: 85 },
        { name: "Docker Compose", level: 80 },
        { name: "AWS (EC2/S3/CloudWatch)", level: 80 },
        { name: "Redis", level: 75 },
        { name: "PostgreSQL", level: 75 },
        { name: "SQLite", level: 70 }
      ]
    },
    {
      category: "Observability & Ops",
      items: [
        { name: "LangFuse", level: 85 },
        { name: "DeepEval", level: 75 },
        { name: "GitHub Actions", level: 80 },
        { name: "Linux", level: 75 },
        { name: "Prompt Engineering", level: 85 },
        { name: "Semantic Caching", level: 80 },
        { name: "Cost Analytics", level: 80 }
      ]
    }
  ],
  experience: [
    {
      role: "AI Engineer",
      company: "Octane Software Solutions",
      location: "Remote (Australia)",
      start: "Dec 2025",
      end: "Present",
      bullets: [
        "Owned end-to-end development as the sole AI engineer in a remote-first team, delivering 5 production agents to Australia-based finance stakeholders",
        "Designed 5 LangGraph agents to automate reconciliation and accrual workflows, reducing financial close from 10 days to 4 days",
        "Implemented LangFuse tracing across all agents with Slack alerts on approval bottlenecks, reducing manual debugging time by 60% during close periods",
        "Optimized inference latency to <500ms using prompt caching on CPU instances, keeping cloud costs under $30/month for finance team usage",
        "Documented deployment and rollback procedures using Docker Compose, enabling any developer to restore service within 5 minutes if needed",
        "Deployed multi-agent system to AWS EC2 with auto-restart on failure, ensuring availability during critical close period"
      ]
    },
    {
      role: "AI Research Engineer Intern",
      company: "SHL",
      location: "Gurugram",
      start: "Jul 2025",
      end: "Dec 2025",
      bullets: [
        "Engineered an enterprise-grade multi-agent AI system leveraging LangChain, LangFuse, and MCP for automated insight generation",
        "Developed LLM-driven agent architecture with RAG and structured memory to enhance contextual reasoning and response accuracy",
        "Implemented and integrated observability using LangFuse tracing to ensure scalability and transparency"
      ]
    },
    {
      role: "Data Science Intern",
      company: "Deepneural Technologies",
      location: "Remote",
      start: "Jan 2025",
      end: "Jun 2025",
      bullets: [
        "Designed and deployed AI agents using LangChain, Flowise, and LangGraph, streamlining analytics workflows for US-based clients",
        "Built RAG pipelines and LLM-powered automations, enhancing retrieval accuracy by 25% and process efficiency",
        "Integrated AI systems with APIs, automating data exchange and accelerating service delivery by 20%"
      ]
    },
    {
      role: "System Engineer",
      company: "Infosys",
      location: "Pune",
      start: "Jun 2022",
      end: "Aug 2023",
      bullets: [
        "Completed training in backend fundamentals, SDLC, and API integration at Infosys Global Education Center",
        "Supported API integration and testing for enterprise client projects"
      ]
    }
  ],
  projects: [
    {
      title: "Enterprise LLM Gateway",
      description: "A production-grade FastAPI gateway supporting Groq and Ollama through a unified API with semantic Redis caching, rate limiting, retries, and request cost tracking.",
      // ❌ Removed: image: "#PROJECT1_IMAGE_URL"
      tags: ["FastAPI", "Redis", "Docker", "Groq", "Ollama"],
      // ❌ Removed: liveUrl: "#PROJECT1_LIVE_URL"
      sourceUrl: "https://github.com/Deepanshu500Dubey/enterprise-memory-platform"  // Keep this, replace with actual URL
    },
    {
      title: "Multi-Agent Learning Platform",
      description: "Architected a 4-agent autonomous learning platform using LangGraph, MCP, and A2A, implementing the Plan-Execute orchestration pattern for collaborative reasoning and task execution.",
      // ❌ Removed: image: "#PROJECT2_IMAGE_URL"
      tags: ["LangGraph", "MCP", "A2A", "LangFuse", "FastAPI"],
      // ❌ Removed: liveUrl: "#PROJECT2_LIVE_URL"
      sourceUrl: "https://github.com/Deepanshu500Dubey/multi-agent-ai-system"
    },
    {
      title: "CostRouter",
      description: "An intelligent routing engine that dynamically selects the lowest-cost LLM while maintaining response quality, with a cost analytics dashboard achieving 40-60% reduction in LLM inference costs.",
      // ❌ Removed: image: "#PROJECT3_IMAGE_URL"
      tags: ["Python", "Streamlit", "LLMOps"],
      // ❌ Removed: liveUrl: "#PROJECT3_LIVE_URL"
      sourceUrl: "https://github.com/Deepanshu500Dubey/CostRouter"
    },
    {
      title: "EvalGuard",
      description: "A production-grade API gateway for Large Language Models — multi-provider routing, semantic caching, rate limiting, and exponential-backoff retry, containerized with Docker.",
      // ❌ Removed: image: "#PROJECT4_IMAGE_URL"
      tags: ["FastAPI", "GitHub Actions", "Docker", "LangFuse", "Redis"],
      // ❌ Removed: liveUrl: "#PROJECT4_LIVE_URL"
      sourceUrl: "https://github.com/Deepanshu500Dubey/enterprise-llm-gateway"
    }
  ],
  education: [
    {
      degree: "M.Tech in Data Science",
      institution: "Defence Institute of Advanced Technology",
      location: "Pune",
      start: "2023",
      end: "2025",
      description: "CGPA: 7.85/10"
    },
    {
      degree: "B.Tech in Mechanical Engineering",
      institution: "Ujjain Engineering College",
      location: "Ujjain",
      start: "2018",
      end: "2022",
      description: "CGPA: 7.51/10"
    }
  ],
  certifications: [
    {
      name: "GATE 2023 - AIR 1339",
      issuer: "GATE",
      date: "2023",
      url: "#GATE_CERTIFICATION_URL"
    }
  ],
  achievements: [
    {
      title: "GATE Top 2%",
      date: "2023",
      description: "Cleared GATE three times (2021, 2022, 2023) with AIR 1339 in 2023, ranking in the top 2% of candidates."
    }
  ],
  volunteering: [],
  meta: {
    title: "Deepanshu Dubey | AI Engineer",
    description: "Portfolio and resume of Deepanshu Dubey, AI Engineer specializing in LLM applications, multi-agent systems, and AI infrastructure.",
    twitterHandle: "",
    language: "en",
    themeColor: "#2563eb"
  }
};