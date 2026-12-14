import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeftRight,
  Bookmark,
  CheckCircle2,
  Download,
  Shuffle,
  Trash2,
} from 'lucide-react';
import { BRAND_COLORS, COLOR_BY_ID } from '../data/brandData';
import { BloomLogo, FruitMark, buildExportableSvg, type MarkVariant } from './BloomLogo';
import {
  downloadSvgFile,
  evaluateCombination,
  formatCombinationCaption,
  getAccessibleTextOn,
  pickRandomCompliantCombination,
} from '../utils/contrast';

export interface LabState {
  inkId: string;
  oliveId: string;
  bgId: string;
  withBaseline: boolean;
}

interface SavedFavorite extends LabState {
  id: string;
  caption: string;
  savedAt: string;
}

type PreviewContext = 'aplat' | 'carte' | 'social' | 'web' | 'slide';

const FAVORITES_KEY = 'bloom_lab_favorites_v1';

interface ChromaticLabSectionProps {
  labState: LabState;
  onChangeLabState: (next: LabState) => void;
}

export function ChromaticLabSection({ labState, onChangeLabState }: ChromaticLabSectionProps) {
  const [markVariant, setMarkVariant] = useState<MarkVariant>('logo');
  const [previewContext, setPreviewContext] = useState<PreviewContext>('aplat');
  const [favorites, setFavorites] = useState<SavedFavorite[]>(() => {
    try {
      const raw = localStorage.getItem(FAVORITES_KEY);
      if (raw) return JSON.parse(raw) as SavedFavorite[];
    } catch {
      // ignore storage errors
    }
    return [
      {
        id: 'default-1',
        inkId: 'citron-givre',
        oliveId: 'rose-givre',
        bgId: 'cerise-noire',
        withBaseline: true,
        caption: 'Citron givré + Rose givré / Cerise noire · avec baseline',
        savedAt: 'Référence',
      },
      {
        id: 'default-2',
        inkId: 'cerise-noire',
        oliveId: 'framboise',
        bgId: 'rose-givre',
        withBaseline: true,
        caption: 'Cerise noire + Framboise / Rose givré · avec baseline',
        savedAt: 'Référence',
      },
    ];
  });
  const [justSaved, setJustSaved] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      // ignore storage errors
    }
  }, [favorites]);

  const inkColor = COLOR_BY_ID[labState.inkId] ?? BRAND_COLORS[7];
  const oliveColor = COLOR_BY_ID[labState.oliveId] ?? BRAND_COLORS[6];
  const bgColor = COLOR_BY_ID[labState.bgId] ?? BRAND_COLORS[0];

  const report = evaluateCombination(
    inkColor.hex,
    oliveColor.hex,
    bgColor.hex,
    markVariant === 'logo' && labState.withBaseline
  );

  const caption = formatCombinationCaption(
    labState.inkId,
    labState.oliveId,
    labState.bgId,
    labState.withBaseline
  );

  const handleRandomCompliant = () => {
    const currentKey = `${labState.inkId}-${labState.oliveId}-${labState.bgId}`;
    const picked = pickRandomCompliantCombination(currentKey);
    onChangeLabState({ ...labState, ...picked });
  };

  const handleSwapInkBg = () => {
    onChangeLabState({
      ...labState,
      inkId: labState.bgId,
      bgId: labState.inkId,
    });
  };

  const handleSaveFavorite = () => {
    const exists = favorites.some(
      (f) =>
        f.inkId === labState.inkId &&
        f.oliveId === labState.oliveId &&
        f.bgId === labState.bgId &&
        f.withBaseline === labState.withBaseline
    );
    if (!exists) {
      const next: SavedFavorite = {
        id: `fav-${Date.now()}`,
        ...labState,
        caption,
        savedAt: 'Enregistré',
      };
      setFavorites((prev) => [next, ...prev].slice(0, 8));
    }
    setJustSaved(true);
    window.setTimeout(() => setJustSaved(false), 1600);
  };

  const handleDeleteFavorite = (id: string) => {
    setFavorites((prev) => prev.filter((f) => f.id !== id));
  };

  const handleExportSvg = () => {
    const markup = buildExportableSvg({
      variant: markVariant,
      inkColor: inkColor.hex,
      oliveColor: oliveColor.hex,
      bgColor: bgColor.hex,
      withBaseline: labState.withBaseline,
      includeBackground: true,
    });
    downloadSvgFile(
      markup,
      `bloom-${markVariant}-${labState.inkId}-${labState.oliveId}-sur-${labState.bgId}.svg`
    );
  };

  const renderSwatchRow = (
    label: string,
    selectedId: string,
    onSelect: (id: string) => void,
    extraAction?: React.ReactNode
  ) => (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-baseline gap-2 text-xs">
          <span className="uppercase tracking-[0.12em] font-semibold text-[#720D35]">{label}</span>
          <span aria-hidden="true" className="text-[#B8A5B0]">
            ·
          </span>
          <span className="text-[#3D2A34] font-medium">{COLOR_BY_ID[selectedId]?.name}</span>
          <span className="font-mono text-[#6D5964] tabular-nums">
            {COLOR_BY_ID[selectedId]?.hex}
          </span>
        </div>
        {extraAction}
      </div>
      <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
        {BRAND_COLORS.map((color) => {
          const isSelected = color.id === selectedId;
          const checkTone = getAccessibleTextOn(color.hex);
          return (
            <button
              key={color.id}
              type="button"
              onClick={() => onSelect(color.id)}
              title={`${color.name} (${color.hex})`}
              aria-label={`${label} : ${color.name}`}
              aria-pressed={isSelected}
              className={`h-10 w-full border transition-transform duration-150 flex items-center justify-center cursor-pointer ${
                isSelected
                  ? 'ring-2 ring-offset-2 ring-[#720D35] border-[#720D35] scale-[1.03]'
                  : 'border-[#C8BAC2] hover:scale-[1.04]'
              }`}
              style={{ backgroundColor: color.hex }}
            >
              {isSelected && (
                <span
                  className="text-[10px] font-bold tracking-tight"
                  style={{ color: checkTone }}
                >
                  ✓
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <section
      id="laboratoire"
      className="py-20 md:py-28 border-t border-[#E4DAE0] bg-[#F9F6F9] scroll-mt-16"
    >
      <div className="max-w-[1180px] mx-auto px-6">
        {/* Header faithful to PDF page 16 */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-[720px]">
            <p className="text-xs tracking-[0.14em] uppercase text-[#6D5964] mb-3">
              06 / Laboratoire chromatique · 1 000 combinaisons
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.06] text-[#720D35]">
              Et si on essayait <span className="italic text-[#00745F]">autrement ?</span>
            </h2>
            <p className="mt-4 text-[15px] text-[#3D2A34] leading-relaxed">
              Changez indépendamment l’encre, le fruit olive et le fond : 1 000 combinaisons
              possibles, dont des essais volontairement peu lisibles. Les seuils WCAG du guide
              (4,5:1 pour la baseline, 3:1 pour les fruits) sont recalculés en direct.
            </p>
          </div>

          {/* Primary lab utility buttons */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleRandomCompliant}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#720D35] text-[#F2E66D] text-xs sm:text-sm font-medium hover:bg-[#5B092A] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Shuffle className="w-4 h-4" />
              Combinaison conforme
            </button>
            <button
              type="button"
              onClick={handleSwapInkBg}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#E4DAE0] bg-white text-[#720D35] text-xs sm:text-sm font-medium hover:bg-[#F5EEF3] transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowLeftRight className="w-4 h-4" />
              Inverser encre / fond
            </button>
          </div>
        </div>

        {/* Main Studio Workspace */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 cols: Live Stage + Context Switcher + WCAG Report */}
          <div className="lg:col-span-7 space-y-5">
            {/* Context & Mark Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="Contexte de prévisualisation"
                className="inline-flex flex-wrap border border-[#E4DAE0] bg-white p-1"
              >
                {(
                  [
                    { id: 'aplat', label: 'Aplat pur' },
                    { id: 'carte', label: 'Carte de visite' },
                    { id: 'social', label: 'Post bloom_leclub' },
                    { id: 'web', label: 'En-tête web' },
                    { id: 'slide', label: 'Slide' },
                  ] as const
                ).map((ctx) => (
                  <button
                    key={ctx.id}
                    type="button"
                    role="tab"
                    aria-selected={previewContext === ctx.id}
                    onClick={() => setPreviewContext(ctx.id)}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      previewContext === ctx.id
                        ? 'bg-[#720D35] text-[#F2E66D]'
                        : 'text-[#5A4450] hover:text-[#720D35]'
                    }`}
                  >
                    {ctx.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleExportSvg}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#720D35] bg-white text-[#720D35] text-xs font-medium hover:bg-[#720D35] hover:text-[#F2E66D] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                Télécharger SVG
              </button>
            </div>

            {/* Live Preview Canvas */}
            <div className="border border-[#E4DAE0] bg-white overflow-hidden">
              {previewContext === 'aplat' && (
                <div
                  className="min-h-[300px] sm:min-h-[340px] px-8 py-12 flex items-center justify-center transition-colors duration-200"
                  style={{ backgroundColor: bgColor.hex }}
                >
                  {markVariant === 'logo' ? (
                    <BloomLogo
                      inkColor={inkColor.hex}
                      oliveColor={oliveColor.hex}
                      bgColor={bgColor.hex}
                      withBaseline={labState.withBaseline}
                      className="w-full max-w-[330px] h-auto"
                    />
                  ) : (
                    <FruitMark
                      variant={markVariant}
                      oliveColor={oliveColor.hex}
                      cherryColor={inkColor.hex}
                      bgColor={bgColor.hex}
                      className={markVariant === 'duo' ? 'w-40 h-auto' : 'w-28 h-auto'}
                    />
                  )}
                </div>
              )}

              {previewContext === 'carte' && (
                <div className="min-h-[320px] bg-[#ECE5EA] p-8 sm:p-12 flex items-center justify-center">
                  <div
                    className="w-full max-w-[400px] aspect-[1.68/1] p-7 flex flex-col justify-between shadow-sm transition-colors duration-200"
                    style={{ backgroundColor: bgColor.hex, color: inkColor.hex }}
                  >
                    <BloomLogo
                      inkColor={inkColor.hex}
                      oliveColor={oliveColor.hex}
                      bgColor={bgColor.hex}
                      withBaseline={false}
                      className="w-32 h-auto"
                    />
                    <div className="space-y-0.5">
                      <p className="text-sm font-semibold">Charline Teissier Blanche</p>
                      <p className="text-xs opacity-85">Conseil stratégique & accompagnement</p>
                    </div>
                  </div>
                </div>
              )}

              {previewContext === 'social' && (
                <div className="min-h-[320px] bg-[#ECE5EA] p-8 flex items-center justify-center">
                  <div
                    className="w-[290px] h-[290px] p-7 flex flex-col items-center justify-between text-center transition-colors duration-200"
                    style={{ backgroundColor: bgColor.hex, color: inkColor.hex }}
                  >
                    <p className="text-[10px] tracking-[0.18em] uppercase font-medium opacity-85">
                      Publication sociale · bloom_leclub
                    </p>
                    <FruitMark
                      variant="duo"
                      oliveColor={oliveColor.hex}
                      cherryColor={inkColor.hex}
                      bgColor={bgColor.hex}
                      className="w-28 h-auto"
                    />
                    <p className="font-serif text-2xl italic">Osez éclore.</p>
                  </div>
                </div>
              )}

              {previewContext === 'web' && (
                <div className="min-h-[320px] flex flex-col">
                  <div className="h-7 bg-[#E7DFE5] px-4 flex items-center justify-between text-[11px] text-[#5A4450]">
                    <span>bloom · intention de site</span>
                    <span>bloom-conseil.fr</span>
                  </div>
                  <div
                    className="flex-1 p-7 sm:p-9 flex flex-col justify-between transition-colors duration-200"
                    style={{ backgroundColor: bgColor.hex, color: inkColor.hex }}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <BloomLogo
                        inkColor={inkColor.hex}
                        oliveColor={oliveColor.hex}
                        bgColor={bgColor.hex}
                        withBaseline={false}
                        className="w-28 h-auto"
                      />
                      <span
                        className="px-3 py-1.5 text-xs font-medium border"
                        style={{ borderColor: inkColor.hex }}
                      >
                        Parlons de vous ↗
                      </span>
                    </div>
                    <div className="pt-8">
                      <p className="text-[10px] tracking-[0.16em] uppercase opacity-80">
                        Conseil & accompagnement
                      </p>
                      <p className="mt-2 font-serif text-3xl leading-tight">
                        Tout commence par ce qui est <span className="italic">déjà en vous.</span>
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {previewContext === 'slide' && (
                <div
                  className="min-h-[320px] p-8 sm:p-10 flex flex-col justify-between transition-colors duration-200"
                  style={{ backgroundColor: bgColor.hex, color: inkColor.hex }}
                >
                  <div className="flex items-center justify-between">
                    <BloomLogo
                      inkColor={inkColor.hex}
                      oliveColor={oliveColor.hex}
                      bgColor={bgColor.hex}
                      withBaseline={false}
                      className="w-28 h-auto"
                    />
                    <span className="text-[11px] tracking-[0.16em] uppercase opacity-80">
                      Présentation commerciale
                    </span>
                  </div>
                  <div className="py-6">
                    <p className="font-serif text-3xl sm:text-4xl leading-tight max-w-[18ch]">
                      Votre prochain chapitre commence{' '}
                      <span className="italic" style={{ color: oliveColor.hex }}>
                        avec vous.
                      </span>
                    </p>
                  </div>
                  <div
                    className="pt-4 border-t flex items-center justify-between text-[11px] tracking-[0.14em] uppercase opacity-80"
                    style={{ borderColor: `${inkColor.hex}35` }}
                  >
                    <span>Proposition d’accompagnement</span>
                    <span className="tabular-nums">01</span>
                  </div>
                </div>
              )}

              {/* Caption bar matching PDF page 16 */}
              <div className="px-6 py-4 border-t border-[#E4DAE0] bg-white flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-medium text-[#24161D]">{caption}</p>
                <button
                  type="button"
                  onClick={handleSaveFavorite}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#720D35] hover:underline cursor-pointer whitespace-nowrap"
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  {justSaved ? 'Combinaison enregistrée' : 'Enregistrer en favori'}
                </button>
              </div>
            </div>

            {/* Real-time WCAG Accessibility Report (no color-only signaling) */}
            <div
              className={`border p-5 space-y-4 ${
                report.isFullyCompliant
                  ? 'border-[#00745F]/40 bg-[#00745F]/[0.06]'
                  : 'border-[#720D35]/40 bg-[#720D35]/[0.06]'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  {report.isFullyCompliant ? (
                    <CheckCircle2 className="w-5 h-5 text-[#00745F] shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-[#720D35] shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p
                      className={`text-sm font-semibold ${
                        report.isFullyCompliant ? 'text-[#00745F]' : 'text-[#720D35]'
                      }`}
                    >
                      {report.levelLabel}
                    </p>
                    <p className="mt-0.5 text-sm text-[#3D2A34]">{report.summary}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E4DAE0] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <p className="text-[#6D5964]">Encre sur fond</p>
                  <p className="mt-1 text-base font-semibold text-[#24161D] tabular-nums">
                    {report.inkOnBg.toFixed(2)}:1
                  </p>
                  <p className="text-[#5A4450]">
                    {report.inkPassesText
                      ? 'Conforme texte & baseline (≥ 4,5:1)'
                      : report.inkPassesGraphic
                        ? 'Graphique seul (≥ 3,0:1)'
                        : 'Sous le seuil minimal'}
                  </p>
                </div>
                <div>
                  <p className="text-[#6D5964]">Fruit olive sur fond</p>
                  <p className="mt-1 text-base font-semibold text-[#24161D] tabular-nums">
                    {report.oliveOnBg.toFixed(2)}:1
                  </p>
                  <p className="text-[#5A4450]">
                    {report.olivePassesGraphic
                      ? 'Conforme fruit (≥ 3,0:1)'
                      : 'Insuffisant (< 3,0:1)'}
                  </p>
                </div>
                <div>
                  <p className="text-[#6D5964]">Séparation Olive / Encre</p>
                  <p className="mt-1 text-base font-semibold text-[#24161D] tabular-nums">
                    {labState.inkId === labState.oliveId
                      ? 'Aplat uni'
                      : `${report.oliveOnInk.toFixed(2)}:1`}
                  </p>
                  <p className="text-[#5A4450]">
                    {labState.inkId === labState.oliveId
                      ? 'Version monochrome'
                      : report.oliveOnInk >= 1.3
                        ? 'Duo bien détaché'
                        : 'Contraste ton sur ton'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 cols: Swatch Controls + Options + Saved Favorites */}
          <div className="lg:col-span-5 bg-white border border-[#E4DAE0] p-6 sm:p-7 space-y-6">
            {renderSwatchRow('1. Encre (lettres & cerise)', labState.inkId, (id) =>
              onChangeLabState({ ...labState, inkId: id })
            )}

            <div className="pt-5 border-t border-[#E4DAE0]">
              {renderSwatchRow(
                '2. Fruit Olive',
                labState.oliveId,
                (id) => onChangeLabState({ ...labState, oliveId: id }),
                <button
                  type="button"
                  onClick={() => onChangeLabState({ ...labState, oliveId: labState.inkId })}
                  className="text-xs text-[#720D35] hover:underline cursor-pointer whitespace-nowrap"
                >
                  Aplat uni
                </button>
              )}
            </div>

            <div className="pt-5 border-t border-[#E4DAE0]">
              {renderSwatchRow('3. Fond', labState.bgId, (id) =>
                onChangeLabState({ ...labState, bgId: id })
              )}
            </div>

            {/* Format & Baseline controls */}
            <div className="pt-5 border-t border-[#E4DAE0] space-y-4">
              <div>
                <p className="text-xs uppercase tracking-[0.12em] font-semibold text-[#720D35] mb-2">
                  Format affiché
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {(
                    [
                      { id: 'logo', label: 'Logo' },
                      { id: 'duo', label: 'Duo' },
                      { id: 'olive', label: 'Olive' },
                      { id: 'cherry', label: 'Cerise' },
                    ] as const
                  ).map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setMarkVariant(v.id)}
                      className={`py-2 text-xs font-medium border transition-colors cursor-pointer ${
                        markVariant === v.id
                          ? 'bg-[#720D35] text-[#F2E66D] border-[#720D35]'
                          : 'bg-[#F9F6F9] text-[#3D2A34] border-[#E4DAE0] hover:border-[#720D35]/40'
                      }`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>

              {markVariant === 'logo' && (
                <div className="flex items-center justify-between gap-4 pt-1">
                  <span className="text-xs font-medium text-[#3D2A34]">
                    Afficher la baseline « your business, yourself »
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={labState.withBaseline}
                    onClick={() =>
                      onChangeLabState({ ...labState, withBaseline: !labState.withBaseline })
                    }
                    className={`px-3.5 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                      labState.withBaseline
                        ? 'bg-[#00745F] text-white border-[#00745F]'
                        : 'bg-[#F9F6F9] text-[#5A4450] border-[#E4DAE0]'
                    }`}
                  >
                    {labState.withBaseline ? 'Avec baseline' : 'Sans baseline'}
                  </button>
                </div>
              )}
            </div>

            {/* Saved Favorites Drawer */}
            <div className="pt-5 border-t border-[#E4DAE0]">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs uppercase tracking-[0.12em] font-semibold text-[#720D35]">
                  Combinaisons enregistrées ({favorites.length})
                </p>
              </div>
              {favorites.length === 0 ? (
                <p className="text-xs text-[#6D5964]">
                  Enregistrez vos meilleures associations pour les retrouver ici.
                </p>
              ) : (
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {favorites.map((fav) => (
                    <div
                      key={fav.id}
                      className="flex items-center justify-between gap-2 p-2.5 border border-[#E4DAE0] bg-[#F9F6F9]"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          onChangeLabState({
                            inkId: fav.inkId,
                            oliveId: fav.oliveId,
                            bgId: fav.bgId,
                            withBaseline: fav.withBaseline,
                          })
                        }
                        className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer flex-1"
                      >
                        <span className="flex items-center shrink-0 border border-[#C8BAC2]">
                          <span
                            className="w-4 h-5 block"
                            style={{ backgroundColor: COLOR_BY_ID[fav.bgId]?.hex }}
                          />
                          <span
                            className="w-3 h-5 block"
                            style={{ backgroundColor: COLOR_BY_ID[fav.inkId]?.hex }}
                          />
                          <span
                            className="w-3 h-5 block"
                            style={{ backgroundColor: COLOR_BY_ID[fav.oliveId]?.hex }}
                          />
                        </span>
                        <span className="text-xs text-[#24161D] truncate hover:text-[#720D35]">
                          {fav.caption}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteFavorite(fav.id)}
                        aria-label={`Supprimer ${fav.caption}`}
                        className="p-1 text-[#6D5964] hover:text-[#720D35] cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
