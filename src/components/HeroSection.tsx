"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Search, Github, Cpu, Sparkles, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface HeroSectionProps {
  onSearch: (url: string) => void;
  isLoading: boolean;
}

export default function HeroSection({ onSearch, isLoading }: HeroSectionProps) {
  const [url, setUrl] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      onSearch(url.trim());
    }
  };

  const handleExampleClick = (exampleUrl: string) => {
    setUrl(exampleUrl);
    onSearch(exampleUrl);
  };

  return (
    <section className="relative w-full max-w-5xl mx-auto pt-24 pb-16 px-6 flex flex-col items-center justify-center text-center overflow-hidden z-10">
      
      {/* Decorative Dot Grid Background */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none -z-10" />

      {/* Floating Code Snippets for Premium Developer Look */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 0.15, y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-12 left-6 text-left font-mono text-xs text-primary hidden md:block select-none"
      >
        <pre>{`const platform = new GitScope();\nawait platform.initialize();`}</pre>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 0.15, y: [0, 8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-16 right-6 text-left font-mono text-xs text-primary hidden md:block select-none"
      >
        <pre>{`import { gemini } from "@google/ai";\nconst report = await gemini.analyze(repo);`}</pre>
      </motion.div>

      {/* Header Glow Badge */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-mono font-semibold mb-6 shadow-[0_0_15px_rgba(6,182,212,0.1)]"
      >
        <Sparkles className="w-3.5 h-3.5 animate-pulse" />
        AI-Powered Repository Intelligence
      </motion.div>

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="text-6xl md:text-8xl font-bold font-sans tracking-tight text-slate-100 text-glow"
      >
        GitScope
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-lg md:text-2xl text-slate-400 mt-4 max-w-xl font-mono"
      >
        Understand any GitHub repository in seconds.
      </motion.p>

      {/* Input Field Form */}
      <motion.form
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        onSubmit={handleSubmit}
        className="w-full max-w-2xl mt-10"
      >
        <div className="relative flex items-center p-1 bg-slate-950 border border-border rounded-xl shadow-[0_0_30px_rgba(0,0,0,0.5)] focus-within:border-primary/50 focus-within:shadow-[0_0_25px_rgba(6,182,212,0.15)] transition-all duration-300">
          <div className="pl-4 text-slate-400 pointer-events-none">
            <Search className="w-5 h-5" />
          </div>
          
          <Input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Paste a GitHub URL (e.g. facebook/react)"
            className="flex-1 bg-transparent border-0 ring-0 focus-visible:ring-0 focus-visible:border-0 pl-3 text-slate-200"
            disabled={isLoading}
          />
          
          <Button
            type="submit"
            variant="cyan"
            disabled={isLoading || !url.trim()}
            className="rounded-lg h-9 px-5 flex items-center gap-1.5"
          >
            {isLoading ? (
              <span className="flex items-center gap-1.5">
                <Cpu className="w-4 h-4 animate-spin" />
                Analyzing
              </span>
            ) : (
              <span className="flex items-center gap-1.5">
                <Terminal className="w-4 h-4" />
                Scope Repo
              </span>
            )}
          </Button>
        </div>
      </motion.form>

      {/* Example Repositories */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mt-8 flex flex-col md:flex-row items-center gap-3 text-xs font-mono"
      >
        <span className="text-slate-500">Or try one of these:</span>
        <div className="flex flex-wrap gap-2 justify-center">
          {[
            { label: "facebook/react", url: "https://github.com/facebook/react" },
            { label: "vercel/next.js", url: "https://github.com/vercel/next.js" },
            { label: "langchain-ai/langchain", url: "https://github.com/langchain-ai/langchain" },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => handleExampleClick(item.url)}
              disabled={isLoading}
              className="px-3 py-1.5 rounded-md border border-border bg-slate-900/50 text-slate-400 hover:text-primary hover:border-primary/50 transition-all duration-200 flex items-center gap-1 cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
            >
              <Github className="w-3.5 h-3.5" />
              {item.label}
            </button>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
