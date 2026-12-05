import { describe, expect, it } from 'vitest';
import { bandFor, content, isValidGrade, weightedAverage } from './index';

describe('grades helpers', () => {
  it('maps values to Colombian performance bands', 
    expect(isValidGrade(Number.NaN)).toBe(false);
  });

  it('normalises weights', () => {
    expect(weightedAverage([{ value: 4.5, weight: 40 }, { valu
