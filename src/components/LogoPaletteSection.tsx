import { useState } from 'react';
import { Check, Copy, Download, SlidersHorizontal } from 'lucide-react';
import {
  BRAND_COLORS,
  COLOR_BY_ID,
  CONTRASTED_FRUIT_LOCKUPS,
  REFERENCE_LOCKUPS,
  SOLID_INK_LOCKUPS,
  type BrandColor,
  type LogoPreset,
} from '../data/brandData';
import { BloomLogo, FruitMark, buildExportableSvg } from './BloomLogo';
import { downloadSvgFile } from '../utils/contrast';

interface LogoPaletteSectionProps {
  onSendToLab: (config: {
    inkId: string;
    oliveId: string;
    bgId: string;
    withBaseline: boolean;
  }) => void;
}

type GalleryTab = 'reference' | 'aplat' | 'contraste' | 'fruits';

export function LogoPaletteSection({ onSendToLab }: LogoPaletteSectionProps) {
  const [galleryTab, setGalleryTab] = useState<GalleryTab>('reference');
  const [fruitColorId, setFruitColorId] = useState<string>('cerise-noire');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copyFormat, setCopyFormat] = useState<'hex' | 'rgb'>('hex');

  const mainColors = BRAND_COLORS.filter((c) => c.role === 'principale');
  const annexColors = BRAND_COLORS.filter((c) => c.role === 'annexe');

  const fruitInk = COLOR_BY_ID[fruitColorId] ?? BRAND_COLORS[0];
  const fruitBgHex =
    fruitColorId === 'rose-givre' || fruitColorId === 'citron-givre'
      ? '#512A72'
      : fruitColorId === 'blanc'
        ? '#111111'
        : '#FFFFFF';
  const fruitBgName =
    fruitColorId === 'rose-givre' || fruitColorId === 'citron-givre'
      ? 'Prune royale'
      : fruitColorId === 'blanc'
        ? 'Noir'
        : 'Blanc';

  const handleCopyColor = (color: BrandColor) => {
    const value = copyFormat === 'hex' ? color.hex : `rgb(${color.rgb})`;
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedId(color.id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === color.id ? null : prev));
    }, 1800);
  };

  const handleDownloadPreset = (preset: LogoPreset) => {
    const ink = COLOR_BY_ID[preset.inkId].hex;
    const olive = COLOR_BY_ID[preset.oliveId].hex;
    const bg = COLOR_BY_ID[preset.bgId].hex;
    const markup = buildExportableSvg({
      variant: 'logo',
      inkColor: ink,
      oliveColor: olive,
      bgColor: bg,
      withBaseline: preset.withBaseline,
      includeBackground: true,
    });
    downloadSvgFile(markup, `bloom-${preset.id}.svg`);
  };

  const activePresets =
    galleryTab === 'reference'
      ? REFERENCE_LOCKUPS
      : galleryTab === 'aplat'
        ? SOLID_INK_LOCKUPS
        : CONTRASTED_FRUIT_LOCKUPS;

  return (
    <section
      id="logo-palette"
      className="py-20 md:py-28 border-t border-[#E4DAE0] bg-white scroll-mt-16"
    >
      <div className="max-w-[1180px] mx-auto px-6">
        {/* 04 / Le Logo */}
        <div className="max-w-[740px]">
          <p className="text-xs tracking-[0.14em] uppercase text-[#6D5964] mb-3">
            04 / Le logo · Signature officielle
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl leading-[1.08] text-[#720D35]">
            Plus de stature. <span className="italic text-[#00745F]">Même énergie.</span>
          </h2>
          <p className="mt-4 text-[15px] text-[#3D2A34] leading-relaxed">
            Club plus rond est la signature officielle de BLOOM. Ses lettres généreuses et
            enveloppantes accueillent le duo de fruits dans un rythme compact, chaleureux et
            immédiatement reconnaissable.
          </p>
        </div>

        {/* Official signature highlight panel (PDF page 8) */}
        <div className="mt-10 bg-[#720D35] text-[#F9F6F9] p-8 md:p-12">
          <p className="text-xs tracking-[0.14em] uppercase text-[#EBC7DE]">
            Signature officielle · Club plus rond
          </p>

          <div className="py-10 md:py-12 flex justify-center">
            <BloomLogo
              inkColor="#F2E66D"
              oliveColor="#EBC7DE"
              bgColor="#720D35"
              withBaseline={true}
              className="w-full max-w-[330px] h-auto"
            />
          </div>

          <div className="pt-8 border-t border-[#EBC7DE]/25 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <h3 className="md:col-span-5 font-serif text-2xl sm:text-3xl leading-snug text-[#F2E66D]">
              Une rondeur franche, chaleureuse et mémorable.
            </h3>
            <p className="md:col-span-7 text-sm sm:text-[15px] text-[#F9F6F9]/92 leading-relaxed">
              Les courbes pleines de Fraunces donnent au nom une présence plus généreuse, tandis
              que le rythme compact et les fruits intégrés préservent une lecture assurée,
              singulière et adulte.
            </p>
          </div>
        </div>

        {/* Interactive Declinations Gallery */}
        <div className="mt-14">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div
              role="tablist"
              aria-label="Déclinaisons du logo et des fruits"
              className="inline-flex flex-wrap border border-[#E4DAE0] bg-[#F9F6F9] p-1"
            >
              {(
                [
                  { id: 'reference', label: '4 références' },
                  { id: 'aplat', label: '8 encres en aplat' },
                  { id: 'contraste', label: 'Un fruit contrasté' },
                  { id: 'fruits', label: 'Les fruits seuls' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={galleryTab === tab.id}
                  onClick={() => setGalleryTab(tab.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    galleryTab === tab.id
                      ? 'bg-[#720D35] text-[#F2E66D]'
                      : 'text-[#5A4450] hover:text-[#720D35]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <p className="text-xs text-[#6D5964]">
              Cliquez sur « Tester au labo » pour charger une déclinaison dans le laboratoire.
            </p>
          </div>

          {galleryTab !== 'fruits' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activePresets.map((preset) => {
                const inkHex = COLOR_BY_ID[preset.inkId].hex;
                const oliveHex = COLOR_BY_ID[preset.oliveId].hex;
                const bgHex = COLOR_BY_ID[preset.bgId].hex;
                return (
                  <div
                    key={preset.id}
                    className="border border-[#E4DAE0] bg-white flex flex-col overflow-hidden"
                  >
                    <div
                      className="h-48 px-8 flex items-center justify-center"
                      style={{ backgroundColor: bgHex }}
                    >
                      <BloomLogo
                        inkColor={inkHex}
                        oliveColor={oliveHex}
                        bgColor={bgHex}
                        withBaseline={preset.withBaseline}
                        className="w-full max-w-[235px] h-auto"
                      />
                    </div>
                    <div className="px-5 py-3.5 border-t border-[#E4DAE0] bg-[#F9F6F9] flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs text-[#3D2A34]">{preset.label}</span>
                      <div className="flex items-center gap-3 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            onSendToLab({
                              inkId: preset.inkId,
                              oliveId: preset.oliveId,
                              bgId: preset.bgId,
                              withBaseline: preset.withBaseline,
                            })
                          }
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#720D35] hover:underline cursor-pointer whitespace-nowrap"
                        >
                          <SlidersHorizontal className="w-3.5 h-3.5" />
                          Tester au labo
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDownloadPreset(preset)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#5A4450] hover:text-[#720D35] cursor-pointer whitespace-nowrap"
                          aria-label={`Télécharger ${preset.label} en SVG`}
                        >
                          <Download className="w-3.5 h-3.5" />
                          SVG
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 border border-[#E4DAE0] bg-[#F9F6F9]">
                <div>
                  <p className="text-sm font-medium text-[#720D35]">
                    En duo, en avatar ou comme ponctuation : chaque fruit peut aussi vivre seul.
                  </p>
                  <p className="text-xs text-[#6D5964] mt-0.5">
                    Les reflets et le noyau reprennent toujours automatiquement la couleur du fond.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {BRAND_COLORS.map((color) => {
                    const selected = color.id === fruitColorId;
                    return (
                      <button
                        key={color.id}
                        type="button"
                        onClick={() => setFruitColorId(color.id)}
                        title={color.name}
                        aria-label={`Afficher les fruits en ${color.name}`}
                        className={`w-7 h-7 border transition-transform duration-150 cursor-pointer ${
                          selected
                            ? 'ring-2 ring-offset-2 ring-[#720D35] scale-110 border-[#720D35]'
                            : 'border-[#B8A5B0] hover:scale-105'
                        }`}
                        style={{ backgroundColor: color.hex }}
                      />
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {(
                  [
                    { variant: 'duo', title: 'Duo Cherry & Olive', usage: 'Avatar & réseaux (min. 32 px)' },
                    { variant: 'olive', title: 'Olive seule', usage: 'Favicon & ponctuation ancrée' },
                    { variant: 'cherry', title: 'Cerise seule', usage: 'Favicon & signature expressive' },
                  ] as const
                ).map((item) => (
                  <div key={item.variant} className="border border-[#E4DAE0] bg-white flex flex-col">
                    <div
                      className="h-44 flex items-center justify-center"
                      style={{ backgroundColor: fruitBgHex }}
                    >
                      <FruitMark
                        variant={item.variant}
                        oliveColor={fruitInk.hex}
                        cherryColor={fruitInk.hex}
                        bgColor={fruitBgHex}
                        className={item.variant === 'duo' ? 'w-28 h-auto' : 'w-20 h-auto'}
                      />
                    </div>
                    <div className="px-5 py-4 border-t border-[#E4DAE0] bg-[#F9F6F9] flex items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-medium text-[#720D35]">{item.title}</p>
                        <p className="text-xs text-[#6D5964]">
                          {fruitInk.name} / {fruitBgName} · {item.usage}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const svg = buildExportableSvg({
                            variant: item.variant,
                            inkColor: fruitInk.hex,
                            oliveColor: fruitInk.hex,
                            bgColor: fruitBgHex,
                            withBaseline: false,
                            includeBackground: true,
                          });
                          downloadSvgFile(svg, `bloom-${item.variant}-${fruitInk.id}.svg`);
                        }}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#720D35] hover:underline cursor-pointer shrink-0"
                      >
                        <Download className="w-3.5 h-3.5" />
                        SVG
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 05 / Palette Deep Winter */}
        <div className="mt-24 pt-16 border-t border-[#E4DAE0]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-[680px]">
              <p className="text-xs tracking-[0.14em] uppercase text-[#6D5964] mb-3">
                05 / Couleurs & déclinaisons · Palette Deep Winter
              </p>
              <h3 className="font-serif text-4xl sm:text-[2.75rem] leading-[1.08] text-[#720D35]">
                La couleur donne <span className="italic text-[#00745F]">le ton.</span>
              </h3>
              <p className="mt-3 text-[15px] text-[#3D2A34] leading-relaxed">
                Une palette Deep Winter sur mesure : froide, profonde et saturée, mais toujours
                joyeuse. Les tons bijoux portent la stature stratégique de BLOOM ; les accents
                givrés gardent son optimisme et sa fantaisie rétro.
              </p>
            </div>

            <div className="inline-flex items-center border border-[#E4DAE0] bg-[#F9F6F9] p-1 self-start md:self-auto">
              <button
                type="button"
                onClick={() => setCopyFormat('hex')}
                className={`px-3.5 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                  copyFormat === 'hex'
                    ? 'bg-[#720D35] text-[#F2E66D]'
                    : 'text-[#5A4450] hover:text-[#720D35]'
                }`}
              >
                Copier en HEX
              </button>
              <button
                type="button"
                onClick={() => setCopyFormat('rgb')}
                className={`px-3.5 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                  copyFormat === 'rgb'
                    ? 'bg-[#720D35] text-[#F2E66D]'
                    : 'text-[#5A4450] hover:text-[#720D35]'
                }`}
              >
                Copier en RGB
              </button>
            </div>
          </div>

          {/* 4 principales */}
          <div className="mt-10">
            <h4 className="text-sm font-semibold text-[#720D35] mb-4">
              Les quatre couleurs principales
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {mainColors.map((color) => {
                const isCopied = copiedId === color.id;
                return (
                  <button
                    key={color.id}
                    type="button"
                    onClick={() => handleCopyColor(color)}
                    className="text-left border border-[#E4DAE0] bg-white hover:border-[#720D35]/60 transition-colors cursor-pointer group flex flex-col"
                  >
                    <div
                      className="h-28 w-full relative flex items-end justify-end p-3"
                      style={{ backgroundColor: color.hex }}
                    >
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-white bg-black/35 px-2 py-1 opacity-90 group-hover:opacity-100">
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            Copié
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            {copyFormat === 'hex' ? color.hex : `rgb(${color.rgb})`}
                          </>
                        )}
                      </span>
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-baseline justify-between gap-2">
                          <p className="text-sm font-semibold text-[#24161D]">{color.name}</p>
                          <span className="text-xs font-mono text-[#6D5964] tabular-nums">
                            {color.hex}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#6D5964]">{color.mood}</p>
                      </div>
                      <p className="mt-3 pt-2.5 border-t border-[#E4DAE0]/70 text-xs text-[#3D2A34] leading-relaxed">
                        {color.usage}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4 annexes */}
          <div className="mt-10">
            <h4 className="text-sm font-semibold text-[#720D35] mb-4">
              Les quatre couleurs annexes
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {annexColors.map((color) => {
                const isCopied = copiedId === color.id;
                const isLight = color.id === 'rose-givre' || color.id === 'citron-givre';
                return (
                  <button
                    key={color.id}
                    type="button"
                    onClick={() => handleCopyColor(color)}
                    className="text-left border border-[#E4DAE0] bg-white hover:border-[#720D35]/60 transition-colors cursor-pointer group flex flex-col"
                  >
                    <div
                      className="h-28 w-full relative flex items-end justify-end p-3"
                      style={{ backgroundColor: color.hex }}
                    >
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-1 ${
                          isLight ? 'bg-[#720D35]/90 text-[#F2E66D]' : 'bg-black/35 text-white'
                        }`}
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            Copié
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            {copyFormat === 'hex' ? color.hex : `rgb(${color.rgb})`}
                          </>
                        )}
                      </span>
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-baseline justify-between gap-2">
                          <p className="text-sm font-semibold text-[#24161D]">{color.name}</p>
                          <span className="text-xs font-mono text-[#6D5964] tabular-nums">
                            {color.hex}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#6D5964]">{color.mood}</p>
                      </div>
                      <p className="mt-3 pt-2.5 border-t border-[#E4DAE0]/70 text-xs text-[#3D2A34] leading-relaxed">
                        {color.usage}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
