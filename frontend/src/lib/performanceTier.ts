// performanceTier.ts
// Cheap heuristic device-tier detection + reduced-motion check.
// No external deps — runs once on mount.

export type Tier = "low" | "mid" | "high";

export function getDeviceTier(): Tier {
  if (typeof window === "undefined") return "mid";

  const cores = navigator.hardwareConcurrency || 4;
  const mem = (navigator as any).deviceMemory || 4;
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  const dpr = window.devicePixelRatio || 1;

  if (isMobile && (cores <= 4 || mem <= 4)) return "low";
  if (cores <= 4 || mem <= 4 || dpr > 2.5) return "mid";
  return "high";
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Particle / node counts scaled per tier.
export const TIER_SETTINGS: Record<
  Tier,
  { packetParticles: number; dpr: [number, number]; introParticles: number }
> = {
  low: { packetParticles: 40, dpr: [1, 1], introParticles: 300 },
  mid: { packetParticles: 90, dpr: [1, 1.5], introParticles: 800 },
  high: { packetParticles: 160, dpr: [1, 2], introParticles: 1500 },
};