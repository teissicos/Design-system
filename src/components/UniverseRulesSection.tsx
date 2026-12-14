import { useState } from 'react';
import { ArrowUp, Check, Copy, Eye, EyeOff } from 'lucide-react';
import { EMAIL_SIGNATURE_TEXT } from '../data/brandData';
import { BloomLogo, FruitMark } from './BloomLogo';

export function UniverseRulesSection() {
  const [showRespiration, setShowRespiration] = useState(true);
  const [testWidthPx, setTestWidthPx] = useState(220);
  const [specimenText, setSpecimenText] = useState('Révéler ce qui est déjà là.');
  const [copiedEmailSig, setCopiedEmailSig] = useState(false);

  const handleCopyEmailSig = () => {
    navigator.clipboard?.writeText(EMAIL_SIGNATURE_TEXT).catch(() => {});
    setCopiedEmailSig(true);
    window.setTimeout(() => setCopiedEmailSig(false), 1800);
  };

  const sizeRecommendation =
    testWidthPx >= 200
      ? {
          status: 'Signature complète avec baseline',
          detail: 'Au-delà de 200 px, la baseline « your business, yourself » reste parfaitement lisible.',
          mode: 'logo-baseline' as const,
        }
      : testWidthPx >= 100
        ? {
            status: 'Signature sans baseline',
            detail: 'Entre 100 px et 199 px, retirez la baseline pour préserver la netteté du mot-symbole.',
            mode: 'logo-nobaseline' as const,
          }
        : testWidthPx >= 32
          ? {
              status: 'Duo de fruits seul',
              detail: 'Entre 32 px et 99 px, basculez sur le duo Cherry & Olive (avatars, pastilles sociales).',
              mode: 'duo' as const,
            }
          : {
              status: 'Fruit seul (favicon)',
              detail: 'Sous 32 px (ex. favicon 16 px), privilégiez un fruit unique (Olive ou Cerise).',
              mode: 'cherry' as const,
            };

  return (
    <section
      id="usages"
      className="py-20 md:py-28 border-t border-[#E4DAE0] bg-white scroll-mt-16"
    >
      <div className="max-w-[1180px] mx-auto px-6">
        {/* 07 / L'Univers de Marque */}
        <div className="max-w-[740px]">
          <p className="text-xs tracking-[0.14em] uppercase text-[#6D5964] mb-3">
            07 / L’univers de marque · Piste 02
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl leading-[1.08] text-[#720D35]">
            Rétro. Girly.{' '}
            <span className="italic text-[#00745F]">Et pleinement affirmé.</span>
          </h2>
          <p className="mt-4 text-[15px] text-[#3D2A34] leading-relaxed">
            Un univers premium mais pas institutionnel, ludique sans être enfantin, féminin sans
            être fragile.
          </p>
        </div>

        {/* 4-Panel Brand Moodboard faithful to PDF page 17 */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Panel 1: Osez éclore. */}
          <div className="bg-[#720D35] p-8 sm:p-10 min-h-[280px] flex flex-col justify-between">
            <p className="text-[11px] tracking-[0.16em] uppercase text-[#EBC7DE]">
              Le potentiel est déjà là
            </p>
            <div className="py-4">
              <p className="font-serif text-5xl sm:text-6xl leading-[0.95] text-[#F2E66D]">Osez</p>
              <p className="font-serif text-5xl sm:text-6xl leading-[0.98] italic text-[#EBC7DE]">
                éclore.
              </p>
            </div>
            <BloomLogo
              inkColor="#F2E66D"
              oliveColor="#EBC7DE"
              bgColor="#720D35"
              withBaseline={false}
              className="w-36 h-auto"
            />
          </div>

          {/* Panel 2: Damier Cherry & Olive */}
          <div className="grid grid-cols-3 grid-rows-3 min-h-[280px] overflow-hidden border border-[#E4DAE0]">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((idx) => {
              const isPink = idx % 2 === 0;
              return (
                <div
                  key={idx}
                  className="flex items-center justify-center p-4"
                  style={{ backgroundColor: isPink ? '#D42F70' : '#00745F' }}
                >
                  <FruitMark
                    variant="duo"
                    oliveColor={isPink ? '#00745F' : '#F2E66D'}
                    cherryColor={isPink ? '#720D35' : '#F2E66D'}
                    bgColor={isPink ? '#D42F70' : '#00745F'}
                    className="w-14 sm:w-16 h-auto"
                  />
                </div>
              );
            })}
          </div>

          {/* Panel 3: Rayures + Calm zone */}
          <div
            className="min-h-[280px] p-5 flex items-center justify-center border border-[#E4DAE0]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, #00745F 0 24px, #F2E66D 24px 48px)',
            }}
          >
            <div className="bg-[#F2E66D] w-full h-full px-6 py-8 flex flex-col items-center justify-between text-center">
              <BloomLogo
                inkColor="#720D35"
                oliveColor="#00745F"
                bgColor="#F2E66D"
                withBaseline={false}
                className="w-36 h-auto"
              />
              <div className="pt-6">
                <p className="font-serif text-2xl sm:text-3xl leading-snug text-[#720D35]">
                  Deux énergies.
                </p>
                <p className="font-serif text-2xl sm:text-3xl leading-snug italic text-[#720D35]">
                  Un même élan.
                </p>
              </div>
            </div>
          </div>

          {/* Panel 4: bloom_leclub */}
          <div className="bg-[#D42F70] text-white p-8 sm:p-10 min-h-[280px] flex flex-col items-center justify-center text-center gap-5">
            <FruitMark
              variant="duo"
              oliveColor="#00745F"
              cherryColor="#720D35"
              bgColor="#D42F70"
              className="w-28 h-auto"
            />
            <div>
              <p className="text-lg font-semibold tracking-tight text-white">bloom_leclub</p>
              <p className="mt-1 text-[11px] tracking-[0.2em] uppercase text-[#F2E66D]">
                Révéler · Structurer · Oser
              </p>
            </div>
          </div>
        </div>

        {/* Formes / Motifs / Ton */}
        <div className="mt-8 pt-7 border-t border-[#E4DAE0] grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-sm font-semibold text-[#720D35]">Les formes</h3>
            <p className="mt-1.5 text-sm text-[#3D2A34] leading-relaxed">
              Lettres généreuses, fruits intégrés, contreformes simples et courbes vivantes.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[#720D35]">Les motifs</h3>
            <p className="mt-1.5 text-sm text-[#3D2A34] leading-relaxed">
              Damiers, rayures et duo Cherry & Olive pour prolonger la signature. Un seul motif
              dominant par composition et une zone calme réservée au texte.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[#720D35]">Le ton</h3>
            <p className="mt-1.5 text-sm text-[#3D2A34] leading-relaxed">
              Chaleureux, stimulant, exigeant et fier de ce qui est déjà accompli.
            </p>
          </div>
        </div>

        {/* Mises en situation (« BLOOM, en vrai. ») */}
        <div className="mt-20 pt-16 border-t border-[#E4DAE0]">
          <div className="max-w-[680px]">
            <p className="text-xs tracking-[0.14em] uppercase text-[#6D5964] mb-3">
              Mises en situation · BLOOM, en vrai.
            </p>
            <h3 className="font-serif text-3xl sm:text-4xl text-[#720D35]">
              Une même identité, des compositions adaptées à chaque support.
            </h3>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Présentation commerciale */}
            <div className="border border-[#E4DAE0] flex flex-col">
              <div className="bg-[#720D35] p-7 flex-1 flex flex-col justify-between min-h-[220px]">
                <p className="text-[11px] tracking-[0.15em] uppercase text-[#F2E66D]">
                  Présentation commerciale
                </p>
                <div className="my-4 flex justify-center">
                  <BloomLogo
                    inkColor="#F2E66D"
                    oliveColor="#EBC7DE"
                    bgColor="#720D35"
                    withBaseline={true}
                    className="w-40 h-auto"
                  />
                </div>
                <p className="font-serif text-xl text-[#F2E66D] leading-snug">
                  Votre prochain chapitre commence <span className="italic">avec vous.</span>
                </p>
              </div>
              <div className="px-5 py-3 bg-[#F9F6F9] border-t border-[#E4DAE0] text-xs text-[#5A4450]">
                Présentation commerciale · Cerise noire & Citron givré
              </div>
            </div>

            {/* Site internet */}
            <div className="border border-[#E4DAE0] flex flex-col">
              <div className="bg-[#EBC7DE] p-7 flex-1 flex flex-col justify-between min-h-[220px] text-center">
                <p className="text-[11px] tracking-[0.15em] uppercase text-[#720D35]">
                  Site internet
                </p>
                <div className="my-4 flex justify-center">
                  <BloomLogo
                    inkColor="#720D35"
                    oliveColor="#D42F70"
                    bgColor="#EBC7DE"
                    withBaseline={false}
                    className="w-40 h-auto"
                  />
                </div>
                <p className="font-serif text-xl text-[#720D35] leading-snug">
                  Tout commence par ce qui est <span className="italic">déjà en vous.</span>
                </p>
              </div>
              <div className="px-5 py-3 bg-[#F9F6F9] border-t border-[#E4DAE0] text-xs text-[#5A4450]">
                Site internet · Rose givré & Cerise noire
              </div>
            </div>

            {/* Carte de visite */}
            <div className="border border-[#E4DAE0] flex flex-col">
              <div className="bg-[#512A72] p-7 flex-1 flex flex-col justify-between min-h-[220px]">
                <p className="text-[11px] tracking-[0.15em] uppercase text-[#EBC7DE]">
                  Carte de visite
                </p>
                <div className="my-4 flex justify-center">
                  <BloomLogo
                    inkColor="#EBC7DE"
                    oliveColor="#F2E66D"
                    bgColor="#512A72"
                    withBaseline={false}
                    className="w-40 h-auto"
                  />
                </div>
                <p className="font-serif text-xl italic text-[#EBC7DE] leading-snug">
                  Conseil stratégique & accompagnement
                </p>
              </div>
              <div className="px-5 py-3 bg-[#F9F6F9] border-t border-[#E4DAE0] text-xs text-[#5A4450]">
                Carte de visite · Prune royale & Rose givré
              </div>
            </div>

            {/* Publication sociale */}
            <div className="border border-[#E4DAE0] flex flex-col">
              <div className="bg-[#163D8C] p-7 flex-1 flex flex-col items-center justify-between min-h-[220px] text-center">
                <p className="text-[11px] tracking-[0.15em] uppercase text-[#F2E66D]">
                  Publication sociale
                </p>
                <FruitMark
                  variant="duo"
                  oliveColor="#EBC7DE"
                  cherryColor="#F2E66D"
                  bgColor="#163D8C"
                  className="w-24 h-auto my-3"
                />
                <p className="font-serif text-2xl italic text-[#F2E66D]">Osez éclore.</p>
              </div>
              <div className="px-5 py-3 bg-[#F9F6F9] border-t border-[#E4DAE0] text-xs text-[#5A4450]">
                Publication sociale · Bleu saphir & duo givré
              </div>
            </div>

            {/* Kit de bienvenue */}
            <div className="border border-[#E4DAE0] flex flex-col">
              <div className="bg-[#075B63] p-7 flex-1 flex flex-col justify-between min-h-[220px]">
                <p className="text-[11px] tracking-[0.15em] uppercase text-[#EBC7DE]">
                  Kit de bienvenue
                </p>
                <FruitMark
                  variant="duo"
                  oliveColor="#D42F70"
                  cherryColor="#EBC7DE"
                  bgColor="#075B63"
                  className="w-24 h-auto my-3"
                />
                <p className="font-serif text-xl text-[#F9F6F9] leading-snug">
                  Bienvenue dans votre <span className="italic text-[#EBC7DE]">prochaine saison.</span>
                </p>
              </div>
              <div className="px-5 py-3 bg-[#F9F6F9] border-t border-[#E4DAE0] text-xs text-[#5A4450]">
                Kit de bienvenue · Pétrole, Framboise & Rose givré
              </div>
            </div>

            {/* Pied d'e-mail texte prêt à copier (PDF page 21) */}
            <div className="border border-[#E4DAE0] flex flex-col bg-[#F9F6F9]">
              <div className="p-7 flex-1 flex flex-col justify-between min-h-[220px]">
                <div>
                  <p className="text-[11px] tracking-[0.15em] uppercase text-[#6D5964]">
                    Pied d’e-mail texte
                  </p>
                  <p className="mt-1 text-xs text-[#5A4450]">
                    Une signature en texte, sans image bloquée ni coordonnées inventées.
                  </p>
                </div>

                <div className="my-4 bg-white border border-[#E4DAE0] p-4 space-y-1">
                  <p className="text-sm font-semibold text-[#720D35]">Charline Teissier Blanche</p>
                  <p className="text-xs text-[#3D2A34]">Conseil stratégique & accompagnement</p>
                  <p className="text-xs text-[#720D35] pt-0.5">
                    <strong className="tracking-wide">BLOOM</strong> ·{' '}
                    <span className="italic">your business, yourself</span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmailSig}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#720D35] text-[#F2E66D] text-xs font-medium hover:bg-[#5B092A] transition-colors cursor-pointer"
                >
                  {copiedEmailSig ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Signature copiée
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copier la signature texte
                    </>
                  )}
                </button>
              </div>
              <div className="px-5 py-3 bg-white border-t border-[#E4DAE0] text-xs text-[#5A4450]">
                Signature e-mail · Prête à coller
              </div>
            </div>
          </div>
        </div>

        {/* 08 / Règles d'usage & Simulateurs interactifs (PDF page 22) */}
        <div className="mt-24 pt-16 border-t border-[#E4DAE0]">
          <div className="max-w-[740px]">
            <p className="text-xs tracking-[0.14em] uppercase text-[#6D5964] mb-3">
              08 / Règles d’usage · Simulateurs de contrôle
            </p>
            <h3 className="font-serif text-4xl sm:text-[2.75rem] leading-[1.08] text-[#720D35]">
              Garder l’esprit, <span className="italic text-[#00745F]">protéger la lecture.</span>
            </h3>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Simulator 1: Respiration 1x l */}
            <div className="border border-[#E4DAE0] bg-[#F9F6F9] p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <h4 className="text-base font-semibold text-[#720D35]">Zone de respiration</h4>
                  <button
                    type="button"
                    onClick={() => setShowRespiration((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#E4DAE0] bg-white text-[#720D35] hover:bg-[#F5EEF3] cursor-pointer whitespace-nowrap"
                  >
                    {showRespiration ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        Masquer le gabarit
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        Afficher 1× l
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-2 text-sm text-[#3D2A34] leading-relaxed">
                  Laisser au moins l’épaisseur du « l » autour de la signature. Poser le logo sur un
                  aplat, jamais directement sur un damier, des rayures serrées ou une photo chargée.
                </p>
              </div>

              <div className="bg-white border border-[#E4DAE0] p-6 flex items-center justify-center min-h-[190px]">
                <BloomLogo
                  inkColor="#720D35"
                  oliveColor="#D42F70"
                  bgColor="#FFFFFF"
                  withBaseline={true}
                  showRespirationGuide={showRespiration}
                  className="w-full max-w-[260px] h-auto"
                />
              </div>
            </div>

            {/* Simulator 2: Minimum Size Slider */}
            <div className="border border-[#E4DAE0] bg-[#F9F6F9] p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <h4 className="text-base font-semibold text-[#720D35]">
                    Testeur de petites tailles
                  </h4>
                  <span className="text-sm font-semibold text-[#720D35] font-mono tabular-nums">
                    {testWidthPx} px
                  </span>
                </div>
                <p className="mt-2 text-sm text-[#3D2A34] leading-relaxed">
                  Repères de départ : 200 px avec baseline, 100 px sans baseline, 32 px pour le duo
                  ; en favicon, préférer un fruit seul.
                </p>

                <div className="mt-4">
                  <input
                    type="range"
                    min={16}
                    max={260}
                    step={4}
                    value={testWidthPx}
                    onChange={(e) => setTestWidthPx(Number(e.target.value))}
                    aria-label="Largeur du logo en pixels"
                    className="w-full accent-[#720D35] cursor-pointer"
                  />
                  <div className="mt-1 flex justify-between text-[11px] text-[#6D5964] tabular-nums">
                    <button type="button" onClick={() => setTestWidthPx(16)} className="hover:text-[#720D35] cursor-pointer">
                      16 px (Favicon)
                    </button>
                    <button type="button" onClick={() => setTestWidthPx(32)} className="hover:text-[#720D35] cursor-pointer">
                      32 px (Duo)
                    </button>
                    <button type="button" onClick={() => setTestWidthPx(100)} className="hover:text-[#720D35] cursor-pointer">
                      100 px
                    </button>
                    <button type="button" onClick={() => setTestWidthPx(200)} className="hover:text-[#720D35] cursor-pointer">
                      200 px
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-[#E4DAE0] p-6 flex flex-col items-center justify-center min-h-[150px] gap-4">
                <div className="flex items-center justify-center min-h-[84px]">
                  {sizeRecommendation.mode === 'logo-baseline' && (
                    <BloomLogo
                      inkColor="#720D35"
                      oliveColor="#D42F70"
                      bgColor="#FFFFFF"
                      withBaseline={true}
                      className="h-auto"
                      style={{ width: `${testWidthPx}px` }}
                    />
                  )}
                  {sizeRecommendation.mode === 'logo-nobaseline' && (
                    <BloomLogo
                      inkColor="#720D35"
                      oliveColor="#D42F70"
                      bgColor="#FFFFFF"
                      withBaseline={false}
                      className="h-auto"
                      style={{ width: `${testWidthPx}px` }}
                    />
                  )}
                  {sizeRecommendation.mode === 'duo' && (
                    <div style={{ width: `${testWidthPx}px` }}>
                      <FruitMark
                        variant="duo"
                        oliveColor="#D42F70"
                        cherryColor="#720D35"
                        bgColor="#FFFFFF"
                        className="w-full h-auto"
                        ariaLabel="Duo à taille réduite"
                      />
                    </div>
                  )}
                  {sizeRecommendation.mode === 'cherry' && (
                    <div
                      className="flex items-center justify-center border border-[#E4DAE0] bg-[#720D35]"
                      style={{ width: `${Math.max(24, testWidthPx)}px`, height: `${Math.max(24, testWidthPx)}px` }}
                    >
                      <FruitMark
                        variant="cherry"
                        oliveColor="#EBC7DE"
                        cherryColor="#F2E66D"
                        bgColor="#720D35"
                        className="w-4/5 h-4/5"
                      />
                    </div>
                  )}
                </div>
                <div className="text-center">
                  <p className="text-xs font-semibold text-[#00745F]">
                    Recommandation : {sizeRecommendation.status}
                  </p>
                  <p className="text-xs text-[#5A4450] mt-0.5">{sizeRecommendation.detail}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Live Typography Specimen + À éviter */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 border border-[#E4DAE0] bg-[#F9F6F9] p-7 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="text-base font-semibold text-[#720D35]">
                    Spécimen typographique en direct
                  </h4>
                  <p className="text-xs text-[#6D5964]">
                    Cormorant Garamond · DM Sans · Pinyon Script — Ne pas recomposer le logo avec
                    une police.
                  </p>
                </div>
                <input
                  type="text"
                  value={specimenText}
                  onChange={(e) => setSpecimenText(e.target.value)}
                  aria-label="Tester une phrase dans les polices BLOOM"
                  placeholder="Écrire une phrase d’essai..."
                  className="px-3 py-1.5 text-xs bg-white border border-[#E4DAE0] text-[#24161D] w-full sm:w-64 focus:outline-none focus:border-[#720D35]"
                />
              </div>

              <div className="space-y-4 pt-2">
                <div className="bg-white border border-[#E4DAE0] p-5">
                  <p className="text-[11px] uppercase tracking-[0.12em] text-[#6D5964] mb-1">
                    Cormorant Garamond · Grands titres & italiques éditoriaux
                  </p>
                  <p className="font-serif text-3xl sm:text-4xl text-[#720D35] leading-tight">
                    {specimenText || 'Révéler ce qui est déjà là.'}
                  </p>
                </div>

                <div className="bg-white border border-[#E4DAE0] p-5">
                  <p className="text-[11px] uppercase tracking-[0.12em] text-[#6D5964] mb-1">
                    DM Sans · Lecture courante, interface & baseline
                  </p>
                  <p className="font-sans text-base text-[#24161D] leading-relaxed">
                    {specimenText || 'Révéler ce qui est déjà là.'} — your business, yourself
                  </p>
                </div>

                <div className="bg-white border border-[#E4DAE0] p-5">
                  <p className="text-[11px] uppercase tracking-[0.12em] text-[#6D5964] mb-1">
                    Pinyon Script · Accent ponctuel uniquement
                  </p>
                  <p
                    className="text-4xl text-[#00745F] leading-snug"
                    style={{ fontFamily: '"Pinyon Script", cursive' }}
                  >
                    {specimenText || 'Révéler ce qui est déjà là.'}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 border border-[#E4DAE0] bg-[#720D35] text-[#F9F6F9] p-7 space-y-5">
              <h4 className="font-serif text-2xl text-[#F2E66D]">À éviter impérativement</h4>
              <ul className="space-y-3 text-sm text-[#F9F6F9]/92 leading-relaxed">
                <li className="pb-3 border-b border-[#EBC7DE]/20">
                  Ne jamais étirer, incliner, déformer ou cerner d’un contour le logo BLOOM.
                </li>
                <li className="pb-3 border-b border-[#EBC7DE]/20">
                  Ne pas déplacer ni séparer les fruits Cherry & Olive à l’intérieur du mot-symbole.
                </li>
                <li className="pb-3 border-b border-[#EBC7DE]/20">
                  Ne jamais poser la signature directement sur un damier, des rayures serrées ou une
                  photographie chargée.
                </li>
                <li className="pb-3 border-b border-[#EBC7DE]/20">
                  Ne pas recomposer le logo « bloom » avec une police système ou standard.
                </li>
                <li>
                  En impression une couleur, choisir une version monochrome officielle et valider
                  une épreuve sur le papier choisi.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Quiet Editorial Footer */}
      <footer className="mt-24 pt-10 border-t border-[#E4DAE0] bg-[#F9F6F9]">
        <div className="max-w-[1180px] mx-auto px-6 pb-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6D5964]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-[#720D35]">BLOOM</span>
            <span aria-hidden="true">·</span>
            <span>Charte graphique</span>
            <span aria-hidden="true">·</span>
            <span>Piste 02 Club plus rond</span>
            <span aria-hidden="true">·</span>
            <span>Charline Teissier Blanche</span>
          </div>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 text-[#720D35] font-medium hover:underline whitespace-nowrap"
          >
            Haut de page
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </footer>
    </section>
  );
}
