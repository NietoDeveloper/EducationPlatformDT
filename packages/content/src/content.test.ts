import { describe, expect, it } from 'vitest';
import { bandFor, content, isValidGrade, weightedAverage } from './index';

describe('grades helpers', () => {
  it('maps values to Colombian performance bands', () => {
    expect(bandFor(2.9)).toBe('Bajo');
    expect(bandFor(3)).toBe('Básico');
    expect(bandFor(4)).toBe('Alto');
    expect(bandFor(4.6)).toBe('Superior');
    expect(bandFor(5)).toBe('Superior');
  });

  it('validates the 1.0–5.0 scale', () => {
    expect(isValidGrade(1)).toBe(true);
    expect(isValidGrade(5)).toBe(true);
describe('site content', () => {
  it('has the sections the site renders', () => {
    expect(content.steps).toHaveLength(4);
    expect(content.plans.length).toBeGr