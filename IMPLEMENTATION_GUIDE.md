# GitScope - Complete Implementation Guide

This guide walks you through setting up, configuring, running, and deploying **GitScope** from scratch. 

---

## 📋 Prerequisites

Before starting, ensure you have the following installed on your machine:
* **Node.js** (v18.18.0 or higher recommended, Next.js 15 requires Node.js v18.17.0+)
* **npm** (v9+ or yarn / pnpm equivalents)
* A web browser

---

## 🛠️ Step 1: Project Location & File Check

The GitScope codebase is written inside your project subdirectory:
`C:\Users\user\.gemini\antigravity\scratch\gitscope`

Ensure you navigate into this directory before executing any command:
```powershell
cd C:\Users\user\.gemini\antigravity\scratch\gitscope
```

Verify that the following layout is present:
* `package.json`
* `tailwind.config.js`
* `postcss.config.js`
* `tsconfig.json`
* `next.config.js`
* `src/` (containing `app/`, `components/`, and `lib/`)

---

## 📦 Step 2: Dependency Installation

To install all runtime and developer dependencies configured in `package.json`, execute:

```powershell
npm install
```

This will download:
* **Next.js 15** & **React 19**
* **Framer Motion** (for page transition, shimmers, and score rollups)
* **Lucide React** (for dashboard metrics and indicators icons)
* **Google Generative AI SDK** (for communicating with Gemini 1.5 Flash)
* Tailwind utilities and TypeScript compiler types

---

## 🔑 Step 3: API Credentials Configuration

Create a `.env` file in the root directory:
`C:\Users\user\.gemini\antigravity\scratch\gitscope\.env`

Add the following environment variables:

```env
# 1. Google Gemini API Key
# Go to: https://aistudio.google.com/ and create a API key.
GEMINI_API_KEY=your_actual_gemini_api_key_here

# 2. GitHub Developer Access Token (Classic or Fine-Grained)
# Go to: GitHub.com -> Settings -> Developer Settings -> Personal Access Tokens.
# Note: No special scopes or permissions are required. It only reads public repositories metadata.
GITHUB_TOKEN=your_actual_github_token_here
```

### Why configure these?
* **Without GITHUB_TOKEN**: The application works but is capped by GitHub to **60 requests per hour**, which can be quickly exhausted. Setting this raises the limit to **5000 requests per hour**.
* **Without GEMINI_API_KEY**: The application will automatically fall back to the built-in Smart Mock Engine, generating realistic repository intelligence mock data so the app can be tested offline.

---

## 💻 Step 4: Local Development Run

To launch the hot-reloading development server:

```powershell
npm run dev
```

* Open your browser and navigate to **[http://localhost:3000](http://localhost:3000)**.
* Modify code in the `src/` folder. The page will reload automatically.

---

## 🏗️ Step 5: Verification & Production Build

To test that TypeScript compiling is fully compliant and that the production package bundles cleanly, execute:

```powershell
npm run build
```

This will run the Next.js production compiler, compiling all React elements and styling assets.
Once the build is complete, you can start the production server locally:

```powershell
npm run start
```

---

## ☁️ Step 6: Vercel Deployment

Deploying GitScope to Vercel takes less than two minutes:

### Option A: Vercel Dashboard (Recommended)
1. Commit the project to a GitHub repository (`git init`, `git add .`, `git commit`, `git push`).
2. Go to the [Vercel Dashboard](https://vercel.com/) and click **Add New** -> **Project**.
3. Select your repository.
4. Under **Environment Variables**, add:
   * `GEMINI_API_KEY`
   * `GITHUB_TOKEN`
5. Click **Deploy**. Vercel will build, optimize, and serve your app on a custom SSL subdomain.

### Option B: Vercel CLI
If you have Vercel CLI installed:
```powershell
# Install CLI if you don't have it
npm install -g vercel

# Run deploy from project root
vercel
```
Follow the CLI prompts, then add your environment keys inside the Vercel online dashboard.

---

## 🔍 Technical Implementation Summary

Here is a summary of the systems built inside GitScope:

1. **API Router (`src/app/api/analyze/route.ts`)**:
   * Accepts repository targets.
   * Leverages `github.ts` to fetch profiles.
   * Triggers `gemini.ts` to structure report JSONs.
2. **Offline Mock Engine (`src/lib/gemini.ts`)**:
   * Evaluates the files structure, primary languages, and topics to mock detailed profiles dynamically.
   * Serves pre-baked analyses for React, Next.js, and LangChain.
3. **Interactive UI (`src/components/`)**:
   * **`StructureVisualizer.tsx`**: Compiles file arrays into recursive interactive nodes.
   * **`CanIBuildThis.tsx`**: Toggles checked skills, calculating match coefficients.
   * **`LearningRoadmap.tsx`**: Tracks onboarding checklists.
   * **`ScoresSection.tsx`**: Animates SVG dashoffset for health scores.
