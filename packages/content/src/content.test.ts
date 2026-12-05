import { describe, expect, it } from 'vitest';
import { bandFor, content, isValidGrade, weightedAverage } from './index';

describe('grades helpers', () => {
  it('maps values to Colombian performance bands', 
    expect(isValidGrade(Number.NaN)).toBe(false);
  });

  it('normalises weights', () => {
    expect(weightedAverage([{ value: 4.5, weight: 40 }, { value: 3.8, weight: 60 }])).toBe(4.08);
    expect(weightedAverage([{ value: 5, weight: 1 }, { value: 3, weight: 1 }])).toBe(4);
    expect(weightedAverage([])).toBe(0);
  });
});
gth(1);
  });

  it('never claims a target as available', () => {
    for (const s of content.status) expect(['available', 'in-progress', 'roadmap', 'target']).toContain(s.status);
  });
});
