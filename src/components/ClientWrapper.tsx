"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Terminal, AlertTriangle, RefreshCw } from "lucide-react";

import HeroSection from "./HeroSection";
import LoadingState from "./LoadingState";
import RepositoryOverview from "./RepositoryOverview";
import AIExplanation from "./AIExplanation";
import TechStack from "./TechStack";
import ScoresSection from "./ScoresSection";
import LearningRoadmap from "./LearningRoadmap";
import ImportantFiles from "./ImportantFiles";
import CanIBuildThis from "./CanIBuildThis";
import StructureVisualizer from "./StructureVisualizer";
import SimilarRepositories from "./SimilarRepositories";

import { GitHubRepoDetails } from "@/lib/github";
import { AIAnalysisResult } from "@/lib/gemini";
import { Button } from "./ui/button";

interface AnalysisData {
  details: GitHubRepoDetails;
  analysis: AIAnalysisResult;
}

export default function ClientWrapper() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<AnalysisData | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleSearch = async (searchUrl: string) => {
    setIsLoading(true);
    setError(null);
    setData(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: searchUrl }),
      });

      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.error || "An error occurred while fetching analysis.");
      }

      setData(json);
      
      // Smooth scroll to results once loaded
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);

    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to analyze repository. Please double check the URL or try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setData(null);
    setError(null);
  };

  return (
    <div className="w-full flex flex-col items-center">
      
      {/* Search Layout */}
      {!data && !isLoading && (
        <HeroSection onSearch={handleSearch} isLoading={isLoading} />
      )}

      {/* Loading Skeleton Grid */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-6xl px-6 py-12"
          >
            <LoadingState />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error Alert Box */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-2xl px-6 py-8 mt-12 bg-rose-500/10 border border-rose-500/30 rounded-xl flex flex-col items-center justify-center text-center gap-4"
          >
            <AlertTriangle className="w-12 h-12 text-rose-400" />
            <h3 className="text-lg font-bold font-sans text-slate-100">Analysis Failed</h3>
            <p className="text-sm font-mono text-slate-300 max-w-md">{error}</p>
            <Button onClick={handleReset} variant="outline" className="mt-2 flex items-center gap-2">
              <RefreshCw className="w-4 h-4" /> Try Again
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results Workspace */}
      {data && (
        <motion.div
          ref={resultsRef}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-6xl px-6 py-12 flex flex-col gap-8 scroll-mt-6"
        >
          {/* Header Controls */}
          <div className="w-full flex items-center justify-between border-b border-border pb-6">
            <div className="flex items-center gap-2 font-mono text-sm text-slate-400">
              <Terminal className="w-4 h-4 text-primary" />
              <span>gitscope://workspace/{data.details.owner}/{data.details.name}</span>
            </div>
            
            <Button onClick={handleReset} variant="outline" className="h-8 text-xs font-mono">
              Analyze Another Repo
            </Button>
          </div>

          {/* Repo Basic Stats Metadata */}
          <RepositoryOverview details={data.details} />

          {/* Core Analytics Blocks Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Block Column: Analysis, Tech Stack, Roadmap, Tree Visualizer */}
            <div className="lg:col-span-2 flex flex-col gap-8">
              
              {/* AI explanations */}
              <AIExplanation explanation={data.analysis.explanation} />
              
              {/* Tech Stack detection */}
              <TechStack tech={data.analysis.techStack} />
              
              {/* Timeline Roadmap */}
              <LearningRoadmap roadmap={data.analysis.learningRoadmap} />
              
              {/* Repo Folder Structure Visualizer */}
              <StructureVisualizer structure={data.details.structure} defaultBranch={data.details.defaultBranch} />
              
            </div>

            {/* Right Block Column: Health, Skill card, Important files, Similar repos */}
            <div className="flex flex-col gap-8">
              
              {/* Gauges & Scores */}
              <ScoresSection
                healthScore={data.analysis.beginnerFriendliness.score ? Math.round(90 - (10 - data.analysis.beginnerFriendliness.score) * 2) : 85} // calculate health based on commits and stats or default
                beginner={data.analysis.beginnerFriendliness}
                complexity={data.analysis.complexity}
                commitCount={data.details.commitCount30Days}
                openIssues={data.details.openIssues}
                forks={data.details.forks}
                stars={data.details.stars}
              />
              
              {/* Skill validator card */}
              <CanIBuildThis
                skills={data.analysis.skillsNeeded}
                learningTime={data.analysis.estimatedLearningTime}
                experience={data.analysis.recommendedExperience}
              />
              
              {/* Essential Files Analysis */}
              <ImportantFiles files={data.analysis.importantFiles} />
              
              {/* Similar repositories discovery */}
              <SimilarRepositories repos={data.analysis.similarRepositories} />
              
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
