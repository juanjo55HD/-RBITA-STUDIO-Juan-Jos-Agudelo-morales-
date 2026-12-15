import { useEffect, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { StudioBuilderSection } from './components/StudioBuilderSection';
import {
  BACKGROUND_OPTIONS,
  COLOR_PALETTE_OPTIONS,
  DESIGN_IDEAS,
  FONT_PAIRING_OPTIONS,
} from './data/studioData';
import type {
  ContactSubmission,
  DisciplineId,
  SavedDesign,
  StudioCustomization,
} from './types/studio';

const SAVED_DESIGNS_KEY = 'orbita_studio_saved_designs_v1';
const SUBMISSIONS_KEY = 'orbita_studio_submissions_v1';

const DEFAULT_IDEA =
  DESIGN_IDEAS.find((i) => i.discipline === 'diseno-grafico') ?? DESIGN_IDEAS[0];

const INITIAL_CUSTOMIZATION: StudioCustomization = {
  discipline: 'diseno-grafico',
  ideaId: DEFAULT_IDEA.id,
  backgroundId: BACKGROUND_OPTIONS[0].id,
  colorId: COLOR_PALETTE_OPTIONS[0].id,
  fontId: FONT_PAIRING_OPTIONS[0].id,
  referenceMode: 'idea',
  brandTitle: DEFAULT_IDEA.defaultHeadline,
  brandSubtitle: DEFAULT_IDEA.defaultSubline,
};

export default function App() {
  const [activeServiceDiscipline, setActiveServiceDiscipline] =
    useState<DisciplineId>('fotografia');
  const [customization, setCustomization] = useState<StudioCustomization>(
    INITIAL_CUSTOMIZATION,
  );

  const [savedDesigns, setSavedDesigns] = useState<SavedDesign[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_DESIGNS_KEY);
      return raw ? (JSON.parse(raw) as SavedDesign[]) : [];
    } catch {
      return [];
    }
  });

  const [submissions, setSubmissions] = useState<ContactSubmission[]>(() => {
    try {
      const raw = localStorage.getItem(SUBMISSIONS_KEY);
      return raw ? (JSON.parse(raw) as ContactSubmission[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_DESIGNS_KEY, JSON.stringify(savedDesigns));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedDesigns]);

  useEffect(() => {
    try {
      localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(submissions));
    } catch {
      // Ignore storage quota errors
    }
  }, [submissions]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectServiceFromHero = (disciplineId: DisciplineId) => {
    setActiveServiceDiscipline(disciplineId);
    scrollToSection('servicios');
  };

  const handleStartIdeaWithDiscipline = (disciplineId: DisciplineId) => {
    const firstIdea =
      DESIGN_IDEAS.find((i) => i.discipline === disciplineId) ?? DESIGN_IDEAS[0];
    setCustomization((prev) => ({
      ...prev,
      discipline: disciplineId,
      ideaId: firstIdea.id,
      brandTitle: firstIdea.defaultHeadline,
      brandSubtitle: firstIdea.defaultSubline,
    }));
    scrollToSection('explora');
  };

  const handleJumpFromProcess = (stage: 'explore' | 'customize' | 'contact') => {
    if (stage === 'explore') {
      scrollToSection('explora');
    } else if (stage === 'customize') {
      scrollToSection('personalicemos');
    } else {
      scrollToSection('contactanos');
    }
  };

  const handleSaveDesign = () => {
    const newSaved: SavedDesign = {
      ...customization,
      uid: `design-${Date.now()}`,
      savedAt: new Date().toISOString(),
    };
    setSavedDesigns((prev) => [newSaved, ...prev].slice(0, 8));
  };

  const handleLoadSavedDesign = (saved: SavedDesign) => {
    setCustomization({
      discipline: saved.discipline,
      ideaId: saved.ideaId,
      backgroundId: saved.backgroundId,
      colorId: saved.colorId,
      fontId: saved.fontId,
      referenceMode: saved.referenceMode,
      brandTitle: saved.brandTitle,
      brandSubtitle: saved.brandSubtitle,
    });
  };

  const handleSubmitInquiry = (submission: ContactSubmission) => {
    setSubmissions((prev) => [submission, ...prev].slice(0, 10));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF8] text-[#111113]">
      <Navbar onNavigate={scrollToSection} />

      <main className="flex-1">
        <HeroSection
          onStartProject={() => scrollToSection('explora')}
          onSelectService={handleSelectServiceFromHero}
          onChooseService={handleStartIdeaWithDiscipline}
        />

        <ServicesSection
          activeDiscipline={activeServiceDiscipline}
          onSelectDiscipline={setActiveServiceDiscipline}
          onStartIdeaWithDiscipline={handleStartIdeaWithDiscipline}
        />

        <HowItWorksSection onJumpToStage={handleJumpFromProcess} />

        <StudioBuilderSection
          customization={customization}
          onChangeCustomization={setCustomization}
          onProceedToContact={() => scrollToSection('contactanos')}
          savedDesigns={savedDesigns}
          onSaveDesign={handleSaveDesign}
          onLoadSavedDesign={handleLoadSavedDesign}
        />

        <ContactSection
          customization={customization}
          onEditDesign={() => scrollToSection('personalicemos')}
          submissions={submissions}
          onSubmitInquiry={handleSubmitInquiry}
        />
      </main>

      <Footer onNavigate={scrollToSection} />
    </div>
  );
}
