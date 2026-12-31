import { useRef, useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Programs } from './components/Programs';
import { Tutor } from './components/Tutor';
import type { DeliveryModeId, ProgramId } from './data/studywalk';

export default function App() {
  const [selectedProgram, setSelectedProgram] =
    useState<ProgramId>('class-9-12');
  const [selectedMode, setSelectedMode] =
    useState<DeliveryModeId>('face-to-face');
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const scrollToContact = () => {
    const section = document.getElementById('contact');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 450);
  };

  const handleSelectProgram = (programId: ProgramId) => {
    setSelectedProgram(programId);
    scrollToContact();
  };

  const handleSelectMode = (modeId: DeliveryModeId) => {
    setSelectedMode(modeId);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-white text-brand-navy">
      <Header onBookDemoClick={scrollToContact} />
      <main>
        <Hero onBookDemoClick={scrollToContact} />
        <Programs
          onSelectProgram={handleSelectProgram}
          onSelectMode={handleSelectMode}
        />
        <About />
        <Tutor />
        <Contact
          selectedProgram={selectedProgram}
          selectedMode={selectedMode}
          onProgramChange={setSelectedProgram}
          onModeChange={setSelectedMode}
          nameInputRef={nameInputRef}
        />
      </main>
      <Footer />
    </div>
  );
}
