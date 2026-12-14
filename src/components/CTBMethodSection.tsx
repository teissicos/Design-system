import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, RotateCcw } from 'lucide-react';
import { BUSINESS_FIELDS, CTB_STEPS, type CTBStep } from '../data/brandData';

const STORAGE_STEP_KEY = 'bloom_ctb_active_step';

const CLARIFY_STARTING_POINTS = [
  {
    id: 'vision',
    label: 'Cap & positionnement',
    symptom: 'L’activité avance vite mais les priorités stratégiques restent floues.',
    focus:
      'Mettre à plat ce qui crée déjà de la valeur, clarifier la proposition singulière et définir un cap à 12–24 mois.',
  },
  {
    id: 'structure',
    label: 'Organisation & dispersion',
    symptom: 'Trop de chantiers parallèles qui pèsent sur le dirigeant et les équipes.',
    focus:
      'Identifier les vrais goulets d’étranglement, hiérarchiser trois chantiers structurants et alléger le quotidien.',
  },
  {
    id: 'posture',
    label: 'Posture & personal branding',
    symptom: 'Le dirigeant peine à rendre visible sa valeur et à assumer pleinement sa place.',
    focus:
      'Reconnaître les réussites déjà construites, clarifier le discours et poser les bases d’une présence alignée.',
  },
];

const BOOST_TRACKS = [
  {
    id: 'entreprise',
    territory: 'Your Business',
    title: 'Cadence stratégique & coordination',
    items: [
      'Arbitrage trimestriel des priorités clés',
      'Synchronisation avec les équipes internes sans se substituer à elles',
      'Suivi d’indicateurs lisibles pour ajuster avec agilité',
    ],
  },
  {
    id: 'dirigeant',
    territory: 'Yourself',
    title: 'Élan dirigeant & personal branding',
    items: [
      'Mise en valeur des forces et du chemin déjà parcouru',
      'Prise de parole cohérente et présence professionnelle assumée',
      'Consolidation d’une confiance durable pour oser davantage',
    ],
  },
];

