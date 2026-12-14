import { personal } from "../data/portfolio";

export async function getRepositories() {
  const username = personal.githubUsername;
  if (!username || username === "YOUR_GITHUB_USERNAME") return { repos: [], message: "Add your GitHub username in src/data/portfolio.js to load your repositories." };
  const response = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`);
  if (!response.ok) throw new Error("Could not load GitHub repositories. Check the username or try again later.");
  const repos = await response.json();
  return { repos, message: "" };
}
