import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { BloomLogo, FruitMark } from './BloomLogo';

export function HeroIdentity() {
  const [focusedSeed, setFocusedSeed] = useState<'both' | 'cherry' | 'olive'>('both');

  return (
    <div id="top">
      {/* Monumental Cerise noire editorial cover faithful to PDF Page 1 */}
      <section className="bg-[#720D35] text-[#F9F6F9] relative">
        <div className="max-w-[1180px] mx-auto px-6 pt-10 pb-20 md:pt-14 md:pb-24">
          {/* Editorial top metadata strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#D42F70]/50 text-xs tracking-[0.14em] uppercase text-[#F2E66D]">
            <span>BLOOM Studio d’identité</span>
            <span>Édition 01 · Club plus rond</span>
          </div>

          {/* Center signature + editorial cover headline */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-14 md:pt-20">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs tracking-[0.16em] uppercase text-[#F2E66D] font-medium">
                Le potentiel est déjà là.
              </p>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.5rem] leading-[1.02] font-normal text-[#F2E66D]">
                Charte graphique.
              </h1>
              <p className="text-base sm:text-lg text-[#F9F6F9]/92 max-w-[48ch] leading-relaxed">
                Un univers rétro, girly et pleinement affirmé. Cette édition interactive rassemble
                l’identité de marque, la méthode CTB, le système logo et le laboratoire chromatique
                à 1 000 combinaisons.
              </p>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <a
                  href="#laboratoire"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#F2E66D] text-[#720D35] text-sm font-semibold hover:bg-[#F7EE92] transition-colors duration-150 whitespace-nowrap"
                >
                  Ouvrir le laboratoire chromatique
                </a>
                <a
                  href="#methode-ctb"
                  className="inline-flex items-center gap-2 px-5 py-3 border border-[#EBC7DE]/50 text-[#F9F6F9] text-sm font-medium hover:bg-[#5E0A2B] transition-colors duration-150 whitespace-nowrap"
                >
                  Explorer la méthode CTB
                  <ArrowDown className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Official Signature Plate */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center">
              <div className="w-full max-w-[400px] border border-[#EBC7DE]/25 bg-[#630A2D] px-8 py-12 flex flex-col items-center">
                <BloomLogo
                  inkColor="#F2E66D"
                  oliveColor="#EBC7DE"
                  bgColor="#630A2D"
                  withBaseline={true}
                  className="w-full max-w-[290px] h-auto"
                />
                <div className="mt-8 pt-4 w-full border-t border-[#EBC7DE]/20 flex items-center justify-between text-xs text-[#EBC7DE]">
                  <span>Signature officielle</span>
                  <span>Piste 02 · Club plus rond</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Signature Framboise bottom band from PDF cover */}
        <div className="h-3 w-full bg-[#D42F70]" aria-hidden="true" />
      </section>

      {/* Chapitre 01 — Le projet en un regard & L'histoire Cherry & Olive */}
      <section id="identite" className="py-20 md:py-28 scroll-mt-16">
        <div className="max-w-[1180px] mx-auto px-6">
          {/* Opening spread: Révéler ce qui est déjà là */}
          <div className="max-w-[760px]">
            <p className="text-xs tracking-[0.14em] uppercase text-[#6D5964] mb-4">
              01 / L’identité · Éclore, s’épanouir
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] text-[#720D35]">
              Révéler ce qui est{' '}
              <span className="italic text-[#00745F]">déjà là.</span>
            </h2>
            <p className="mt-6 text-lg sm:text-xl font-medium text-[#720D35] leading-snug">
              Une marque de conseil stratégique pour faire grandir l’entreprise et la personne qui
              la porte.
            </p>
            <p className="mt-5 text-base text-[#3D2A34] leading-relaxed max-w-[68ch]">
              BLOOM part d’une conviction : une entreprise et son dirigeant possèdent déjà des
              forces, une identité et un potentiel. Le rôle de l’accompagnement est de les rendre
              visibles, de leur donner une structure et de créer les bonnes conditions pour aller
              plus loin.
            </p>
          </div>

          {/* Le Nom & La Conviction hairline columns */}
          <div className="mt-12 pt-8 border-t border-[#E4DAE0] grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <p className="text-xs tracking-[0.14em] uppercase text-[#6D5964] mb-3">Le nom</p>
              <p className="text-[15px] text-[#24161D] leading-relaxed">
                <strong className="font-semibold text-[#720D35]">Bloom</strong> signifie « éclore »,
                « fleurir », « s’épanouir ». Il parle d’évolution, pas de transformation en quelqu’un
                d’autre.
              </p>
            </div>
            <div>
              <p className="text-xs tracking-[0.14em] uppercase text-[#6D5964] mb-3">
                La conviction
              </p>
              <p className="text-[15px] text-[#24161D] leading-relaxed">
                Reconnaître la valeur de ce que l’on fait déjà donne l’envie et la confiance
                nécessaires pour oser davantage.
              </p>
            </div>
          </div>

          {/* Citron givré statement block — La Grande Idée */}
          <div className="mt-12 bg-[#F2E66D] px-8 py-9 md:px-12 md:py-11">
            <p className="text-xs tracking-[0.14em] uppercase text-[#720D35] font-semibold mb-3">
              La grande idée
            </p>
            <p className="font-serif text-2xl sm:text-3xl md:text-[2.15rem] leading-snug text-[#720D35] max-w-[38ch]">
              Chaque entreprise a sa graine. BLOOM l’aide à révéler ce qu’elle peut devenir.
            </p>
          </div>

          {/* L'histoire & Cherry & Olive */}
          <div className="mt-20 pt-16 border-t border-[#E4DAE0]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs tracking-[0.14em] uppercase text-[#6D5964] mb-3">
                  L’histoire · Les deux graines
                </p>
                <h3 className="font-serif text-4xl sm:text-[2.75rem] leading-[1.08] text-[#720D35]">
                  Tout commence par <span className="italic text-[#00745F]">une graine.</span>
                </h3>
                <p className="mt-4 text-sm text-[#6D5964]">
                  Un potentiel n’a pas besoin d’être inventé pour exister.
                </p>
              </div>
              <div className="lg:col-span-7 space-y-4 text-[15px] text-[#3D2A34] leading-relaxed max-w-[66ch]">
                <p>
                  Une graine porte déjà en elle une essence, une identité et un potentiel qui lui
                  sont propres. Elle n’a pas besoin de devenir une autre graine pour grandir. Elle a
                  besoin de bonnes conditions : un environnement adapté, du soin, de la structure
                  et, parfois, d’un nouvel élan.
                </p>
                <p>
                  Entre ce que l’on est, ce que l’on souhaite devenir et ce que l’on parvient à
                  construire, il existe parfois un chemin à éclaircir.{' '}
                  <strong className="font-semibold text-[#24161D]">
                    BLOOM accompagne ce chemin
                  </strong>{' '}
                  : faire germer les idées, révéler les potentiels et nourrir les ambitions, sans
                  dénaturer ce qui rend chacun unique.
                </p>
              </div>
            </div>

            {/* Interactive focus selector for Cherry & Olive */}
            <div className="mt-14 flex flex-wrap items-center justify-between gap-4 mb-6">
              <h4 className="font-serif text-2xl sm:text-3xl text-[#720D35]">
                Cherry & Olive : deux énergies indissociables.
              </h4>
              <div
                role="tablist"
                aria-label="Explorer les deux énergies"
                className="inline-flex border border-[#E4DAE0] bg-white p-1"
              >
                {(
                  [
                    { key: 'both', label: 'Les deux énergies' },
                    { key: 'cherry', label: 'Cherry' },
                    { key: 'olive', label: 'Olive' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={focusedSeed === tab.key}
                    onClick={() => setFocusedSeed(tab.key)}
                    className={`px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                      focusedSeed === tab.key
                        ? 'bg-[#720D35] text-[#F2E66D]'
                        : 'text-[#5A4450] hover:text-[#720D35]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Dual energy cards — WCAG AA verified colors on Cerise noire & Émeraude */}
            <div className="grid grid-cols-1 md:grid-cols-2 items-stretch">
              {/* Cherry card */}
              <div
                onClick={() => setFocusedSeed(focusedSeed === 'cherry' ? 'both' : 'cherry')}
                className={`bg-[#720D35] text-[#F9F6F9] p-8 md:p-10 transition-opacity duration-200 cursor-pointer flex flex-col justify-between ${
                  focusedSeed === 'olive' ? 'opacity-45' : 'opacity-100'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-xs tracking-[0.14em] uppercase text-[#EBC7DE]">
                      Cherry / La cerise
                    </p>
                    <FruitMark
                      variant="cherry"
                      oliveColor="#EBC7DE"
                      cherryColor="#F2E66D"
                      bgColor="#720D35"
                      className="w-11 h-11 shrink-0"
                    />
                  </div>
                  <h5 className="mt-4 font-serif text-3xl sm:text-4xl text-[#F2E66D]">
                    L’envie d’oser.
                  </h5>
                  <p className="mt-4 text-[15px] text-[#F9F6F9]/92 leading-relaxed">
                    La couleur, l’énergie, l’audace, le plaisir et le petit supplément qui fait la
                    différence.
                  </p>
                </div>
                <p className="mt-8 pt-4 border-t border-[#EBC7DE]/25 text-xs text-[#EBC7DE]">
                  Dans le logo · Le second « o », encre principale et élan affirmé
                </p>
              </div>

              {/* Olive card — High-contrast white & Citron givré on Émeraude #00745F */}
              <div
                onClick={() => setFocusedSeed(focusedSeed === 'olive' ? 'both' : 'olive')}
                className={`bg-[#00745F] text-white p-8 md:p-10 transition-opacity duration-200 cursor-pointer flex flex-col justify-between ${
                  focusedSeed === 'cherry' ? 'opacity-45' : 'opacity-100'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-xs tracking-[0.14em] uppercase text-[#F2E66D]">
                      Olive / L’olive
                    </p>
                    <FruitMark
                      variant="olive"
                      oliveColor="#F2E66D"
                      cherryColor="#FFFFFF"
                      bgColor="#00745F"
                      className="w-11 h-11 shrink-0"
                    />
                  </div>
                  <h5 className="mt-4 font-serif text-3xl sm:text-4xl text-[#F2E66D]">
                    La force d’être.
                  </h5>
                  <p className="mt-4 text-[15px] text-white/95 leading-relaxed">
                    L’ancrage, la profondeur, la maturité, la force tranquille et la construction
                    dans le temps.
                  </p>
                </div>
                <p className="mt-8 pt-4 border-t border-white/25 text-xs text-[#F2E66D]">
                  Dans le logo · Le premier « o », accent contrasté et stabilité
                </p>
              </div>
            </div>

            {/* Framboise origin callout — Crisp white text for WCAG contrast */}
            <div className="mt-8 bg-[#D42F70] text-white px-8 py-6 md:px-10 md:py-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <p className="text-base sm:text-lg font-medium leading-snug max-w-[60ch]">
                Les deux fruits ne décorent pas le nom : ils racontent son origine. C’est pourquoi
                ils deviennent les deux O de BLOOM.
              </p>
              <FruitMark
                variant="duo"
                oliveColor="#F2E66D"
                cherryColor="#FFFFFF"
                bgColor="#D42F70"
                className="w-16 h-auto shrink-0"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
