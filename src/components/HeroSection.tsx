import { ArrowRight } from 'lucide-react';
import { DISCIPLINES, HERO_STUDIO_IMAGE } from '../data/studioData';
import type { DisciplineId } from '../types/studio';
import { StudioImage } from './StudioImage';

interface HeroSectionProps {
  onStartProject: () => void;
  onSelectService: (disciplineId: DisciplineId) => void;
}

export function HeroSection({ onStartProject, onSelectService }: HeroSectionProps) {
  // Showcase cards matching Page 1 of the wireframe (Video, Marketing, Diseño Gráfico) + Fotografía access
  const featuredDisciplines = DISCIPLINES.filter((d) =>
    ['video', 'marketing', 'diseno-grafico'].includes(d.id),
  );

  return (
    <section id="inicio" className="border-b border-[#E5E3DC]">
      <div className="max-w-[1200px] mx-auto px-6 pt-12 pb-14 lg:pt-16 lg:pb-20">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#52525B] mb-4">
                Estudio creativo multidisciplinario · Fotografía, Video, Diseño y Marketing
              </p>
              <h1
                className="font-display font-bold tracking-tight text-[#111113] leading-[1.06] mb-6"
                style={{
                  fontSize: 'clamp(2.35rem, 4.2vw, 3.75rem)',
                  textWrap: 'balance',
                }}
              >
                Diseño gráfico a otro nivel
              </h1>
              <p className="text-base sm:text-lg text-[#52525B] leading-relaxed max-w-[48ch] mb-8">
                Transformamos ideas en identidades visuales memorables, piezas audiovisuales y
                campañas digitales diseñadas a la medida de tu marca.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1E40AF]"
              >
                <span>Empecemos tu diseño</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#servicios"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectService('fotografia');
                }}
                className="px-4 py-3 text-sm font-medium text-[#111113] hover:text-[#1E40AF] underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Explorar servicios
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-[300px] sm:h-[380px] lg:h-full min-h-[380px] rounded-xl overflow-hidden border border-[#E5E3DC]">
              <StudioImage
                src={HERO_STUDIO_IMAGE}
                alt="Espacio de trabajo multidisciplinario de Orbita Studio con mesa de diseño, afiches tipográficos y cámara"
                title="Orbita Studio — Mesa de dirección creativa"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-Width Proof Metrics Row */}
        <div className="mt-12 pt-8 border-t border-[#E5E3DC] grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#111113] tabular-nums">
              +180
            </p>
            <p className="text-sm text-[#52525B] mt-1">Proyectos entregados a medida</p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#111113] tabular-nums">
              4 áreas
            </p>
            <p className="text-sm text-[#52525B] mt-1">Foto, video, gráfico y marketing</p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#111113] tabular-nums">
              48 h
            </p>
            <p className="text-sm text-[#52525B] mt-1">Primer prototipo visual interactivo</p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#111113] tabular-nums">
              100%
            </p>
            <p className="text-sm text-[#52525B] mt-1">Dirección de arte personalizada</p>
          </div>
        </div>

        {/* Representative Triad from Wireframe Page 1 (Video, Marketing, Diseño Gráfico) */}
        <div className="mt-12">
          <div className="flex items-baseline justify-between gap-4 mb-6">
            <h2 className="font-display text-lg font-semibold text-[#111113]">
              Disciplinas destacadas
            </h2>
            <button
              type="button"
              onClick={() => onSelectService('fotografia')}
              className="text-sm font-medium text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Ver las 4 disciplinas
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredDisciplines.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectService(item.id)}
                className="group text-left bg-[#F2F1ED] hover:bg-[#ECEAE3] border border-[#E5E3DC] rounded-xl overflow-hidden transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <StudioImage
                    src={item.image}
                    alt={item.imageAlt}
                    title={item.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#52525B] mb-1.5">
                    <span className="font-mono tabular-nums">{item.number}</span>
                    <span>{item.turnaround}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#111113] group-hover:text-[#1E40AF] transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-sm text-[#52525B] mt-1 line-clamp-2">
                    {item.shortTagline}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
