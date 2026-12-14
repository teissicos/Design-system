import { describe, expect, it } from 'vitest';
import {
  BRAND_COLORS,
  BUSINESS_FIELDS,
  COLOR_BY_ID,
  CONTRASTED_FRUIT_LOCKUPS,
  CTB_STEPS,
  EMAIL_SIGNATURE_TEXT,
  PERSONALITY_TRAITS,
  REFERENCE_LOCKUPS,
  SOLID_INK_LOCKUPS,
} from '../data/brandData';
import { evaluateCombination } from '../utils/contrast';

function hexToRgbString(hex: string): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `${r}, ${g}, ${b}`;
}

describe('brandData integrity (BLOOM Deep Winter V5)', () => {
  it('defines 10 unique brand colors with exact hex/RGB consistency and expected role split', () => {
    expect(BRAND_COLORS).toHaveLength(10);
    const ids = new Set(BRAND_COLORS.map((c) => c.id));
    expect(ids.size).toBe(BRAND_COLORS.length);

    const byRole = {
      principale: BRAND_COLORS.filter((c) => c.role === 'principale'),
      annexe: BRAND_COLORS.filter((c) => c.role === 'annexe'),
      reserve: BRAND_COLORS.filter((c) => c.role === 'reserve'),
    };
    expect(byRole.principale).toHaveLength(4);
    expect(byRole.annexe).toHaveLength(4);
    expect(byRole.reserve).toHaveLength(2);

    for (const color of BRAND_COLORS) {
      expect(color.hex).toMatch(/^#[0-9A-F]{6}$/);
      expect(color.rgb).toBe(hexToRgbString(color.hex));
      expect(COLOR_BY_ID[color.id]).toEqual(color);
      expect(color.usage.trim().length).toBeGreaterThan(10);
    }
  });

  it('ensures every logo preset references valid brand colors and has unique IDs', () => {
    const allLockups = [
      ...REFERENCE_LOCKUPS,
      ...SOLID_INK_LOCKUPS,
      ...CONTRASTED_FRUIT_LOCKUPS,
    ];
    const ids = new Set(allLockups.map((l) => l.id));
    expect(ids.size).toBe(allLockups.length);

    for (const lockup of allLockups) {
      expect(COLOR_BY_ID[lockup.inkId], `Invalid inkId ${lockup.inkId}`).toBeDefined();
      expect(COLOR_BY_ID[lockup.oliveId], `Invalid oliveId ${lockup.oliveId}`).toBeDefined();
      expect(COLOR_BY_ID[lockup.bgId], `Invalid bgId ${lockup.bgId}`).toBeDefined();
    }
  });

  it('verifies all SOLID_INK_LOCKUPS are monochrome and pass graphic contrast >= 3:1', () => {
    for (const lockup of SOLID_INK_LOCKUPS) {
      expect(lockup.inkId).toBe(lockup.oliveId);
      const report = evaluateCombination(
        COLOR_BY_ID[lockup.inkId].hex,
        COLOR_BY_ID[lockup.oliveId].hex,
        COLOR_BY_ID[lockup.bgId].hex,
        lockup.withBaseline,
      );
      expect(report.isFullyCompliant, `Lockup ${lockup.id} failed WCAG: ${report.levelLabel}`).toBe(
        true,
      );
    }
  });

  it('verifies all CONTRASTED_FRUIT_LOCKUPS use distinct ink/olive and pass WCAG', () => {
    for (const lockup of CONTRASTED_FRUIT_LOCKUPS) {
      expect(lockup.inkId).not.toBe(lockup.oliveId);
      const report = evaluateCombination(
        COLOR_BY_ID[lockup.inkId].hex,
        COLOR_BY_ID[lockup.oliveId].hex,
        COLOR_BY_ID[lockup.bgId].hex,
        lockup.withBaseline,
      );
      expect(report.isFullyCompliant, `Lockup ${lockup.id} failed WCAG: ${report.levelLabel}`).toBe(
        true,
      );
    }
  });

  it('verifies REFERENCE_LOCKUPS keep ink >= 4.5:1 when baseline is shown', () => {
    for (const lockup of REFERENCE_LOCKUPS) {
      const report = evaluateCombination(
        COLOR_BY_ID[lockup.inkId].hex,
        COLOR_BY_ID[lockup.oliveId].hex,
        COLOR_BY_ID[lockup.bgId].hex,
        lockup.withBaseline,
      );
      if (lockup.withBaseline) {
        expect(report.inkPassesText, `Reference ${lockup.id} ink failed 4.5:1`).toBe(true);
      } else {
        expect(report.inkPassesGraphic, `Reference ${lockup.id} ink failed 3.0:1`).toBe(true);
      }
    }
  });

  it('validates the 6 interconnected business fields graph without self-references', () => {
    expect(BUSINESS_FIELDS).toHaveLength(6);
    const validIds = new Set(BUSINESS_FIELDS.map((f) => f.id));
    expect(validIds.size).toBe(6);

    for (const [idx, field] of BUSINESS_FIELDS.entries()) {
      expect(field.number).toBe(String(idx + 1).padStart(2, '0'));
      expect(field.connectedIds.length).toBeGreaterThan(0);
      for (const targetId of field.connectedIds) {
        expect(validIds.has(targetId), `Unknown connectedId ${targetId} in ${field.id}`).toBe(true);
        expect(targetId).not.toBe(field.id);
      }
    }
  });

  it('validates CTB method steps (C, T, B) and brand accent colors', () => {
    expect(CTB_STEPS.map((s) => s.letter)).toEqual(['C', 'T', 'B']);
    expect(CTB_STEPS.map((s) => s.id)).toEqual(['clarifier', 'tisser', 'booster']);

    const brandHexes = new Set(BRAND_COLORS.map((c) => c.hex));
    for (const step of CTB_STEPS) {
      expect(brandHexes.has(step.accentColor)).toBe(true);
      expect(step.questions.length).toBeGreaterThanOrEqual(3);
      expect(step.deliverables.length).toBeGreaterThanOrEqual(3);
    }
  });

  it('defines personality traits and official email signature', () => {
    expect(PERSONALITY_TRAITS).toHaveLength(6);
    expect(EMAIL_SIGNATURE_TEXT).toContain('Charline Teissier Blanche');
    expect(EMAIL_SIGNATURE_TEXT).toContain('BLOOM · your business, yourself');
  });
});
