# GitScope 🔎

**GitScope** is an AI-powered repository intelligence platform designed to help developers instantly understand unfamiliar GitHub codebases. Just paste a GitHub URL and receive a comprehensive breakdown of what the repository does, its tech stack, difficulty, learning roadmaps, health scores, key configuration files, and an interactive skill check dashboard.

Developed for modern engineers, GitScope cuts down the open-source onboarding curve from days to seconds.

---

## 🚀 Key Features

* **Instant Repository Profiler**: Evaluates stars, forks, open issues, language metrics, and last-updated states.
* **Multi-Level AI Explanations**: Seamlessly toggle between **Beginner** (analogies), **Intermediate** (operational flow), and **Expert** (architectural details) summaries.
* **Tech Stack Detection**: Automatically parses configurations to identify languages, frameworks, databases, and CI/CD tools.
* **Interactive Onboarding Roadmap**: Provides a sequential timeline of steps needed to master the repository's technology stack.
* **Health & Accessibility Audits**: Calculates code health scores and beginner-friendliness metrics with details explaining the score.
* **Config Inspector**: Surfaces and breaks down files like `package.json`, `tsconfig.json`, `Dockerfile`, and workflows.
* **Interactive Skill Matcher**: Lets you check off skills you have to dynamically see your repository match percentage.
* **Structure Visualizer**: Compiles flat file list pathways into an interactive, expandable tree node view.
* **Fail-Safe Intelligent Engine**: Works out of the box using built-in mock intelligence if Gemini API keys or rate limits are reached, with pre-baked high-fidelity analyses for `react`, `next.js`, and `langchain`.

---

## 🛠️ Tech Stack

* **Framework**: [Next.js 15](https://nextjs.org/) (App Router, Server Actions, React 19)
* **Language**: [TypeScript](https://www.typescriptlang.org/)
* **Styling**: [Tailwind CSS v3](https://tailwindcss.com/)
* **Animations**: [Framer Motion](https://www.framer.com/motion/)
* **Icons**: [Lucide React](https://lucide.dev/)
* **AI Model**: [Google Gemini 1.5 Flash](https://ai.google.dev/) via `@google/generative-ai`

---

## ⚙️ Environment Variables

Create a `.env` file in the root folder of the project:

```env
# Google Gemini API Key for AI explanations (Required for live generation)
# Obtain from: https://aistudio.google.com/
GEMINI_API_KEY=your_gemini_api_key_here

# GitHub Access Token (Highly Recommended to increase rate limits to 5000 requests/hr)
# Obtain from: GitHub Settings -> Developer Settings -> Personal Access Tokens (Classic or Fine-Grained)
GITHUB_TOKEN=your_github_token_here
```

*Note: If no API keys are provided, GitScope will automatically activate its smart offline simulation engines so the website remains fully interactive and testable.*

---

## 📦 Installation & Setup

1. **Clone or Navigate to the Workspace**:
   ```bash
   cd gitscope
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Run the Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Production Build**:
   ```bash
   npm run build
   npm run start
   ```

---

## 📁 Repository Structure

```
gitscope/
├── src/
│   ├── app/
│   │   ├── api/analyze/route.ts  # Fetches and performs AI mapping
│   │   ├── globals.css           # Grid styles & cyan neon glows
│   │   ├── layout.tsx            # Theme fonts configurations
│   │   └── page.tsx              # Main application entrypoint
│   ├── components/
│   │   ├── ui/                   # Reusable atomic visual controls
│   │   │   ├── badge.tsx
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── progress.tsx
│   │   │   ├── skeleton.tsx
│   │   │   └── tabs.tsx
│   │   ├── AIExplanation.tsx     # Tabbed multi-tier descriptions
│   │   ├── CanIBuildThis.tsx     # Skill checklist match meter
│   │   ├── ClientWrapper.tsx     # Handles app view states & triggers
│   │   ├── HeroSection.tsx       # Stunning landing search banner
│   │   ├── ImportantFiles.tsx    # Details on configurations
│   │   ├── LearningRoadmap.tsx   # vertical checkable timeline roadmap
│   │   ├── LoadingState.tsx      # Skeleton loader templates
│   │   ├── RepositoryOverview.tsx# Github statistic cards
│   │   ├── ScoresSection.tsx     # Health gauge & complexity score indicators
│   │   ├── SimilarRepositories.tsx# Related repo lists
│   │   └── StructureVisualizer.tsx# Nested interactive folder tree
│   └── lib/
│       ├── gemini.ts             # Gemini LLM orchestration & offline fallbacks
│       ├── github.ts             # REST & Content API requests parser
│       └── utils.ts              # tailwind-merge and formatter aids
├── package.json                  # Dependencies & start scripts
├── tailwind.config.js            # Color palettes and fonts map
└── tsconfig.json                 # TypeScript compiler setup
```

---

## ⚡ Deployment on Vercel

The application is fully compatible and optimized for instant deployment on [Vercel](https://vercel.com/):

1. Commit your codebase to a GitHub repository.
2. Link the repository to your Vercel Dashboard.
3. Configure the environment variables (`GEMINI_API_KEY`, `GITHUB_TOKEN`) in the project settings.
4. Click **Deploy**. Vercel will auto-configure Next.js builds.

---

## 🔮 Future Roadmap

* **Deep File-Level Search**: Allow developers to query specific files using Gemini vector embeddings search.
* **PR Complexity Assessor**: Scan open Pull Requests and calculate how long they will take to review.
* **Automated Setup Sandbox**: Spin up remote containers directly from GitScope to test repositories in the browser.
