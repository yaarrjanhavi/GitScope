"use client";

import React, { useState, useMemo } from "react";
import { Folder, FolderOpen, FileText, ChevronRight, ChevronDown, ListTree } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

interface StructureFile {
  path: string;
  type: string;
}

interface TreeNode {
  name: string;
  path: string;
  type: "file" | "dir";
  children?: TreeNode[];
}

interface StructureVisualizerProps {
  structure: StructureFile[];
  defaultBranch: string;
}

// Recursive Tree Node Renderer Component
function FileNode({ node, depth = 0 }: { node: TreeNode; depth: number }) {
  const [isOpen, setIsOpen] = useState(depth === 0); // Open the first level by default
  const hasChildren = node.children && node.children.length > 0;

  const handleToggle = (e: React.MouseEvent) => {
    if (node.type === "dir") {
      e.stopPropagation();
      setIsOpen(!isOpen);
    }
  };

  return (
    <div className="flex flex-col select-none">
      
      {/* Node Row */}
      <div
        onClick={handleToggle}
        style={{ paddingLeft: `${depth * 14}px` }}
        className={`flex items-center gap-1.5 py-1 px-2 rounded cursor-pointer transition-colors font-mono text-xs ${
          node.type === "dir"
            ? "hover:bg-slate-900/60 text-slate-300"
            : "hover:bg-slate-900/40 text-slate-400"
        }`}
      >
        {node.type === "dir" ? (
          <>
            <span className="text-slate-500 shrink-0">
              {isOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
            </span>
            <span className="text-primary shrink-0">
              {isOpen ? <FolderOpen className="w-4 h-4 fill-primary/10" /> : <Folder className="w-4 h-4 fill-primary/10" />}
            </span>
            <span className="font-semibold text-slate-200">{node.name}/</span>
          </>
        ) : (
          <>
            <span className="w-3.5 shrink-0" /> {/* indent file align */}
            <span className="text-slate-500 shrink-0">
              <FileText className="w-4 h-4" />
            </span>
            <span className="truncate">{node.name}</span>
          </>
        )}
      </div>

      {/* Children list */}
      {node.type === "dir" && isOpen && hasChildren && (
        <div className="flex flex-col border-l border-border/20 ml-[23px] my-0.5 pl-0.5">
          {node.children!.map((child) => (
            <FileNode key={child.path} node={child} depth={depth + 1} />
          ))}
        </div>
      )}

    </div>
  );
}

export default function StructureVisualizer({ structure, defaultBranch }: StructureVisualizerProps) {
  
  // Transform flat structure array to nested tree memoized
  const treeRoot = useMemo(() => {
    const root: TreeNode = { name: "root", path: "", type: "dir", children: [] };
    
    // Sort paths alphabetically to keep hierarchy consistent
    const sortedStructure = [...structure].sort((a, b) => a.path.localeCompare(b.path));

    // We cap total rendered paths in structure to avoid UI locking on massive codebases
    const maxPaths = sortedStructure.slice(0, 200);

    for (const item of maxPaths) {
      const parts = item.path.split("/");
      let current = root;
      
      for (let i = 0; i < parts.length; i++) {
        const part = parts[i];
        const currentPath = parts.slice(0, i + 1).join("/");
        
        let child = current.children?.find(c => c.name === part);
        if (!child) {
          child = {
            name: part,
            path: currentPath,
            type: (i === parts.length - 1) ? (item.type as "file" | "dir") : "dir",
            children: (i === parts.length - 1 && item.type === "file") ? undefined : [],
          };
          current.children?.push(child);
        }
        current = child;
      }
    }

    // Sort: directories first, then files
    const sortTree = (node: TreeNode) => {
      if (node.children) {
        node.children.sort((a, b) => {
          if (a.type !== b.type) {
            return a.type === "dir" ? -1 : 1;
          }
          return a.name.localeCompare(b.name);
        });
        node.children.forEach(sortTree);
      }
    };
    sortTree(root);

    return root;
  }, [structure]);

  return (
    <Card className="border-border bg-slate-900/40">
      
      <CardHeader>
        <div className="flex items-center gap-2 text-primary font-mono text-xs font-semibold uppercase tracking-wider">
          <ListTree className="w-3.5 h-3.5" />
          Workspace Map
        </div>
        <CardTitle className="text-xl font-bold font-sans text-slate-100 mt-1 flex items-center justify-between">
          <span>Repository Structure</span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-slate-950 border border-border text-slate-500 font-mono">
            branch: {defaultBranch}
          </span>
        </CardTitle>
      </CardHeader>

      <CardContent className="pt-2">
        <div className="border border-border/20 rounded-lg p-4 bg-slate-950/20 max-h-[450px] overflow-y-auto">
          {treeRoot.children && treeRoot.children.length > 0 ? (
            treeRoot.children.map((child) => (
              <FileNode key={child.path} node={child} depth={0} />
            ))
          ) : (
            <p className="text-slate-500 font-mono text-xs text-center py-4">
              Empty repository structure details.
            </p>
          )}
          {structure.length > 200 && (
            <div className="text-[10px] text-slate-500 font-mono mt-4 text-center border-t border-border/10 pt-2 italic">
              Showing top 200 entries out of {structure.length} total files.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
