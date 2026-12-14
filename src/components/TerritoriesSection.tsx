import { useState } from 'react';
import { BUSINESS_FIELDS, PERSONALITY_TRAITS } from '../data/brandData';

export function TerritoriesSection() {
  const [activeTerritory, setActiveTerritory] = useState<'business' | 'yourself'>('business');

  return (
    <section
      id="territoires"
      className="py-20 md:py-28 border-t border-[#E4DAE0] bg-white scroll-mt-16"
    >
      <div className="max-w-[1180px] mx-auto px-6">
        {/* Positionnement & Promesse */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.14em] uppercase text-[#6D5964] mb-3">
              02 / Positionnement & territoires
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl leading-[1.06] text-[#720D35]">
              De la hauteur.
              <br />
              De la cohérence.
              <br />
              <span className="italic text-[#00745F]">Et de l’élan.</span>
            </h2>
            <p className="mt-5 text-sm text-[#6D5964]">
              Faire grandir l’entreprise tout en permettant à son dirigeant de grandir avec elle.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-lg font-medium text-[#720D35] leading-snug">
              BLOOM est une société de conseil et d’accompagnement stratégique, aux côtés des
              entreprises et de leurs dirigeants pour les aider à se structurer, à évoluer et à se
              développer.
            </p>
            <p className="text-[15px] text-[#3D2A34] leading-relaxed">
              Son apport : un regard extérieur, de la méthode et une vision transversale. Prendre du
              recul, identifier les priorités et relier les sujets pour construire des décisions
              cohérentes et durables. L’accompagnement ne se limite pas au marketing : stratégie,
              organisation, ressources humaines, finance, commerce, communication et management
              contribuent ensemble au développement.
            </p>

            {/* Promesse block in Citron givré */}
            <div className="bg-[#F2E66D] px-7 py-7">
              <p className="text-xs tracking-[0.14em] uppercase text-[#720D35] font-semibold mb-2">
                La promesse
              </p>
              <p className="font-serif text-2xl sm:text-[1.75rem] leading-snug text-[#720D35]">
                Aider les entreprises à révéler leur potentiel. Et les dirigeants à prendre
                pleinement conscience du leur.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-3">
              <div className="pt-4 border-t border-[#E4DAE0]">
                <h3 className="font-serif text-xl italic text-[#720D35] mb-2">
                  Ce que BLOOM apporte
                </h3>
                <p className="text-sm text-[#3D2A34] leading-relaxed">
                  De la clarté pour décider. De la cohérence pour construire. Une structure pour les
                  ambitions. Une dynamique pour avancer.
                </p>
              </div>
              <div className="pt-4 border-t border-[#E4DAE0]">
                <h3 className="font-serif text-xl italic text-[#720D35] mb-2">
                  Ce que BLOOM ne cherche pas
                </h3>
                <p className="text-sm text-[#3D2A34] leading-relaxed">
                  Faire grandir à tout prix, imposer un modèle préétabli ou transformer une
                  entreprise en une autre. La progression part de sa réalité.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Territory Switcher: Your Business vs Yourself */}
        <div className="mt-20 pt-14 border-t border-[#E4DAE0]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs tracking-[0.14em] uppercase text-[#6D5964] mb-2">
                Les deux territoires de marque
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#720D35]">
                {activeTerritory === 'business' ? (
                  <>
                    Your Business. <span className="italic text-[#00745F]">Conseil stratégique.</span>
                  </>
                ) : (
                  <>
                    Yourself. <span className="italic text-[#00745F]">La personne, aussi.</span>
                  </>
                )}
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Choisir un territoire BLOOM"
              className="inline-flex border border-[#E4DAE0] bg-[#F9F6F9] p-1 self-start md:self-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTerritory === 'business'}
                onClick={() => setActiveTerritory('business')}
                className={`px-5 py-2.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  activeTerritory === 'business'
                    ? 'bg-[#720D35] text-[#F2E66D]'
                    : 'text-[#5A4450] hover:text-[#720D35]'
                }`}
              >
                01 · Your Business
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTerritory === 'yourself'}
                onClick={() => setActiveTerritory('yourself')}
                className={`px-5 py-2.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  activeTerritory === 'yourself'
                    ? 'bg-[#720D35] text-[#F2E66D]'
                    : 'text-[#5A4450] hover:text-[#720D35]'
                }`}
              >
                02 · Yourself
              </button>
            </div>
          </div>

          {activeTerritory === 'business' ? (
            <div>
              <p className="text-[15px] text-[#3D2A34] max-w-[68ch] leading-relaxed mb-10">
                Prendre de la hauteur, identifier les enjeux et structurer les différents volets de
                l’entreprise pour construire une vision globale et cohérente. Six champs peuvent
                notamment être mobilisés :
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                {BUSINESS_FIELDS.map((field) => (
                  <div key={field.id} className="pt-5 border-t border-[#E4DAE0]">
                    <span className="text-xs font-medium tracking-[0.12em] text-[#6D5964] tabular-nums">
                      {field.number}
                    </span>
                    <h4 className="mt-1.5 text-base font-semibold text-[#720D35]">
                      {field.title}
                    </h4>
                    <p className="mt-1.5 text-sm text-[#3D2A34] leading-relaxed">
                      {field.summary}
                    </p>
                  </div>
                ))}
              </div>

              {/* High-contrast Émeraude callout */}
              <div className="mt-12 bg-[#00745F] text-white px-8 py-8 md:px-10">
                <h4 className="font-serif text-2xl sm:text-3xl text-[#F2E66D]">
                  Relier les sujets, pas les traiter en silos.
                </h4>
                <p className="mt-3 text-[15px] text-white/95 leading-relaxed max-w-[68ch]">
                  Une décision commerciale peut toucher l’organisation, les équipes, les moyens
                  financiers et l’expérience client. C’est cette lecture d’ensemble qui donne sa
                  valeur à l’accompagnement.
                </p>
              </div>

              <div className="mt-10 pt-6 border-t border-[#E4DAE0] max-w-[72ch]">
                <h4 className="font-serif text-2xl text-[#720D35]">
                  Un rôle de réflexion et de coordination.
                </h4>
                <p className="mt-2.5 text-[15px] text-[#3D2A34] leading-relaxed">
                  BLOOM n’a pas vocation à se substituer aux équipes ni à réaliser toutes les
                  missions opérationnelles. Son rôle est d’apporter de la réflexion, de la méthode,
                  de la cohérence et de la coordination stratégique, en travaillant avec le
                  dirigeant et les personnes qui font vivre l’entreprise.
                </p>
              </div>
            </div>
          ) : (
            <div>
              <div className="max-w-[72ch] space-y-4 text-[15px] text-[#3D2A34] leading-relaxed">
                <p>
                  Derrière chaque entreprise, il y a une personne qui porte une vision, décide,
                  doute et nourrit des ambitions. La première prestation de{' '}
                  <strong className="font-semibold text-[#720D35]">Yourself</strong> est une offre
                  de <strong className="font-semibold text-[#24161D]">personal branding</strong> :
                  aider le dirigeant à clarifier son identité professionnelle, à reconnaître ses
                  forces et à valoriser ce qui le rend singulier à travers son image, son discours
                  et sa présence.
                </p>
                <p>
                  La valorisation du dirigeant est essentielle. Il s’agit de l’aider à voir ses
                  réussites, ses compétences et sa singularité — nourrir une confiance solide, une
                  ambition assumée et un état d’esprit qui donne envie d’aller plus loin.
                </p>
              </div>

              {/* Framboise statement block — crisp white text for WCAG AA */}
              <div className="mt-10 bg-[#D42F70] text-white px-8 py-8 md:px-10">
                <h4 className="text-base font-semibold tracking-wide text-[#F2E66D]">
                  Le personal branding d’abord, le coaching ensuite.
                </h4>
                <p className="mt-2.5 text-[15px] text-white/95 leading-relaxed max-w-[70ch]">
                  Yourself commence par le personal branding pour rendre la valeur du dirigeant plus
                  lisible, cohérente et visible. L’offre évoluera ensuite progressivement vers un
                  accompagnement en coaching, à mesure que l’offre et les compétences seront
                  développées. Le coaching n’est donc pas présenté comme une prestation déjà
                  aboutie.
                </p>
              </div>

              {/* 6 Brand Personality Traits — clean editorial hairline grid (no thick left bars) */}
              <div className="mt-12">
                <h4 className="font-serif text-2xl sm:text-3xl text-[#720D35] mb-8">
                  Une personnalité à la fois affirmée et humaine.
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-7">
                  {PERSONALITY_TRAITS.map((trait, index) => (
                    <div key={trait.title} className="pt-4 border-t border-[#E4DAE0]">
                      <div className="flex items-baseline justify-between gap-2">
                        <h5 className="text-base font-semibold text-[#720D35]">{trait.title}</h5>
                        <span className="text-xs text-[#00745F] font-medium tabular-nums">
                          0{index + 1}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-[#3D2A34] leading-relaxed">
                        {trait.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-12 font-serif text-2xl sm:text-3xl text-[#720D35]">
                Voir la valeur de ce qui existe déjà.
                <br />
                <span className="italic">Pour avoir envie d’aller encore plus loin.</span>
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
