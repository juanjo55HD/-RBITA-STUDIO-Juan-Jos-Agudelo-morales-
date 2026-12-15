import { useEffect, useState } from 'react';
import { ArrowRight, Bookmark, Check, Maximize2, RotateCcw, X } from 'lucide-react';
import {
  BACKGROUND_OPTIONS,
  COLOR_PALETTE_OPTIONS,
  DESIGN_IDEAS,
  DISCIPLINES,
  FONT_PAIRING_OPTIONS,
} from '../data/studioData';
import type {
  DesignIdea,
  DisciplineId,
  ReferenceMode,
  SavedDesign,
  StudioCustomization,
} from '../types/studio';
import { LiveDesignCanvas } from './LiveDesignCanvas';
import { StudioImage } from './StudioImage';

interface StudioBuilderSectionProps {
  customization: StudioCustomization;
  onChangeCustomization: (next: StudioCustomization) => void;
  onProceedToContact: () => void;
  savedDesigns: SavedDesign[];
  onSaveDesign: () => void;
  onLoadSavedDesign: (saved: SavedDesign) => void;
}

export function StudioBuilderSection({
  customization,
  onChangeCustomization,
  onProceedToContact,
  savedDesigns,
  onSaveDesign,
  onLoadSavedDesign,
}: StudioBuilderSectionProps) {
  const [lightboxIdea, setLightboxIdea] = useState<DesignIdea | null>(null);
  const [justSaved, setJustSaved] = useState(false);

  const ideasForDiscipline = DESIGN_IDEAS.filter(
    (idea) => idea.discipline === customization.discipline,
  );

  const activeIdea =
    ideasForDiscipline.find((i) => i.id === customization.ideaId) ?? ideasForDiscipline[0];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdea(null);
      }
    };
    if (lightboxIdea) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIdea]);

  const handleSelectDiscipline = (disciplineId: DisciplineId) => {
    const firstIdea = DESIGN_IDEAS.find((i) => i.discipline === disciplineId) ?? DESIGN_IDEAS[0];
    onChangeCustomization({
      ...customization,
      discipline: disciplineId,
      ideaId: firstIdea.id,
      brandTitle: firstIdea.defaultHeadline,
      brandSubtitle: firstIdea.defaultSubline,
    });
  };

  const handleSelectIdea = (idea: DesignIdea) => {
    onChangeCustomization({
      ...customization,
      ideaId: idea.id,
      brandTitle: idea.defaultHeadline,
      brandSubtitle: idea.defaultSubline,
    });
  };

  const handleReset = () => {
    onChangeCustomization({
      ...customization,
      backgroundId: BACKGROUND_OPTIONS[0].id,
      colorId: COLOR_PALETTE_OPTIONS[0].id,
      fontId: FONT_PAIRING_OPTIONS[0].id,
      referenceMode: 'idea',
      brandTitle: activeIdea.defaultHeadline,
      brandSubtitle: activeIdea.defaultSubline,
    });
  };

  const handleSave = () => {
    onSaveDesign();
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2000);
  };

  return (
    <>
      {/* Stage 1 & 2: Empecemos + Tu idea, tu diseño (Wireframe Pages 4 & 5) */}
      <section id="explora" className="border-b border-[#E5E3DC] bg-[#F5F4F0]">
        <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
          {/* Page 4: Empecemos */}
          <div className="mb-12">
            <p className="text-xs font-medium tracking-wide text-[#52525B] mb-2">
              Paso 1 · Categoría del proyecto
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111113] mb-3"
              style={{ textWrap: 'balance' }}
            >
              Empecemos
            </h2>
            <p className="text-base text-[#52525B] max-w-xl mb-8">
              Elige el área principal de tu proyecto para explorar cinco direcciones visuales
              curadas por nuestro estudio.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {DISCIPLINES.map((disc) => {
                const isSelected = disc.id === customization.discipline;
                return (
                  <button
                    key={disc.id}
                    type="button"
                    onClick={() => handleSelectDiscipline(disc.id)}
                    className={`text-left p-5 rounded-xl border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] ${
                      isSelected
                        ? 'bg-[#111113] text-white border-[#111113]'
                        : 'bg-white text-[#111113] border-[#E5E3DC] hover:border-[#A1A1AA]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs mb-3">
                      <span
                        className={`font-mono tabular-nums ${
                          isSelected ? 'text-[#A1A1AA]' : 'text-[#52525B]'
                        }`}
                      >
                        {disc.number}
                      </span>
                      {isSelected && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-white">
                          <Check className="w-3.5 h-3.5" />
                          Activa
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-xl font-bold mb-1">{disc.name}</h3>
                    <p
                      className={`text-xs leading-relaxed ${
                        isSelected ? 'text-[#D4D4D8]' : 'text-[#52525B]'
                      }`}
                    >
                      {disc.shortTagline}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Page 5: Tu idea, tu diseño (5 Concept Templates) */}
          <div className="pt-10 border-t border-[#E5E3DC]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#52525B] mb-1.5">
                  Paso 2 · Catálogo de ideas
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#111113]">
                  Tu idea, tu diseño
                </h3>
              </div>
              <p className="text-sm text-[#52525B]">
                Haz clic en una plantilla para cargarla en el personalizador.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {ideasForDiscipline.map((idea) => {
                const isSelected = idea.id === activeIdea.id;
                return (
                  <div
                    key={idea.id}
                    className={`flex flex-col justify-between bg-white rounded-xl border overflow-hidden transition-all duration-150 ${
                      isSelected
                        ? 'border-[#1E40AF] ring-2 ring-[#1E40AF]/20'
                        : 'border-[#E5E3DC] hover:border-[#A1A1AA]'
                    }`}
                  >
                    <div>
                      <div className="relative aspect-[4/3] w-full overflow-hidden group">
                        <StudioImage
                          src={idea.image}
                          alt={idea.title}
                          title={idea.title}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => setLightboxIdea(idea)}
                          aria-label={`Ampliar vista de ${idea.title}`}
                          className="absolute top-2.5 right-2.5 p-2 rounded-lg bg-[#111113]/80 text-white opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity cursor-pointer"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="p-4">
                        <div className="text-[11px] text-[#52525B] mb-1">
                          <span className="font-mono tabular-nums">{idea.index}</span>
                          <span aria-hidden="true"> · </span>
                          <span>{idea.format}</span>
                        </div>
                        <h4 className="font-display text-base font-bold text-[#111113] mb-1.5">
                          {idea.title}
                        </h4>
                        <p className="text-xs text-[#52525B] leading-relaxed">
                          {idea.summary}
                        </p>
                      </div>
                    </div>

                    <div className="px-4 pb-4 pt-1">
                      <button
                        type="button"
                        onClick={() => handleSelectIdea(idea)}
                        className={`w-full py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? 'bg-[#1E40AF] text-white'
                            : 'bg-[#F2F1ED] text-[#111113] hover:bg-[#E5E3DC]'
                        }`}
                      >
                        {isSelected ? 'Idea seleccionada' : 'Elegir esta idea'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Stage 3: Personalicemos (Wireframe Page 6 — clean, non-duplicated controls + live canvas) */}
      <section id="personalicemos" className="border-b border-[#E5E3DC] bg-[#FAFAF8]">
        <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#52525B] mb-2">
                Paso 3 · Estudio interactivo
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111113]"
                style={{ textWrap: 'balance' }}
              >
                Personalicemos tu diseño
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#52525B] hover:text-[#111113] border border-[#E5E3DC] rounded-lg bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restablecer</span>
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#111113] border border-[#E5E3DC] hover:border-[#A1A1AA] rounded-lg bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {justSaved ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#166534]" />
                    <span>Guardado</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="w-3.5 h-3.5" />
                    <span>Guardar versión</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Controls */}
            <div className="lg:col-span-5 bg-white border border-[#E5E3DC] rounded-2xl p-6 space-y-6">
              {/* Brand Title & Subtitle */}
              <div className="space-y-3">
                <label className="block">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#52525B] mb-1.5">
                    Título de tu marca o proyecto
                  </span>
                  <input
                    type="text"
                    value={customization.brandTitle}
                    onChange={(e) =>
                      onChangeCustomization({ ...customization, brandTitle: e.target.value })
                    }
                    placeholder={activeIdea.defaultHeadline}
                    maxLength={60}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF8] border border-[#DEDAD0] rounded-lg text-[#111113] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                  />
                </label>

                <label className="block">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#52525B] mb-1.5">
                    Subtítulo o mensaje clave
                  </span>
                  <input
                    type="text"
                    value={customization.brandSubtitle}
                    onChange={(e) =>
                      onChangeCustomization({ ...customization, brandSubtitle: e.target.value })
                    }
                    placeholder={activeIdea.defaultSubline}
                    maxLength={90}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF8] border border-[#DEDAD0] rounded-lg text-[#111113] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
                  />
                </label>
              </div>

              {/* Fondo */}
              <div className="pt-4 border-t border-[#E5E3DC]">
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#52525B] mb-3">
                  Fondo
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {BACKGROUND_OPTIONS.map((bg) => {
                    const active = bg.id === customization.backgroundId;
                    return (
                      <button
                        key={bg.id}
                        type="button"
                        onClick={() =>
                          onChangeCustomization({ ...customization, backgroundId: bg.id })
                        }
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? 'border-[#1E40AF] bg-[#EFF6FF] text-[#111113]'
                            : 'border-[#E5E3DC] bg-white text-[#52525B] hover:text-[#111113]'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                          style={{ backgroundColor: bg.bgHex }}
                        />
                        <span className="truncate">{bg.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Color */}
              <div className="pt-4 border-t border-[#E5E3DC]">
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#52525B] mb-3">
                  Color de acento
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {COLOR_PALETTE_OPTIONS.map((color) => {
                    const active = color.id === customization.colorId;
                    return (
                      <button
                        key={color.id}
                        type="button"
                        onClick={() =>
                          onChangeCustomization({ ...customization, colorId: color.id })
                        }
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? 'border-[#1E40AF] bg-[#EFF6FF] text-[#111113]'
                            : 'border-[#E5E3DC] bg-white text-[#52525B] hover:text-[#111113]'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full shrink-0"
                          style={{ backgroundColor: color.accentHex }}
                        />
                        <span className="truncate">{color.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tipografías */}
              <div className="pt-4 border-t border-[#E5E3DC]">
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#52525B] mb-3">
                  Tipografías
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {FONT_PAIRING_OPTIONS.map((font) => {
                    const active = font.id === customization.fontId;
                    return (
                      <button
                        key={font.id}
                        type="button"
                        onClick={() =>
                          onChangeCustomization({ ...customization, fontId: font.id })
                        }
                        className={`text-left px-3 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                          active
                            ? 'border-[#1E40AF] bg-[#EFF6FF] text-[#111113]'
                            : 'border-[#E5E3DC] bg-white text-[#52525B] hover:text-[#111113]'
                        }`}
                      >
                        <span
                          className="block text-sm font-semibold text-[#111113]"
                          style={{ fontFamily: font.displayFamily }}
                        >
                          {font.label}
                        </span>
                        <span className="block text-[11px] text-[#52525B] mt-0.5 truncate">
                          {font.displayLabel} + {font.bodyLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Referencia visual (Page 6 bottom tags: Fotografía / Diseño Gráfico / Idea) */}
              <div className="pt-4 border-t border-[#E5E3DC]">
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#52525B] mb-3">
                  Referencia visual aplicada
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'idea', label: 'Idea base' },
                      { id: 'fotografia', label: 'Fotografía' },
                      { id: 'diseno-grafico', label: 'Diseño Gráfico' },
                    ] as { id: ReferenceMode; label: string }[]
                  ).map((refMode) => {
                    const active = customization.referenceMode === refMode.id;
                    return (
                      <button
                        key={refMode.id}
                        type="button"
                        onClick={() =>
                          onChangeCustomization({
                            ...customization,
                            referenceMode: refMode.id,
                          })
                        }
                        className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-[#111113] text-white border-[#111113]'
                            : 'bg-[#FAFAF8] text-[#52525B] border-[#E5E3DC] hover:text-[#111113]'
                        }`}
                      >
                        {refMode.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Live Preview ("Tu diseño") */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#111113]">
                    Tu diseño en tiempo real
                  </h3>
                  <p className="text-xs text-[#52525B]">
                    Previsualización de {activeIdea.title} · {activeIdea.format}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onProceedToContact}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Hagámoslo realidad</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <LiveDesignCanvas customization={customization} />

              {/* Saved Variations Strip */}
              {savedDesigns.length > 0 && (
                <div className="bg-white border border-[#E5E3DC] rounded-xl p-4">
                  <p className="text-xs font-semibold text-[#52525B] mb-2.5">
                    Versiones guardadas ({savedDesigns.length})
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {savedDesigns.map((saved) => (
                      <button
                        key={saved.uid}
                        type="button"
                        onClick={() => onLoadSavedDesign(saved)}
                        className="px-3 py-1.5 text-xs font-medium bg-[#F2F1ED] hover:bg-[#E5E3DC] text-[#111113] rounded-lg transition-colors cursor-pointer"
                      >
                        {saved.brandTitle || 'Diseño guardado'}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Idea Inspection */}
      {lightboxIdea && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Vista ampliada de ${lightboxIdea.title}`}
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxIdea(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden border border-[#E5E3DC]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E3DC]">
              <div>
                <p className="text-xs text-[#52525B]">{lightboxIdea.format}</p>
                <h4 className="font-display text-xl font-bold text-[#111113]">
                  {lightboxIdea.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdea(null)}
                aria-label="Cerrar vista ampliada"
                className="p-2 rounded-lg hover:bg-[#F2F1ED] text-[#111113] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-[16/10] w-full">
              <StudioImage
                src={lightboxIdea.image}
                alt={lightboxIdea.title}
                title={lightboxIdea.title}
              />
            </div>
            <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#FAFAF8]">
              <p className="text-sm text-[#52525B]">{lightboxIdea.summary}</p>
              <button
                type="button"
                onClick={() => {
                  handleSelectIdea(lightboxIdea);
                  setLightboxIdea(null);
                }}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                Personalizar esta idea
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
