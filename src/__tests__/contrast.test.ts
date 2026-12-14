import { describe, expect, it, vi } from 'vitest';
import {
  downloadSvgFile,
  evaluateCombination,
  formatCombinationCaption,
  getAccessibleTextOn,
  getContrastRatio,
  pickRandomCompliantCombination,
} from '../utils/contrast';
import { COLOR_BY_ID } from '../data/brandData';

describe('contrast utils (WCAG 2.1)', () => {
  it('computes exact extreme WCAG contrast ratios', () => {
    expect(getContrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21, 2);
    expect(getContrastRatio('#FFFFFF', '#000000')).toBeCloseTo(21, 2);
    expect(getContrastRatio('#720D35', '#720D35')).toBeCloseTo(1, 5);
  });

  it('is symmetric regardless of color order or hex casing', () => {
    const ab = getContrastRatio('#720D35', '#f2e66d');
    const ba = getContrastRatio('#F2E66D', '#720d35');
    expect(ab).toBeCloseTo(ba, 5);
    expect(ab).toBeGreaterThan(8);
  });

  it('evaluates a reference BLOOM lockup as fully compliant', () => {
    const report = evaluateCombination(
      COLOR_BY_ID['citron-givre'].hex,
      COLOR_BY_ID['rose-givre'].hex,
      COLOR_BY_ID['cerise-noire'].hex,
      true,
    );
    expect(report.isFullyCompliant).toBe(true);
    expect(report.inkPassesText).toBe(true);
    expect(report.olivePassesGraphic).toBe(true);
    expect(report.levelLabel).toBe('Contraste conforme');
  });

  it('evaluates monochrome lockups with dedicated compliant label', () => {
    const report = evaluateCombination('#111111', '#111111', '#FFFFFF', true);
    expect(report.isFullyCompliant).toBe(true);
    expect(report.levelLabel).toBe('Encre en aplat conforme');
  });

  it('flags unreadable combinations when both ink and olive fail 3:1', () => {
    const report = evaluateCombination('#FFFFFF', '#F2E66D', '#FFFFFF', false);
    expect(report.isFullyCompliant).toBe(false);
    expect(report.inkPassesGraphic).toBe(false);
    expect(report.olivePassesGraphic).toBe(false);
    expect(report.levelLabel).toBe('Illisible');
  });

  it('flags baseline insufficiency when ink is between 3:1 and 4.5:1', () => {
    // Framboise (#D42F70) on Rose givré (#EBC7DE) or Citron givré (#F2E66D)
    // Framboise on Citron givré: let's verify ratio is between 3.0 and 4.5
    const ratio = getContrastRatio('#D42F70', '#F2E66D');
    expect(ratio).toBeGreaterThanOrEqual(3.0);
    expect(ratio).toBeLessThan(4.5);

    const withBaseline = evaluateCombination('#D42F70', '#720D35', '#F2E66D', true);
    expect(withBaseline.isFullyCompliant).toBe(false);
    expect(withBaseline.levelLabel).toBe('Baseline insuffisante');

    const withoutBaseline = evaluateCombination('#D42F70', '#720D35', '#F2E66D', false);
    expect(withoutBaseline.isFullyCompliant).toBe(true);
  });

  it('flags weak olive fruit contrast when ink passes but olive fails 3:1', () => {
    const report = evaluateCombination('#111111', '#F2E66D', '#FFFFFF', false);
    expect(report.inkPassesGraphic).toBe(true);
    expect(report.olivePassesGraphic).toBe(false);
    expect(report.isFullyCompliant).toBe(false);
    expect(report.levelLabel).toBe('Fruit olive trop faible');
  });

  it('flags weak ink contrast when olive passes but ink fails 3:1', () => {
    const report = evaluateCombination('#F2E66D', '#111111', '#FFFFFF', false);
    expect(report.inkPassesGraphic).toBe(false);
    expect(report.olivePassesGraphic).toBe(true);
    expect(report.isFullyCompliant).toBe(false);
    expect(report.levelLabel).toBe('Encre trop faible');
  });

  it('chooses accessible text color on dark and light backgrounds', () => {
    expect(getAccessibleTextOn('#720D35')).toBe('#FFFFFF');
    expect(getAccessibleTextOn('#111111')).toBe('#FFFFFF');
    expect(getAccessibleTextOn('#F2E66D')).toBe('#24161D');
    expect(getAccessibleTextOn('#FFFFFF')).toBe('#24161D');
  });

  it('picks a random compliant combination respecting WCAG thresholds and excluding currentKey', () => {
    const currentKey = 'citron-givre-rose-givre-cerise-noire';
    for (let i = 0; i < 15; i += 1) {
      const picked = pickRandomCompliantCombination(currentKey);
      expect(`${picked.inkId}-${picked.oliveId}-${picked.bgId}`).not.toBe(currentKey);
      expect(picked.inkId).not.toBe(picked.bgId);
      expect(picked.oliveId).not.toBe(picked.bgId);
      expect(picked.oliveId).not.toBe(picked.inkId);

      const ink = COLOR_BY_ID[picked.inkId];
      const olive = COLOR_BY_ID[picked.oliveId];
      const bg = COLOR_BY_ID[picked.bgId];
      expect(ink).toBeDefined();
      expect(olive).toBeDefined();
      expect(bg).toBeDefined();

      const report = evaluateCombination(ink.hex, olive.hex, bg.hex, true);
      expect(report.isFullyCompliant).toBe(true);
      expect(report.oliveOnInk).toBeGreaterThanOrEqual(1.15);
    }
  });

  it('formats combination captions for dual-color, monochrome, and unknown IDs', () => {
    expect(formatCombinationCaption('citron-givre', 'rose-givre', 'cerise-noire', true)).toBe(
      'Citron givré + Rose givré / Cerise noire · avec baseline',
    );
    expect(formatCombinationCaption('noir', 'noir', 'blanc', false)).toBe(
      'Noir / Blanc · sans baseline',
    );
    expect(formatCombinationCaption('custom-a', 'custom-b', 'custom-c', false)).toBe(
      'custom-a + custom-b / custom-c · sans baseline',
    );
  });

  it('triggers an SVG file download and cleans up object URLs', () => {
    const createObjectURL = vi.fn(() => 'blob:bloom-svg-test');
    const revokeObjectURL = vi.fn();
    vi.stubGlobal('URL', { ...URL, createObjectURL, revokeObjectURL });
    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});

    downloadSvgFile('<svg></svg>', 'bloom-test.svg');

    expect(createObjectURL).toHaveBeenCalledTimes(1);
    expect(clickSpy).toHaveBeenCalledTimes(1);
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:bloom-svg-test');
    vi.unstubAllGlobals();
  });
});
