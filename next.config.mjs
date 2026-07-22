/** @type {import('next').NextConfig} */
const isGithubActions = process.env.GITHUB_ACTIONS === "true";
const repo = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "";
const owner = process.env.GITHUB_REPOSITORY_OWNER ?? "";
const isUserOrOrgPagesRepo = repo.toLowerCase() === `${owner.toLowerCase()}.github.io`;

const nextConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  basePath: isGithubActions && !isUserOrOrgPagesRepo ? `/${repo}` : "",
  assetPrefix: isGithubActions && !isUserOrOrgPagesRepo ? `/${repo}/` : "",
  images: {
    // Required for static export / GitHub Pages.
    unoptimized: true,
  },
};

export default nextConfig;
