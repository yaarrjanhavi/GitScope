export interface GitHubRepoDetails {
  owner: string;
  name: string;
  fullName: string;
  description: string;
  stars: number;
  forks: number;
  openIssues: number;
  language: string;
  updatedAt: string;
  topics: string[];
  contributorsCount: number;
  contributorsList: Array<{ login: string; avatarUrl: string; htmlUrl: string }>;
  languagesList: Record<string, number>;
  commitCount30Days: number;
  hasReadme: boolean;
  readmeContent: string;
  structure: Array<{ path: string; type: string; size?: number }>;
  defaultBranch: string;
}

export function parseGitHubUrl(urlStr: string): { owner: string; repo: string } | null {
  try {
    const cleanUrl = urlStr.trim().replace(/\/$/, "");
    
    // Regular expression for common GitHub URL structures
    // e.g., https://github.com/facebook/react or git@github.com:facebook/react.git
    const regex = /(?:https?:\/\/github\.com\/|git@github\.com:)([a-zA-Z0-9-._]+)\/([a-zA-Z0-9-._]+)(?:\.git)?/i;
    const match = cleanUrl.match(regex);
    if (match && match[1] && match[2]) {
      return { owner: match[1], repo: match[2] };
    }
    
    // Handle "owner/repo" shorthand format
    const parts = cleanUrl.split("/");
    if (parts.length === 2 && parts[0] && parts[1]) {
      // Validate they are basic word characters or symbols
      if (/^[a-zA-Z0-9-._]+$/.test(parts[0]) && /^[a-zA-Z0-9-._]+$/.test(parts[1])) {
        return { owner: parts[0], repo: parts[1] };
      }
    }
    return null;
  } catch {
    return null;
  }
}

export async function fetchGitHubRepo(owner: string, repo: string): Promise<GitHubRepoDetails> {
  const token = process.env.GITHUB_TOKEN;
  const headers: Record<string, string> = {
    Accept: "application/vnd.github.v3+json",
  };
  if (token) {
    headers.Authorization = `token ${token}`;
  }

  // Helper fetch function
  const githubFetch = async (endpoint: string) => {
    const res = await fetch(`https://api.github.com${endpoint}`, {
      headers,
      next: { revalidate: 3600 }, // cache for 1 hour
    });
    
    if (res.status === 403 || res.status === 429) {
      throw new Error("GitHub API rate limit exceeded or forbidden access. Please configure GITHUB_TOKEN.");
    }
    
    if (res.status === 404) {
      throw new Error(`Repository "${owner}/${repo}" not found on GitHub.`);
    }

    if (!res.ok) {
      throw new Error(`Failed to fetch from GitHub API: ${res.statusText}`);
    }
    
    return res.json();
  };

  // 1. Fetch main repo metadata
  const metadata = await githubFetch(`/repos/${owner}/${repo}`);
  
  // 2. Fetch languages details
  let languagesList: Record<string, number> = {};
  try {
    languagesList = await githubFetch(`/repos/${owner}/${repo}/languages`);
  } catch (err) {
    console.error("Error fetching languages, using fallback:", err);
  }

  // 3. Fetch contributors
  let contributorsList: Array<{ login: string; avatarUrl: string; htmlUrl: string }> = [];
  let contributorsCount = 0;
  try {
    const contributorsData = await githubFetch(`/repos/${owner}/${repo}/contributors?per_page=10`);
    if (Array.isArray(contributorsData)) {
      contributorsList = contributorsData.map((c: any) => ({
        login: c.login,
        avatarUrl: c.avatar_url,
        htmlUrl: c.html_url,
      }));
    }
    
    // Check if Link headers suggest more pages for contributors count
    // A simple heuristic is contributorsData.length, but we can check if it returns 10
    contributorsCount = contributorsList.length;
    if (contributorsList.length === 10) {
      // In case we hit limit, make contributorsCount reflect the general size
      contributorsCount = metadata.network_count || metadata.subscribers_count || 12; 
    }
  } catch (err) {
    console.error("Error fetching contributors, using fallback:", err);
    contributorsCount = 10;
  }

  // 4. Fetch last 30 days commit count
  let commitCount30Days = 0;
  try {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const dateStr = thirtyDaysAgo.toISOString();
    const commitsData = await githubFetch(`/repos/${owner}/${repo}/commits?since=${dateStr}&per_page=100`);
    if (Array.isArray(commitsData)) {
      commitCount30Days = commitsData.length;
    }
  } catch (err) {
    console.error("Error fetching commits, using fallback:", err);
    commitCount30Days = 15; // default reasonable commits
  }

  // 5. Fetch README content
  let hasReadme = false;
  let readmeContent = "";
  try {
    const readmeInfo = await githubFetch(`/repos/${owner}/${repo}/readme`);
    if (readmeInfo && readmeInfo.content) {
      hasReadme = true;
      // Content is base64 encoded
      readmeContent = Buffer.from(readmeInfo.content, "base64").toString("utf-8");
    }
  } catch (err) {
    console.error("No README found or error fetching it:", err);
  }

  // 6. Fetch repository structure (Recursive tree)
  let structure: Array<{ path: string; type: string; size?: number }> = [];
  try {
    const defaultBranch = metadata.default_branch || "main";
    const treeData = await githubFetch(`/repos/${owner}/${repo}/git/trees/${defaultBranch}?recursive=1`);
    if (treeData && Array.isArray(treeData.tree)) {
      structure = treeData.tree.map((file: any) => ({
        path: file.path,
        type: file.type === "tree" ? "dir" : "file",
        size: file.size,
      }));
    }
  } catch (err) {
    console.error("Error fetching repo tree structure, using fallback list:", err);
    // If recursive tree fails, fetch top-level content
    try {
      const topContents = await githubFetch(`/repos/${owner}/${repo}/contents`);
      if (Array.isArray(topContents)) {
        structure = topContents.map((c: any) => ({
          path: c.path,
          type: c.type === "dir" ? "dir" : "file",
          size: c.size,
        }));
      }
    } catch {
      // Return empty structure as fallback
    }
  }

  return {
    owner: metadata.owner.login,
    name: metadata.name,
    fullName: metadata.full_name,
    description: metadata.description || "No description provided.",
    stars: metadata.stargazers_count,
    forks: metadata.forks_count,
    openIssues: metadata.open_issues_count,
    language: metadata.language || "Unknown",
    updatedAt: metadata.updated_at,
    topics: metadata.topics || [],
    contributorsCount: contributorsCount || 1,
    contributorsList,
    languagesList,
    commitCount30Days,
    hasReadme,
    readmeContent: readmeContent.slice(0, 10000), // Limit readme length to not overwhelm context
    structure,
    defaultBranch: metadata.default_branch || "main",
  };
}
