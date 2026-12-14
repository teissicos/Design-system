import { BRAND_COLORS, COLOR_BY_ID } from '../data/brandData';

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return [r, g, b];
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const sRGB = v / 255;
    return sRGB <= 0.03928 ? sRGB / 12.92 : Math.pow((sRGB + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function getContrastRatio(hexA: string, hexB: string): number {
  const lumA = relativeLuminance(hexA);
  const lumB = relativeLuminance(hexB);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}

export interface ContrastReport {
  inkOnBg: number;
  oliveOnBg: number;
  oliveOnInk: number;
  inkPassesText: boolean; // >= 4.5:1 (baseline & signature)
  inkPassesGraphic: boolean; // >= 3.0:1
  olivePassesGraphic: boolean; // >= 3.0:1
  isFullyCompliant: boolean;
  levelLabel: string;
  summary: string;
}

export function evaluateCombination(
  inkHex: string,
  oliveHex: string,
  bgHex: string,
  withBaseline: boolean
): ContrastReport {
  const inkOnBg = getContrastRatio(inkHex, bgHex);
  const oliveOnBg = getContrastRatio(oliveHex, bgHex);
  const oliveOnInk = getContrastRatio(oliveHex, inkHex);

  const inkThreshold = withBaseline ? 4.5 : 3.0;
  const inkPassesText = inkOnBg >= 4.5;
  const inkPassesGraphic = inkOnBg >= 3.0;
  const olivePassesGraphic = oliveOnBg >= 3.0;
  const isFullyCompliant = inkOnBg >= inkThreshold && olivePassesGraphic;

  let levelLabel = 'Contraste conforme';
  let summary = 'Contraste conforme aux seuils de lecture du guide BLOOM.';

  if (!inkPassesGraphic && !olivePassesGraphic) {
    levelLabel = 'Illisible';
    summary =
      'L’encre et le fruit olive manquent tous deux de contraste sur ce fond. Réserver à un essai exploratoire uniquement.';
  } else if (withBaseline && !inkPassesText) {
    levelLabel = 'Baseline insuffisante';
    summary =
      'La baseline requiert au moins 4,5:1 pour rester lisible. Masquez la baseline (si ≥ 3:1) ou renforcez le contraste du fond.';
  } else if (!olivePassesGraphic) {
    levelLabel = 'Fruit olive trop faible';
    summary =
      'L’encre est lisible, mais le fruit olive descend sous le seuil de 3,0:1 recommandé par la charte.';
  } else if (!inkPassesGraphic) {
    levelLabel = 'Encre trop faible';
    summary = 'Les lettres principales manquent de séparation avec le fond (seuil minimal 3,0:1).';
  } else if (inkHex.toLowerCase() === oliveHex.toLowerCase()) {
    levelLabel = 'Encre en aplat conforme';
    summary = 'Version monochrome en aplat conforme aux seuils de lecture du guide BLOOM.';
  }

  return {
    inkOnBg,
    oliveOnBg,
    oliveOnInk,
    inkPassesText,
    inkPassesGraphic,
    olivePassesGraphic,
    isFullyCompliant,
    levelLabel,
    summary,
  };
}

export function getAccessibleTextOn(bgHex: string): string {
  const onWhite = getContrastRatio('#FFFFFF', bgHex);
  const onDark = getContrastRatio('#24161D', bgHex);
  return onWhite >= onDark ? '#FFFFFF' : '#24161D';
}

export function pickRandomCompliantCombination(
  currentKey?: string
): { inkId: string; oliveId: string; bgId: string } {
  const valid: Array<{ inkId: string; oliveId: string; bgId: string }> = [];

  for (const bg of BRAND_COLORS) {
    for (const ink of BRAND_COLORS) {
      if (ink.id === bg.id) continue;
      if (getContrastRatio(ink.hex, bg.hex) < 4.5) continue;
      for (const olive of BRAND_COLORS) {
        if (olive.id === bg.id || olive.id === ink.id) continue;
        if (getContrastRatio(olive.hex, bg.hex) < 3.0) continue;
        // Favor visually distinct olive vs ink as well
        if (getContrastRatio(olive.hex, ink.hex) < 1.15) continue;
        valid.push({ inkId: ink.id, oliveId: olive.id, bgId: bg.id });
      }
    }
  }

  const filtered = valid.filter((c) => `${c.inkId}-${c.oliveId}-${c.bgId}` !== currentKey);
  const pool = filtered.length > 0 ? filtered : valid;
  return pool[Math.floor(Math.random() * pool.length)] ?? {
    inkId: 'citron-givre',
    oliveId: 'rose-givre',
    bgId: 'cerise-noire',
  };
}

export function formatCombinationCaption(
  inkId: string,
  oliveId: string,
  bgId: string,
  withBaseline: boolean
): string {
  const inkName = COLOR_BY_ID[inkId]?.name ?? inkId;
  const oliveName = COLOR_BY_ID[oliveId]?.name ?? oliveId;
  const bgName = COLOR_BY_ID[bgId]?.name ?? bgId;
  const inkPart = inkId === oliveId ? inkName : `${inkName} + ${oliveName}`;
  const basePart = withBaseline ? 'avec baseline' : 'sans baseline';
  return `${inkPart} / ${bgName} · ${basePart}`;
}

export function downloadSvgFile(svgMarkup: string, filename: string): void {
  const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
