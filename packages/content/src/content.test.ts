import { describe, expect, it } from 'vitest';
import { bandFor, content, isValidGrade, weightedAverage } from './index';

describe('grades helpers', () => {
  it('maps values to Colombian p