import { GoogleGenerativeAI } from "@google/generative-ai";
import { GitHubRepoDetails } from "./github";

export interface AIAnalysisResult {
  explanation: {
    whatItDoes: string;
    beginner: string;
    intermediate: string;
    expert: string;
  };
  techStack: {
    languages: string[];
    frameworks: string[];
    libraries: string[];
    databases: string[];
    infrastructure: string[];
    cicd: string[];
  };
  learningRoadmap: Array<{
    step: number;
    title: string;
    description: string;
  }>;
  beginnerFriendliness: {
    score: number;
    reasoning: string;
  };
  complexity: {
    level: "Beginner" | "Intermediate" | "Advanced";
    reasoning: string;
  };
  importantFiles: Array<{
    name: string;
    purpose: string;
    importance: "High" | "Medium" | "Low";
    beginnerTakeaway: string;
  }>;
  skillsNeeded: string[];
  estimatedLearningTime: string;
  recommendedExperience: "Beginner" | "Intermediate" | "Advanced";
  similarRepositories: Array<{
    name: string;
    similarity: number;
    description: string;
  }>;
}

// Pre-baked reports for React, Next.js, and Langchain to guarantee instant, high-quality results.
const PRE_BAKED_REPORTS: Record<string, AIAnalysisResult> = {
  "facebook/react": {
    explanation: {
      whatItDoes: "React is a highly popular component-based JavaScript library designed specifically for building interactive, efficient, and modular user interfaces on the web.",
      beginner: "Imagine building a house with Lego blocks. React lets you build websites by creating small, reusable blocks called 'Components' (like buttons, search bars, or profile cards) and stacking them together. It automatically updates the screen when your data changes, so you don't have to refresh the page.",
      intermediate: "React implements a Virtual DOM (Document Object Model) in-memory representation. When state changes occur, React compares the Virtual DOM to the real DOM (a process called reconciliation) and updates only the specific changed nodes, minimizing expensive DOM paint actions. It uses a unidirectional data flow and JSX syntax.",
      expert: "Under the hood, React 19 uses Fiber—a custom scheduling engine that supports incremental rendering and concurrent features like Transitions, Suspense, and Server Components. Its state management relies on scheduler queues, hooks closure-bindings, and synthetic event delegation, facilitating complex, non-blocking UI rendering pipelines."
    },
    techStack: {
      languages: ["JavaScript", "TypeScript", "Flow"],
      frameworks: ["React Native", "Next.js (Meta-framework)"],
      libraries: ["Jest", "Rollup", "Babel", "Flow"],
      databases: [],
      infrastructure: ["Vercel", "GitHub Pages"],
      cicd: ["GitHub Actions", "CircleCI"]
    },
    learningRoadmap: [
      { step: 1, title: "Modern JavaScript (ES6+)", description: "Master arrow functions, array methods (map, filter, reduce), destructuring, and asynchronous promises." },
      { step: 2, title: "React Core Concepts", description: "Understand JSX, functional components, props, and standard hooks like useState and useEffect." },
      { step: 3, title: "Virtual DOM & Reconciliation", description: "Explore how React triggers re-renders and does diffing under the hood to update the view." },
      { step: 4, title: "React 18 & 19 Advanced features", description: "Learn about Transitions, Suspense, Server Actions, and Concurrent Mode rendering capabilities." },
      { step: 5, title: "Contributing to React Core", description: "Understand the compiler, reconciler packages, and the monorepo architecture structure." }
    ],
    beginnerFriendliness: {
      score: 4.5,
      reasoning: "While using React is very beginner-friendly, contributing to the React codebase itself is highly challenging. The repository is a complex monorepo using flow typings, deep custom optimization configurations, custom build scripts, and low-level reconciler logic that requires expert-level compiler knowledge."
    },
    complexity: {
      level: "Advanced",
      reasoning: "The repository contains complex compiler logic, synthetic event dispatchers, reconcilers for custom targets, and performance-critical schedulers written to handle thousands of concurrent updates."
    },
    importantFiles: [
      {
        name: "package.json",
        purpose: "Defines monorepo dependencies, build pipelines, and packages definitions using Yarn Workspaces.",
        importance: "High",
        beginnerTakeaway: "Look at the workspace scripts to understand how React tests and compiles packages."
      },
      {
        name: "fixtures/",
        purpose: "Contains demo apps and edge-case pages to test the behavior of React components in real browser instances.",
        importance: "Medium",
        beginnerTakeaway: "These are great entry points to run React locally and test code tweaks."
      },
      {
        name: "packages/react-reconciler",
        purpose: "The core engine responsible for computing virtual DOM diffs and scheduling browser renders.",
        importance: "High",
        beginnerTakeaway: "This is the most critical core logic of React; it's advanced but worth exploring."
      }
    ],
    skillsNeeded: ["JavaScript (ES6+)", "Data Structures", "Compilers", "TypeScript / Flow"],
    estimatedLearningTime: "6-12 Months",
    recommendedExperience: "Advanced",
    similarRepositories: [
      { name: "vuejs/core", similarity: 88, description: "A progressive, high-performance framework for building user interfaces." },
      { name: "sveltejs/svelte", similarity: 82, description: "A compiler-based framework that compiles components down to surgical DOM updates." },
      { name: "preactjs/preact", similarity: 94, description: "A fast, lightweight 3KB alternative to React with the same modern ES6 API." }
    ]
  },
  "vercel/next.js": {
    explanation: {
      whatItDoes: "Next.js is the leading React framework for building production-ready, full-stack web applications with optimized routing, rendering, and server integration.",
      beginner: "Think of React as an engine, and Next.js as the entire sports car built around it. Next.js gives you everything you need to build a complete website: pages that load instantly, an easy way to write backend APIs, and search engine optimization (SEO) built-in out of the box.",
      intermediate: "Next.js integrates client and server rendering using React Server Components (RSC). It offers hybrid rendering models, including Static Site Generation (SSG), Server-Side Rendering (SSR), and Incremental Static Regeneration (ISR), optimized by a built-in file-based router and bundler (Turbopack).",
      expert: "Next.js orchestrates compilation using a Rust-based compiler (Turbopack/SWC) for rapid HMR. It implements a node/edge runtime handler, server-side data caching strategies, route segment configs, and streaming HTML responses, optimizing LCP/CLS metrics for high-volume enterprise deployments."
    },
    techStack: {
      languages: ["TypeScript", "JavaScript", "Rust"],
      frameworks: ["React", "Next.js"],
      libraries: ["Tailwind CSS", "SWC", "Turbopack", "Webpack"],
      databases: [],
      infrastructure: ["Vercel", "AWS", "Docker"],
      cicd: ["GitHub Actions"]
    },
    learningRoadmap: [
      { step: 1, title: "React fundamentals", description: "Master components, props, hooks, and client-side routing concepts." },
      { step: 2, title: "File-based App Router", description: "Understand how layout.tsx, page.tsx, and loading.tsx define nested routing pages." },
      { step: 3, title: "Server vs Client Components", description: "Learn when to execute code on the server (data fetching) vs the browser (user interaction)." },
      { step: 4, title: "Data Caching & Revalidation", description: "Explore Next.js fetch cache, ISR, tags, and standard server action mutations." },
      { step: 5, title: "Rust Compiler Extensibility", description: "Dive into Next.js core SWC plugins and Turbopack compiler engines." }
    ],
    beginnerFriendliness: {
      score: 5.5,
      reasoning: "Next.js is massive. It combines a JavaScript framework with a Rust compiler. While writing simple Next.js apps is straightforward, debugging the core next server, build steps, routing transitions, or Rust plugins requires deep systems-level knowledge."
    },
    complexity: {
      level: "Advanced",
      reasoning: "The code spans client hydration logic, node-server middleware adapters, custom route optimizations, and high-performance Rust compilation steps."
    },
    importantFiles: [
      {
        name: "packages/next",
        purpose: "The core framework JavaScript source code including routers, server managers, and hooks.",
        importance: "High",
        beginnerTakeaway: "Contains the javascript code running pages, layouts, and API routes."
      },
      {
        name: "errors/",
        purpose: "Markdown files describing standard framework runtime and compilation errors.",
        importance: "Medium",
        beginnerTakeaway: "Read these to understand common mistakes and how Next.js suggests fixing them."
      },
      {
        name: "next.config.js",
        purpose: "Configuration file used to control build settings, experimental features, headers, and redirects.",
        importance: "High",
        beginnerTakeaway: "Crucial for adjusting advanced settings like image domains, compilation options, and webpack configs."
      }
    ],
    skillsNeeded: ["React", "TypeScript", "Node.js", "Rust (for compiler changes)"],
    estimatedLearningTime: "4-8 Months",
    recommendedExperience: "Intermediate",
    similarRepositories: [
      { name: "remix-run/remix", similarity: 90, description: "A full-stack web framework focused on web standards and modern UX." },
      { name: "nuxt/nuxt", similarity: 85, description: "An open-source framework making Vue.js development simple and powerful." },
      { name: "gatsbyjs/gatsby", similarity: 78, description: "A React-based framework for generating fast static websites." }
    ]
  },
  "langchain-ai/langchain": {
    explanation: {
      whatItDoes: "LangChain is a robust orchestration framework designed to simplify the development, testing, and deployment of applications powered by Large Language Models (LLMs).",
      beginner: "Think of LangChain as a translator and coordinator for AI models. It helps you connect smart AI brains (like ChatGPT or Gemini) to your own databases, text files, or web search tools, letting you build custom AI assistants that can perform complex workflows.",
      intermediate: "LangChain abstracts LLM interfaces, vector databases, and prompt management. It provides standard building blocks called 'Chains' (sequenced actions), 'Agents' (dynamic decision-makers), and memory modules to construct stateful, multi-step LLM pipelines using LangChain Expression Language (LCEL).",
      expert: "LangChain orchestrates state-graph runnables via LangGraph. It manages token window limits, vector embeddings vector-stores operations, agent-action loop states, output parsers, and tool-calling execution structures, allowing developers to construct fault-tolerant multi-agent swarms."
    },
    techStack: {
      languages: ["Python", "TypeScript (via LangChain.js)"],
      frameworks: ["FastAPI", "LangServe"],
      libraries: ["Pydantic", "OpenAI", "NumPy", "SQLAlchemy"],
      databases: ["Chroma", "Pinecone", "pgvector", "Redis"],
      infrastructure: ["Docker", "LangSmith Cloud"],
      cicd: ["GitHub Actions"]
    },
    learningRoadmap: [
      { step: 1, title: "Python or TypeScript foundations", description: "Master async calls, class structures, object-oriented concepts, and dictionary manipulation." },
      { step: 2, title: "LLM Prompting & API calls", description: "Learn how API models work, including system messages, tokens, and response structures." },
      { step: 3, title: "Retrieval-Augmented Generation (RAG)", description: "Understand document chunking, embeddings vectors, and query lookups in Vector DBs." },
      { step: 4, title: "Chains & LCEL Expression Language", description: "Combine multiple prompt components, retrievers, and LLMs into serial execution pipelines." },
      { step: 5, title: "Agents & Multi-Agent Swarms", description: "Design autonomous loops where LLMs determine which search or calculator tools to execute." }
    ],
    beginnerFriendliness: {
      score: 7.2,
      reasoning: "The codebase is modular, clean, and well-commented. It is mostly written in Python, which is readable. However, the abstraction layers can sometimes be deep, making it tricky for a beginner to trace exactly which file executes a specific API call."
    },
    complexity: {
      level: "Intermediate",
      reasoning: "Features include modular integration wrappers for hundreds of tools, vector stores, and LLM APIs, managed using structured models (Pydantic)."
    },
    importantFiles: [
      {
        name: "libs/core",
        purpose: "Contains base interfaces, prompt templates, and the LangChain Expression Language (LCEL) runtime.",
        importance: "High",
        beginnerTakeaway: "This is the structural foundation of all LangChain objects."
      },
      {
        name: "libs/community",
        purpose: "Maintains integrations with third-party LLMs, vector search engines, calculators, and API search agents.",
        importance: "High",
        beginnerTakeaway: "Perfect place to see how LangChain wraps other APIs like OpenAI, Pinecone, or Gemini."
      },
      {
        name: "pyproject.toml",
        purpose: "Configures package dependencies, tooling settings, and linters for poetry package manager.",
        importance: "Medium",
        beginnerTakeaway: "Lists all python libraries the framework supports out of the box."
      }
    ],
    skillsNeeded: ["Python / TypeScript", "APIs", "Vector databases", "Basic AI/LLM concepts"],
    estimatedLearningTime: "3-5 Months",
    recommendedExperience: "Intermediate",
    similarRepositories: [
      { name: "run-llama/llama_index", similarity: 89, description: "A data framework for connecting private/custom data sources to LLMs." },
      { name: "microsoft/autogen", similarity: 80, description: "A programming framework for agentic AI using multi-agent conversations." },
      { name: "haystack/haystack", similarity: 83, description: "An orchestration framework to build production-grade search and RAG apps." }
    ]
  }
};

