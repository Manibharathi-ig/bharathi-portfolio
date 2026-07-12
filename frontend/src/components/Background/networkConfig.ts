// networkConfig.ts
// Defines the architecture-network nodes and how their layout "morphs"
// as the user scrolls through each section (phase).

export type NodeId =
  | "core"
  | "database"
  | "cloud"
  | "backend"
  | "mobile"
  | "analytics"
  | "webclient";

export interface NetworkNode {
  id: NodeId;
  label: string;
  color: string; // hex, used for glow + particle tint
}

export const NODES: NetworkNode[] = [
  { id: "core", label: "Core", color: "#5ec8ff" },
  { id: "database", label: "Database", color: "#7fd8ff" },
  { id: "cloud", label: "Cloud", color: "#8fb8ff" },
  { id: "backend", label: "Backend API", color: "#6ec1ff" },
  { id: "mobile", label: "Mobile App", color: "#9fd0ff" },
  { id: "analytics", label: "Analytics", color: "#7cc9ff" },
  { id: "webclient", label: "Web Client", color: "#66c7ff" },
];

// Every edge that should carry traveling "data packet" particles.
export const EDGES: [NodeId, NodeId][] = [
  ["core", "database"],
  ["core", "cloud"],
  ["core", "backend"],
  ["core", "mobile"],
  ["core", "analytics"],
  ["core", "webclient"],
  ["backend", "database"],
  ["backend", "cloud"],
];

// Section id -> which nodes are emphasized + a radius multiplier.
// The scene reads this via ScrollTrigger and lerps toward it, it never
// hard-cuts, so the network "evolves" rather than resets.
export const PHASES: Record<
  string,
  { emphasize: NodeId[]; radius: number; spin: number }
> = {
  hero: { emphasize: ["core"], radius: 4.2, spin: 0.05 },
  about: { emphasize: ["core", "backend", "cloud"], radius: 4.6, spin: 0.06 },
  skills: { emphasize: ["backend", "database"], radius: 4.0, spin: 0.08 },
  projects: { emphasize: ["webclient", "mobile", "core"], radius: 5.2, spin: 0.05 },
  services: { emphasize: ["analytics", "cloud"], radius: 4.4, spin: 0.07 },
  experience: { emphasize: ["backend", "database", "cloud"], radius: 4.1, spin: 0.05 },
  contact: { emphasize: ["core"], radius: 3.2, spin: 0.03 },
};