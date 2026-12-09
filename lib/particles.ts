/**
 * Deterministic pseudo-random number generator in [0, 1) so particle
 * layouts remain pure during React render and consistent across SSR/CSR.
 */
export function seededUnit(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}