export function CTBMethodSection() {
  const [activeIndex, setActiveIndex] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_STEP_KEY);
      if (saved === '0' || saved === '1' || saved === '2') return Number(saved);
    } catch {
      // ignore storage errors
    }
    return 0;
  });

  const [checkedQuestions, setCheckedQuestions] = useState<Record<string, boolean>>({});
  const [selectedStartId, setSelectedStartId] = useState<string>('vision');
  const [selectedWeaveFieldId, setSelectedWeaveFieldId] = useState<string>('commerce');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_STEP_KEY, String(activeIndex));
    } catch {
      // ignore storage errors
    }
  }, [activeIndex]);

  const currentStep: CTBStep = CTB_STEPS[activeIndex];
  const activeStart =
    CLARIFY_STARTING_POINTS.find((p) => p.id === selectedStartId) ?? CLARIFY_STARTING_POINTS[0];
  const activeWeaveField =
    BUSINESS_FIELDS.find((f) => f.id === selectedWeaveFieldId) ?? BUSINESS_FIELDS[5];

  const toggleQuestion = (key: string) => {
    setCheckedQuestions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const totalChecked = Object.values(checkedQuestions).filter(Boolean).length;
  const totalQuestions = CTB_STEPS.reduce((acc, s) => acc + s.questions.length, 0);

  return (
    <section
      id="methode-ctb"
      className="py-20 md:py-28 border-t border-[#E4DAE0] bg-[#F9F6F9] scroll-mt-16"
    >
      <div className="max-w-[1180px] mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs tracking-[0.14em] uppercase text-[#6D5964] mb-3">
              03 / La méthode · Parcours interactif
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.06] text-[#720D35]">
              Clarifier. Tisser.{' '}
              <span className="italic text-[#00745F]">Booster.</span>
            </h2>
            <p className="mt-4 text-base text-[#3D2A34] max-w-[58ch]">
              Trois étapes complémentaires pour passer de la réflexion à une progression qui fait
              sens. Parcourez chaque temps de la méthode et testez les liens entre les dimensions de
              l’entreprise.
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs text-[#6D5964] tabular-nums">
            <span>
              Étape <strong className="text-[#720D35]">{activeIndex + 1}</strong> / 3
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Questions explorées : <strong className="text-[#720D35]">{totalChecked}</strong> /{' '}
              {totalQuestions}
            </span>
            {totalChecked > 0 && (
              <button
                type="button"
                onClick={() => setCheckedQuestions({})}
                className="inline-flex items-center gap-1 text-[#720D35] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Réinitialiser
              </button>
            )}
          </div>
        </div>

        {/* Interactive 3-step horizontal selector */}
        <div
          role="tablist"
          aria-label="Étapes de la méthode CTB"
          className="mt-10 grid grid-cols-1 md:grid-cols-3 border border-[#E4DAE0] bg-white"
        >
          {CTB_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex;
            const stepCheckedCount = step.questions.filter(
              (_, qIdx) => checkedQuestions[`${step.id}-${qIdx}`]
            ).length;

            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`text-left p-6 transition-colors duration-150 cursor-pointer border-b md:border-b-0 md:border-r border-[#E4DAE0] last:border-b-0 last:md:border-r-0 flex items-start gap-5 ${
                  isActive
                    ? 'bg-[#720D35] text-[#F9F6F9]'
                    : 'bg-white text-[#24161D] hover:bg-[#F5EEF3]'
                }`}
              >
                <span
                  className={`font-serif text-5xl leading-none shrink-0 ${
                    isActive ? 'text-[#F2E66D]' : 'text-[#00745F]'
                  }`}
                >
                  {step.letter}
                </span>
                <div className="min-w-0">
                  <p
                    className={`text-xs tracking-[0.12em] uppercase ${
                      isActive ? 'text-[#EBC7DE]' : 'text-[#6D5964]'
                    }`}
                  >
                    {step.kicker}
                  </p>
                  <p
                    className={`mt-1 font-serif text-xl leading-snug ${
                      isActive ? 'text-white' : 'text-[#720D35]'
                    }`}
                  >
                    {step.headline}
                  </p>
                  <p
                    className={`mt-2 text-xs tabular-nums ${
                      isActive ? 'text-[#F2E66D]' : 'text-[#6D5964]'
                    }`}
                  >
                    {stepCheckedCount}/{step.questions.length} repères cochés
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Step Interactive Workspace */}
        <div className="mt-8 bg-white border border-[#E4DAE0] p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left column: Step editorial narrative & interactive reflection checklist */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-start gap-6">
                <span
                  className="font-serif text-7xl leading-none shrink-0"
                  style={{ color: currentStep.accentColor }}
                >
                  {currentStep.letter}
                </span>
                <div>
                  <p className="text-xs tracking-[0.14em] uppercase text-[#6D5964]">
                    {currentStep.kicker}
                  </p>
                  <h3 className="mt-1 font-serif text-3xl sm:text-4xl text-[#720D35]">
                    {currentStep.headline}
                  </h3>
                </div>
              </div>

              <p className="text-[15px] text-[#3D2A34] leading-relaxed">
                {currentStep.description}
              </p>

              <div className="pt-4 border-t border-[#E4DAE0]">
                <p className="text-xs tracking-[0.12em] uppercase text-[#6D5964] mb-1">Le cap</p>
                <p className="font-serif text-xl italic text-[#720D35]">{currentStep.cap}</p>
              </div>

              {/* Interactive reflection checklist */}
              <div className="pt-5 border-t border-[#E4DAE0]">
                <p className="text-xs tracking-[0.12em] uppercase text-[#6D5964] mb-4">
                  Questions clés à explorer (cliquez pour valider)
                </p>
                <ul className="space-y-3">
                  {currentStep.questions.map((question, qIdx) => {
                    const key = `${currentStep.id}-${qIdx}`;
                    const checked = Boolean(checkedQuestions[key]);
                    return (
                      <li key={key}>
                        <button
                          type="button"
                          onClick={() => toggleQuestion(key)}
                          aria-pressed={checked}
                          className={`w-full text-left p-3.5 border transition-colors duration-150 flex items-start gap-3 cursor-pointer ${
                            checked
                              ? 'border-[#00745F] bg-[#00745F]/5 text-[#24161D]'
                              : 'border-[#E4DAE0] hover:border-[#720D35]/40 text-[#3D2A34]'
                          }`}
                        >
                          <span
                            className={`mt-0.5 w-5 h-5 shrink-0 border flex items-center justify-center transition-colors ${
                              checked
                                ? 'bg-[#00745F] border-[#00745F] text-white'
                                : 'border-[#B8A5B0] bg-white'
                            }`}
                          >
                            {checked && <Check className="w-3.5 h-3.5" />}
                          </span>
                          <span className="text-sm leading-relaxed">{question}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* Right column: Contextual interactive module per step */}
            <div className="lg:col-span-6 lg:border-l lg:border-[#E4DAE0] lg:pl-10">
              {currentStep.id === 'clarifier' && (
                <div className="space-y-6">
                  <div>
                    <p className="text-xs tracking-[0.14em] uppercase text-[#6D5964] mb-2">
                      Atelier Clarifier · Choisir un point d’entrée
                    </p>
                    <h4 className="font-serif text-2xl text-[#720D35]">
                      D’où partons-nous aujourd’hui ?
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {CLARIFY_STARTING_POINTS.map((point) => {
                      const selected = point.id === selectedStartId;
                      return (
                        <button
                          key={point.id}
                          type="button"
                          onClick={() => setSelectedStartId(point.id)}
                          className={`px-3 py-2.5 text-xs font-medium border text-left transition-colors cursor-pointer ${
                            selected
                              ? 'bg-[#00745F] text-white border-[#00745F]'
                              : 'bg-[#F9F6F9] text-[#3D2A34] border-[#E4DAE0] hover:border-[#00745F]'
                          }`}
                        >
                          {point.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="bg-[#F9F6F9] border border-[#E4DAE0] p-6 space-y-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.12em] text-[#6D5964]">
                        Situation observée
                      </p>
                      <p className="mt-1 text-sm text-[#24161D] leading-relaxed">
                        {activeStart.symptom}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-[#E4DAE0]">
                      <p className="text-xs uppercase tracking-[0.12em] text-[#00745F] font-semibold">
                        Angle de clarification BLOOM
                      </p>
                      <p className="mt-1 text-sm text-[#24161D] leading-relaxed">
                        {activeStart.focus}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-[0.12em] text-[#6D5964] mb-3">
                      Livrables de l’étape Clarifier
                    </p>
                    <ul className="space-y-2">
                      {currentStep.deliverables.map((item) => (
                        <li
                          key={item}
                          className="text-sm text-[#3D2A34] pb-2 border-b border-[#E4DAE0]/70 last:border-b-0"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {currentStep.id === 'tisser' && (
                <div className="space-y-6">
                  <div>
                    <p className="text-xs tracking-[0.14em] uppercase text-[#6D5964] mb-2">
                      Atelier Tisser · Toile stratégique interactive
                    </p>
                    <h4 className="font-serif text-2xl text-[#720D35]">
                      Sélectionnez un champ pour voir ses liens transversaux
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {BUSINESS_FIELDS.map((field) => {
                      const isSelected = field.id === activeWeaveField.id;
                      const isConnected = activeWeaveField.connectedIds.includes(field.id);

                      return (
                        <button
                          key={field.id}
                          type="button"
                          onClick={() => setSelectedWeaveFieldId(field.id)}
                          className={`p-4 text-left border transition-colors duration-150 cursor-pointer ${
                            isSelected
                              ? 'bg-[#720D35] text-white border-[#720D35]'
                              : isConnected
                                ? 'bg-[#F2E66D]/45 text-[#24161D] border-[#720D35]/50'
                                : 'bg-[#F9F6F9] text-[#5A4450] border-[#E4DAE0] hover:border-[#720D35]/40'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 text-xs tabular-nums">
                            <span className={isSelected ? 'text-[#F2E66D]' : 'text-[#6D5964]'}>
                              {field.number}
                            </span>
                            <span
                              className={
                                isSelected
                                  ? 'text-[#EBC7DE] font-medium'
                                  : isConnected
                                    ? 'text-[#720D35] font-medium'
                                    : 'text-[#8B7682]'
                              }
                            >
                              {isSelected
                                ? 'Sujet moteur'
                                : isConnected
                                  ? 'Impact direct'
                                  : 'Cliquer pour explorer'}
                            </span>
                          </div>
                          <p
                            className={`mt-1.5 text-sm font-semibold ${
                              isSelected ? 'text-white' : 'text-[#720D35]'
                            }`}
                          >
                            {field.title}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  <div className="bg-[#00745F] text-white p-6 space-y-2">
                    <p className="text-xs uppercase tracking-[0.12em] text-[#F2E66D] font-semibold">
                      Lecture d’ensemble · {activeWeaveField.title}
                    </p>
                    <p className="text-sm text-white/95 leading-relaxed">
                      {activeWeaveField.weaveExplanation}
                    </p>
                    <p className="pt-2 text-xs text-[#F2E66D]">
                      Levier clé : {activeWeaveField.keyLever}
                    </p>
                  </div>
                </div>
              )}

              {currentStep.id === 'booster' && (
                <div className="space-y-6">
                  <div>
                    <p className="text-xs tracking-[0.14em] uppercase text-[#6D5964] mb-2">
                      Atelier Booster · Double mise en mouvement
                    </p>
                    <h4 className="font-serif text-2xl text-[#720D35]">
                      Transformer la stratégie en élan concret
                    </h4>
                  </div>

                  <div className="space-y-4">
                    {BOOST_TRACKS.map((track) => (
                      <div key={track.id} className="border border-[#E4DAE0] bg-[#F9F6F9] p-5">
                        <p className="text-xs uppercase tracking-[0.12em] text-[#D42F70] font-semibold">
                          {track.territory}
                        </p>
                        <h5 className="mt-1 font-serif text-xl text-[#720D35]">{track.title}</h5>
                        <ul className="mt-3 space-y-2">
                          {track.items.map((item) => (
                            <li
                              key={item}
                              className="text-sm text-[#3D2A34] pb-2 border-b border-[#E4DAE0]/60 last:border-b-0 last:pb-0"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <p className="font-serif text-xl italic text-[#720D35]">
                    Plus confiant. Plus légitime. Plus audacieux. Et plus fier du chemin déjà
                    parcouru.
                  </p>
                </div>
              )}

              {/* Step navigation footer */}
              <div className="mt-8 pt-6 border-t border-[#E4DAE0] flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                  disabled={activeIndex === 0}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium border border-[#E4DAE0] text-[#720D35] hover:bg-[#F9F6F9] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Étape précédente
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => Math.min(CTB_STEPS.length - 1, prev + 1))}
                  disabled={activeIndex === CTB_STEPS.length - 1}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-[#720D35] text-[#F2E66D] hover:bg-[#5B092A] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  Étape suivante
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Citron givré closing summary bar faithful to PDF page 7 */}
        <div className="mt-8 bg-[#F2E66D] px-8 py-8 md:px-10 grid grid-cols-1 md:grid-cols-3 gap-4">
          {CTB_STEPS.map((step, idx) => (
            <button
              key={step.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`text-left transition-opacity duration-150 cursor-pointer ${
                idx === activeIndex ? 'opacity-100' : 'opacity-70 hover:opacity-100'
              }`}
            >
              <p
                className={`text-base text-[#720D35] ${
                  idx === activeIndex ? 'font-bold underline underline-offset-4' : 'font-normal'
                }`}
              >
                {step.summaryLine}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
