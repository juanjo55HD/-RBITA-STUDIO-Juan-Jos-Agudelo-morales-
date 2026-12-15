import { ArrowUpRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/studioData';

interface HowItWorksSectionProps {
  onJumpToStage: (stage: 'explore' | 'customize' | 'contact') => void;
}

export function HowItWorksSection({ onJumpToStage }: HowItWorksSectionProps) {
  return (
    <section id="como-funciona" className="scroll-mt-16 border-b border-[#E5E3DC] bg-[#FAFAF8]">
      <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium tracking-wide text-[#52525B] mb-2">
            Metodología Orbita
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111113]"
            style={{ textWrap: 'balance' }}
          >
            Cómo funciona nuestro estudio
          </h2>
          <p className="text-base text-[#52525B] mt-3 leading-relaxed">
            Un proceso claro en cuatro pasos para pasar de una referencia inicial a un diseño listo
            para producir.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="flex flex-col justify-between bg-[#F2F1ED] border border-[#E5E3DC] rounded-xl p-6"
            >
              <div>
                <span className="font-mono text-xs font-medium text-[#1E40AF] tabular-nums block mb-4">
                  Paso {item.step}
                </span>
                <h3 className="font-display text-xl font-semibold text-[#111113] mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-[#52525B] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#DEDAD0]">
                <button
                  type="button"
                  onClick={() => onJumpToStage(item.targetStage)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111113] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{item.cta}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
