import type { GradeBand } from './types';

/** Typical Colombian scale: 1.0–5.0 with four performance bands. Used by the on-page demo. */
export const DEMO_SCALE = { min: 1, max: 5, passing: 3 } as const;

export const DEMO_BANDS: readonly GradeBand[] = [
  { name: 'Bajo', from: 1 },