import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroIdentity } from './components/HeroIdentity';
import { TerritoriesSection } from './components/TerritoriesSection';
import { CTBMethodSection } from './components/CTBMethodSection';
import { LogoPaletteSection } from './components/LogoPaletteSection';
import { ChromaticLabSection, type LabState } from './components/ChromaticLabSection';
import { UniverseRulesSection } from './components/UniverseRulesSection';

export default function App() {
  const [labState, setLabState] = useState<LabState>({
    inkId: 'citron-givre',
    oliveId: 'rose-givre',
    bgId: 'cerise-noire',
    withBaseline: true,
  });

  const handleSendToLab = (config: LabState) => {
    setLabState(config);
    const el = document.getElementById('laboratoire');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F6F9] text-[#24161D]">
      <Navbar />
      <main>
        <HeroIdentity />
        <TerritoriesSection />
        <CTBMethodSection />
        <LogoPaletteSection onSendToLab={handleSendToLab} />
        <ChromaticLabSection labState={labState} onChangeLabState={setLabState} />
        <UniverseRulesSection />
      </main>
    </div>
  );
}
