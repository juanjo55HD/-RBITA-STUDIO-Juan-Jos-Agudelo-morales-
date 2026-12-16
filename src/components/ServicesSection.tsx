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
    <section id="servicios" className="scroll-mt-16 border-b border-[#E5E3DC] bg-[#F5F4F0]">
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

          {/* Segmented Tab Control in Deep Space Blue */}
          <div
            role="tablist"
            aria-label="Seleccionar servicio"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-[#0B1120] border border-[#1E2E52] rounded-xl self-start md:self-auto"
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
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#172554] text-[#7DD3FC] border border-[#38BDF8]/50'
                      : 'text-[#94A3B8] hover:text-[#E2E8F0] border border-transparent'
                  }`}
                >
                  {discipline.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Service Detail Panel in Deep Space Blue */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch bg-[#0B1120] border border-[#1E2E52] rounded-2xl p-6 sm:p-8 lg:p-10 text-[#E2E8F0]">
          <div className="lg:col-span-6 min-w-0">
            <div className="w-full aspect-[4/3] lg:aspect-auto lg:h-full min-h-[260px] lg:min-h-[400px] rounded-xl overflow-hidden border border-[#1E2E52]">
              <StudioImage
                src={current.image}
                alt={current.imageAlt}
                title={current.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 min-w-0 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 text-xs text-[#94A3B8] mb-3">
                <span className="font-mono tabular-nums text-[#7DD3FC]">{current.number}</span>
                <span aria-hidden="true">·</span>
                <span>Entrega estimada: {current.turnaround}</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#7DD3FC] mb-3">
                {current.name}
              </h3>

              <p className="text-base text-[#CBD5E1] leading-relaxed mb-6">
                {current.description}
              </p>

              {/* Deliverables List */}
              <div className="mb-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#93C5FD] mb-3">
                  Qué incluye este servicio
                </h4>
                <ul className="space-y-2.5">
                  {current.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#E2E8F0]">
                      <Check className="w-4 h-4 text-[#7DD3FC] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Claim-adjacent Proof */}
              <div className="pt-4 pb-6 border-t border-[#1E2E52]">
                <p className="font-display text-lg font-semibold text-[#7DD3FC] tabular-nums">
                  {current.proofMetric}
                </p>
                <p className="text-xs text-[#94A3B8] mt-0.5">{current.proofContext}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onStartIdeaWithDiscipline(current.id)}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B1120] bg-[#7DD3FC] hover:bg-[#BAE6FD] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#7DD3FC] focus-visible:ring-offset-[#0B1120]"
              >
                <span>¿Tienes una idea?</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-xs text-[#94A3B8]">
                Explora 5 conceptos base de {current.name.toLowerCase()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
