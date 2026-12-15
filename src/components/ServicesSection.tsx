import { ArrowRight, Check } from 'lucide-react';
import { DISCIPLINES } from '../data/studioData';
import type { DisciplineId } from '../types/studio';
import { StudioImage } from './StudioImage';

interface ServicesSectionProps {
  activeDiscipline: DisciplineId;
  onSelectDiscipline: (id: DisciplineId) => void;
  onStartIdeaWithDiscipline: (id: DisciplineId) => void;
}

export function ServicesSection({
  activeDiscipline,
  onSelectDiscipline,
  onStartIdeaWithDiscipline,
}: ServicesSectionProps) {
  const current =
    DISCIPLINES.find((d) => d.id === activeDiscipline) ?? DISCIPLINES[0];

  return (
    <section id="servicios" className="border-b border-[#E5E3DC] bg-[#F5F4F0]">
      <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#52525B] mb-2">
              Servicios del estudio
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111113]"
              style={{ textWrap: 'balance' }}
            >
              Cuatro disciplinas, una sola dirección creativa
            </h2>
          </div>

          {/* Segmented Tab Control */}
          <div
            role="tablist"
            aria-label="Seleccionar servicio"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E7E5DE] rounded-lg self-start md:self-auto"
          >
            {DISCIPLINES.map((discipline) => {
              const isSelected = discipline.id === current.id;
              return (
                <button
                  key={discipline.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectDiscipline(discipline.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-white text-[#111113] shadow-sm'
                      : 'text-[#52525B] hover:text-[#111113]'
                  }`}
                >
                  {discipline.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Service Detail Panel (Wireframe Page 2) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch bg-white border border-[#E5E3DC] rounded-2xl p-6 sm:p-8 lg:p-10">
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] lg:h-full min-h-[280px] rounded-xl overflow-hidden border border-[#E5E3DC]">
              <StudioImage
                src={current.image}
                alt={current.imageAlt}
                title={current.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 text-xs text-[#52525B] mb-3">
                <span className="font-mono tabular-nums">{current.number}</span>
                <span aria-hidden="true">·</span>
                <span>Entrega estimada: {current.turnaround}</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#111113] mb-3">
                {current.name}
              </h3>

              <p className="text-base text-[#52525B] leading-relaxed mb-6">
                {current.description}
              </p>

              {/* Deliverables List */}
              <div className="mb-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#52525B] mb-3">
                  Qué incluye este servicio
                </h4>
                <ul className="space-y-2.5">
                  {current.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#111113]">
                      <Check className="w-4 h-4 text-[#1E40AF] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Claim-adjacent Proof */}
              <div className="pt-4 pb-6 border-t border-[#E5E3DC]">
                <p className="font-display text-lg font-semibold text-[#111113] tabular-nums">
                  {current.proofMetric}
                </p>
                <p className="text-xs text-[#52525B] mt-0.5">{current.proofContext}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onStartIdeaWithDiscipline(current.id)}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1E40AF]"
              >
                <span>¿Tienes una idea?</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-xs text-[#52525B]">
                Explora 5 conceptos base de {current.name.toLowerCase()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
