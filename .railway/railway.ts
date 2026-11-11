import { defineRailway, github, project, service } from "railway/iac";
// This repository manages only its own resources in the environment. Other
// repositories export their own partial name.
// See https://docs.railway.com/infrastructure-as-code#multi-repo-projects
export const partial = "web";
export default defineRailway(() => {
  const web = service("web", {
    source: github("dwalsh8716-collab/Jobstodoincodex", { branch: "main", checkSuites: false }),
    build: { buildCommand: "npm run build", buildEnvironment: "V3", builder: "NIXPACKS" },
    start: "npm run start -- --hostname 0.0.0.0 --port ${PORT:-3000}",
    healthcheck: "/api/health",
    deploy: { restartPolicyType: "ON_FAILURE", restartPolicyMaxRetries: 10 },
    replicas: { "sfo": 1 },
    domains: ["essentialresourcing.co.uk", "www.essentialresourcing.co.uk"],
  });

  return project("essential-resourcing", {
    variables: { managed: false },
    resources: [web],
  });
});