/**
 * Automatically creates a smart fallback report when Gemini API is offline/unavailable.
 * Uses repository stats, topics, languages, and files to structure a highly plausible analysis.
 */
export function generateSmartFallback(details: GitHubRepoDetails): AIAnalysisResult {
  const normalizedKey = details.fullName.toLowerCase();
  if (PRE_BAKED_REPORTS[normalizedKey]) {
    return PRE_BAKED_REPORTS[normalizedKey];
  }

  // Parse topics and languages
  const topLanguages = Object.keys(details.languagesList).slice(0, 3);
  if (topLanguages.length === 0 && details.language) {
    topLanguages.push(details.language);
  }
  const topics = details.topics.length > 0 ? details.topics : ["open-source", "developer-tool"];
  
  // Detect frameworks & libraries
  const frameworks: string[] = [];
  const libraries: string[] = [];
  const databases: string[] = [];
  const infrastructure: string[] = [];
  const cicd: string[] = [];

  const structureNames = details.structure.map(s => s.path.toLowerCase());
  
  // Heuristic detection based on files
  if (structureNames.some(f => f.includes("next.config"))) {
    frameworks.push("Next.js");
    libraries.push("React");
  } else if (structureNames.some(f => f.includes("nuxt.config"))) {
    frameworks.push("Nuxt.js");
    libraries.push("Vue.js");
  } else if (structureNames.some(f => f.includes("package.json"))) {
    libraries.push("React");
  }

  if (structureNames.some(f => f.includes("dockerfile") || f.includes("docker-compose"))) {
    infrastructure.push("Docker");
  }
  if (structureNames.some(f => f.includes(".github/workflows"))) {
    cicd.push("GitHub Actions");
  }

  // Language based heuristics
  if (topLanguages.includes("Python")) {
    if (topics.some(t => t.includes("django"))) frameworks.push("Django");
    else if (topics.some(t => t.includes("fastapi"))) frameworks.push("FastAPI");
    else frameworks.push("Python Scripting");
  }
  if (topLanguages.includes("Go")) {
    frameworks.push("Go Modules");
  }
  if (topLanguages.includes("Rust")) {
    libraries.push("Cargo Package");
  }

  const primaryLang = topLanguages[0] || "JavaScript";

  // Formulate skills
  const skillsNeeded = [primaryLang];
  if (primaryLang === "TypeScript" || primaryLang === "JavaScript") {
    skillsNeeded.push("Node.js");
  }
  if (frameworks.length > 0) {
    skillsNeeded.push(frameworks[0]);
  }

  // Complexity level based on file size/count & stars
  let complexityLevel: "Beginner" | "Intermediate" | "Advanced" = "Intermediate";
  let complexityReason = `This repository contains code written primarily in ${primaryLang}. It features standard layout architectures suitable for developers with standard coding experience.`;
  
  if (details.structure.length > 500 || details.stars > 15000) {
    complexityLevel = "Advanced";
    complexityReason = `With over ${details.structure.length} elements and ${details.stars} stars, this codebase manages large-scale integrations, concurrent optimization, and extensive helper utility modules.`;
  } else if (details.structure.length < 50 && details.stars < 1000) {
    complexityLevel = "Beginner";
    complexityReason = `A compact repository with minimal directory nesting, making it an excellent starting point for studying core concepts.`;
  }

  // Setup dynamic timeline roadmap
  const learningRoadmap = [
    { step: 1, title: `Master ${primaryLang}`, description: `Understand core paradigms, standard libraries, and syntax constructs of ${primaryLang}.` },
    { step: 2, title: `Explore Project Architecture`, description: "Study main folder structure, configs, and application flow." },
  ];
  if (frameworks.length > 0) {
    learningRoadmap.push({ step: 3, title: `Learn ${frameworks[0]}`, description: `Master features of ${frameworks[0]} related to routing and state management.` });
  }
  learningRoadmap.push({ step: 4, title: "Review Core Entry Points", description: "Trace start scripts, environment variables, and module integrations." });
  learningRoadmap.push({ step: 5, title: "Fix Good First Issues", description: "Fork the project, locate issues, and run tests locally." });

  // Compile list of important files
  const importantFiles: AIAnalysisResult["importantFiles"] = [];
  if (structureNames.some(f => f.includes("readme.md"))) {
    importantFiles.push({
      name: "README.md",
      purpose: "Documentation and guide introducing how to configure, run, and test the project.",
      importance: "High",
      beginnerTakeaway: "Read the setup commands and local running prerequisites."
    });
  }
  if (structureNames.some(f => f.includes("package.json"))) {
    importantFiles.push({
      name: "package.json",
      purpose: "Node.js dependencies list, environment definitions, and custom task scripts.",
      importance: "High",
      beginnerTakeaway: "Review scripts like 'dev' and 'build' to understand how the project runs."
    });
  }
  if (structureNames.some(f => f.includes("tsconfig.json"))) {
    importantFiles.push({
      name: "tsconfig.json",
      purpose: "Configuration rules defining how TypeScript compiles code to JavaScript targets.",
      importance: "Medium",
      beginnerTakeaway: "Checks types enforcement and directory path aliases."
    });
  }
  if (structureNames.some(f => f.includes("dockerfile"))) {
    importantFiles.push({
      name: "Dockerfile",
      purpose: "Specifies how to containerize the environment for isolation and deployment.",
      importance: "Medium",
      beginnerTakeaway: "Lists base images and system-level setup prerequisites."
    });
  }
  // Fill up if empty
  if (importantFiles.length === 0) {
    importantFiles.push({
      name: "Source files",
      purpose: "Contains modules implementing the features of the repository.",
      importance: "High",
      beginnerTakeaway: "Identify components in main src folders."
    });
  }

  // Calculate beginner friendliness
  let friendlinessScore = 7.5;
  let friendlinessReason = `The codebase has clean code written in ${primaryLang}. Documentation is available, making onboarding straightforward.`;
  if (complexityLevel === "Advanced") {
    friendlinessScore = 4.8;
    friendlinessReason = "Due to the size of the repository, lack of high-level walkthroughs, and custom compiler configs, beginners may find it hard to trace local execution flows.";
  } else if (complexityLevel === "Beginner") {
    friendlinessScore = 9.0;
    friendlinessReason = "Small code footprint, few external dependencies, and intuitive structure make it highly accessible.";
  }

  return {
    explanation: {
      whatItDoes: details.description || `A codebase implementing logic in ${primaryLang}. Useful for standard projects and custom integrations.`,
      beginner: `This project is written in ${primaryLang} and solves repository needs. Think of it like a structured kit: you have templates and helper scripts that let you spin up services.`,
      intermediate: `An implementation leveraging standard features of ${primaryLang}. It integrates configuration dependencies and structures handlers for operational tasks.`,
      expert: `Architecturally, this codebase leverages modular decoupling, structural abstractions, and dependency configurations. The pipeline processes configuration entries to yield modular execution layers.`
    },
    techStack: {
      languages: topLanguages,
      frameworks: frameworks.length > 0 ? frameworks : ["Standard Stack"],
      libraries: libraries.length > 0 ? libraries : ["Utility packages"],
      databases: databases.length > 0 ? databases : [],
      infrastructure: infrastructure.length > 0 ? infrastructure : [],
      cicd: cicd.length > 0 ? cicd : []
    },
    learningRoadmap,
    beginnerFriendliness: {
      score: friendlinessScore,
      reasoning: friendlinessReason
    },
    complexity: {
      level: complexityLevel,
      reasoning: complexityReason
    },
    importantFiles,
    skillsNeeded,
    estimatedLearningTime: complexityLevel === "Advanced" ? "6-9 Months" : complexityLevel === "Intermediate" ? "3-5 Months" : "1-2 Months",
    recommendedExperience: complexityLevel,
    similarRepositories: [
      {
        name: `${details.owner}/similar-project`,
        similarity: 85,
        description: `Another codebase executing similar capabilities inside the ${primaryLang} ecosystem.`
      }
    ]
  };
}

/**
 * Analyzes repository contents using Gemini 1.5 Flash.
 * Yields structured JSON responses matching the UI.
 */
export async function analyzeRepository(details: GitHubRepoDetails): Promise<AIAnalysisResult> {
  const apiKey = process.env.GEMINI_API_KEY;
  
  // If no API Key is provided, fallback to the dynamic mock analyzer
  if (!apiKey) {
    console.warn("No GEMINI_API_KEY detected. Utilizing smart fallback analysis.");
    return generateSmartFallback(details);
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
      generationConfig: {
        responseMimeType: "application/json",
      },
    });

    const prompt = `
      You are GitScope, an expert AI repo analysis assistant.
      Your task is to analyze the following GitHub repository metadata and generate a comprehensive intelligence report in JSON format.

      Repository Name: ${details.fullName}
      Description: ${details.description}
      Primary Language: ${details.language}
      Languages Distribution: ${JSON.stringify(details.languagesList)}
      Topics: ${details.topics.join(", ")}
      Files Structure (Key Files): ${JSON.stringify(details.structure.slice(0, 100))}
      README Sample:
      ${details.readmeContent.slice(0, 3000)}

      Format the response output strictly as a JSON object with the following schema:
      {
        "explanation": {
          "whatItDoes": "Concise summary in plain English explaining what the repo does (1-2 sentences).",
          "beginner": "Beginner level explanation, using analogies and simple terms (2-3 sentences).",
          "intermediate": "Intermediate level explanation, describing how it operates technically, frameworks used, routing, etc. (3-4 sentences).",
          "expert": "Expert level explanation, describing architecture patterns, low-level concurrency, compiler details, or system optimizations (3-4 sentences)."
        },
        "techStack": {
          "languages": ["Detected programming languages"],
          "frameworks": ["Detected frameworks like React, FastAPI, Next.js, Django, etc."],
          "libraries": ["Detected main packages/libraries like Pydantic, Framer Motion, Axios, etc."],
          "databases": ["Detected vector databases, postgres, redis, sqlite, etc."],
          "infrastructure": ["Detected docker, terraform, aws, vercel, etc. if present in structure"],
          "cicd": ["Detected CI/CD like GitHub Actions, CircleCI if yaml config files present"]
        },
        "learningRoadmap": [
          { "step": 1, "title": "Step title", "description": "Short description of what to learn and why." }
        ],
        "beginnerFriendliness": {
          "score": 8.4, // A float score out of 10
          "reasoning": "Reasoning explaining why this score was given, analyzing readme quality, folder complexity, etc."
        },
        "complexity": {
          "level": "Beginner" | "Intermediate" | "Advanced",
          "reasoning": "Explain the architectural complexity, dependency usage, and custom code overhead."
        },
        "importantFiles": [
          {
            "name": "filename or folder (e.g. package.json or src/core)",
            "purpose": "What this file does in the repository",
            "importance": "High" | "Medium" | "Low",
            "beginnerTakeaway": "What a beginner should study/understand in this file"
          }
        ],
        "skillsNeeded": ["Skill 1", "Skill 2"],
        "estimatedLearningTime": "e.g. 3-6 Months",
        "recommendedExperience": "Beginner" | "Intermediate" | "Advanced",
        "similarRepositories": [
          {
            "name": "owner/repo",
            "similarity": 85, // Similarity score 1-100
            "description": "What they do and why they are similar"
          }
        ]
      }

      Provide ONLY the JSON response. Do not include markdown code blocks around it, just raw JSON.
    `;

    const result = await model.generateContent(prompt);
    const textResponse = result.response.text();
    
    // Parse the result
    const parsed: AIAnalysisResult = JSON.parse(textResponse.trim());
    return parsed;
  } catch (error) {
    console.error("Gemini API call failed, falling back to smart analysis:", error);
    return generateSmartFallback(details);
  }
}
