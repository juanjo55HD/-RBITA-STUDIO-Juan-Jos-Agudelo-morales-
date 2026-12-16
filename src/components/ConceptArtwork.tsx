import type { DesignIdea } from '../types/studio';
import { StudioImage } from './StudioImage';

interface ConceptArtworkProps {
  idea: DesignIdea;
}

/**
 * Renders either the discipline's authentic studio photograph (for primary photographic cards)
 * or a clean, discipline-pure custom SVG/CSS composition so each category displays
 * distinct, non-mixed visuals tailored strictly to Fotografía, Video, Diseño Gráfico, or Marketing.
 */
export function ConceptArtwork({ idea }: ConceptArtworkProps) {
  // Primary hero photo slots per discipline
  if (
    idea.id === 'foto-retrato-estudio' ||
    idea.id === 'vid-brand-film' ||
    idea.id === 'dg-identidad-suiza' ||
    idea.id === 'dg-monografia-tactil' ||
    idea.id === 'mkt-lanzamiento-360'
  ) {
    return (
      <StudioImage
        src={idea.image}
        alt={idea.title}
        title={idea.title}
        className="w-full h-full object-cover"
      />
    );
  }

  // FOTOGRAFÍA — bespoke photographic & camera-craft visuals
  if (idea.discipline === 'fotografia') {
    if (idea.id === 'foto-producto-escultural') {
      return (
        <div className="w-full h-full bg-[#12161F] text-[#E2E8F0] p-4 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between text-[10px] font-mono text-[#7DD3FC]">
            <span>ISO 100</span>
            <span>f/2.8 · 85mm</span>
          </div>
          <div className="mx-auto my-1 flex items-end gap-2">
            <div className="w-10 h-14 rounded-t-full bg-gradient-to-b from-[#7DD3FC]/35 to-[#1E3A8A]/50 border border-[#7DD3FC]/40" />
            <div className="w-12 h-10 bg-gradient-to-br from-[#E2E8F0]/25 to-[#475569]/40 border border-[#94A3B8]/40 rounded-sm" />
          </div>
          <div className="flex items-center justify-between text-[10px] text-[#94A3B8] border-t border-[#1E2E52] pt-1.5">
            <span>Luz rasante 45°</span>
            <span>Bodegón</span>
          </div>
        </div>
      );
    }

    if (idea.id === 'foto-lookbook-moda') {
      return (
        <div className="w-full h-full bg-[#18181B] text-[#F4F4F5] p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-mono text-[#A1A1AA]">
            <span>HOJA DE CONTACTO</span>
            <span>35mm B/N</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 my-1">
            <div className="aspect-[3/4] rounded-sm bg-gradient-to-b from-[#3F3F46] to-[#18181B] border border-[#52525B] flex items-center justify-center">
              <div className="w-3.5 h-6 rounded-t-full bg-[#D4D4D8]/35" />
            </div>
            <div className="aspect-[3/4] rounded-sm bg-gradient-to-b from-[#52525B] to-[#27272A] border border-[#7DD3FC]/60 flex items-center justify-center">
              <div className="w-4 h-7 rounded-t-full bg-[#F4F4F5]/55" />
            </div>
            <div className="aspect-[3/4] rounded-sm bg-gradient-to-b from-[#3F3F46] to-[#18181B] border border-[#52525B] flex items-center justify-center">
              <div className="w-3.5 h-6 rounded-t-full bg-[#D4D4D8]/35" />
            </div>
          </div>
          <div className="text-[10px] text-[#A1A1AA] flex justify-between">
            <span>Serie editorial</span>
            <span className="text-[#7DD3FC]">03 tomas</span>
          </div>
        </div>
      );
    }

    if (idea.id === 'foto-espacios-arquitectura') {
      return (
        <div className="w-full h-full bg-[#0F172A] text-[#E2E8F0] p-4 flex flex-col justify-between relative">
          <div className="flex items-center justify-between text-[10px] font-mono text-[#7DD3FC]">
            <span>24mm TILT-SHIFT</span>
            <span>LUZ NATURAL</span>
          </div>
          <svg viewBox="0 0 160 84" className="w-full h-20" aria-hidden="true">
            <rect x="8" y="8" width="144" height="68" fill="none" stroke="#334155" strokeWidth="1" />
            <line x1="8" y1="8" x2="58" y2="30" stroke="#38BDF8" strokeWidth="1" opacity="0.7" />
            <line x1="152" y1="8" x2="102" y2="30" stroke="#38BDF8" strokeWidth="1" opacity="0.7" />
            <line x1="8" y1="76" x2="58" y2="54" stroke="#38BDF8" strokeWidth="1" opacity="0.7" />
            <line x1="152" y1="76" x2="102" y2="54" stroke="#38BDF8" strokeWidth="1" opacity="0.7" />
            <rect x="58" y="30" width="44" height="24" fill="#1E293B" stroke="#7DD3FC" strokeWidth="1.2" />
          </svg>
          <div className="text-[10px] text-[#94A3B8] flex justify-between">
            <span>Ejes rectilíneos</span>
            <span>Interiorismo</span>
          </div>
        </div>
      );
    }

    return (
      <div className="w-full h-full bg-[#0B1120] text-[#E2E8F0] p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] font-mono text-[#7DD3FC]">
          <span>RAW · 50MP</span>
          <span>1/250s</span>
        </div>
        <div className="relative flex-1 my-2 border border-[#38BDF8]/40 rounded flex items-center justify-center">
          <div className="w-10 h-10 rounded-full border border-[#7DD3FC]/70 flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-[#7DD3FC]" />
          </div>
          <span className="absolute top-1.5 left-2 text-[9px] font-mono text-[#94A3B8]">AF-C</span>
          <span className="absolute bottom-1.5 right-2 text-[9px] font-mono text-[#94A3B8]">EVENTO</span>
        </div>
        <div className="text-[10px] text-[#94A3B8] flex justify-between">
          <span>Reportaje en vivo</span>
          <span>Colorimetría</span>
        </div>
      </div>
    );
  }

  // VIDEO — bespoke cinema & audiovisual visuals
  if (idea.discipline === 'video') {
    if (idea.id === 'vid-producto-macro') {
      return (
        <div className="w-full h-full bg-[#090D16] text-[#E2E8F0] p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-mono text-[#7DD3FC]">
            <span>4K · 60 FPS</span>
            <span>00:00:14:08</span>
          </div>
          <div className="my-1.5 border-y border-[#1E2E52] py-3 flex items-center justify-center relative">
            <div className="w-16 h-10 rounded border border-[#38BDF8]/70 bg-[#111C35] flex items-center justify-center">
              <div className="w-0 h-0 border-y-[5px] border-y-transparent border-l-[9px] border-l-[#7DD3FC] ml-0.5" />
            </div>
          </div>
          <div className="text-[10px] text-[#94A3B8] flex justify-between">
            <span>Óptica macro 100mm</span>
            <span>Slider motorizado</span>
          </div>
        </div>
      );
    }

    if (idea.id === 'vid-reels-dinamicos') {
      return (
        <div className="w-full h-full bg-[#0B1120] text-[#E2E8F0] p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-mono text-[#7DD3FC]">
            <span>9:16 VERTICAL</span>
            <span>6 CAPSULAS</span>
          </div>
          <div className="flex items-center justify-center gap-2.5 my-1">
            <div className="w-9 h-16 rounded border border-[#334155] bg-[#131D36] p-1 flex flex-col justify-end">
              <div className="h-1.5 w-full bg-[#7DD3FC]/50 rounded-sm" />
            </div>
            <div className="w-10 h-[72px] rounded border border-[#38BDF8] bg-[#172554] p-1.5 flex flex-col justify-between">
              <div className="h-1 w-4 bg-[#7DD3FC] rounded-sm" />
              <div className="space-y-1">
                <div className="h-1 w-full bg-white/75 rounded-sm" />
                <div className="h-1 w-2/3 bg-[#7DD3FC] rounded-sm" />
              </div>
            </div>
            <div className="w-9 h-16 rounded border border-[#334155] bg-[#131D36] p-1 flex flex-col justify-end">
              <div className="h-1.5 w-full bg-[#7DD3FC]/50 rounded-sm" />
            </div>
          </div>
          <div className="text-[10px] text-[#94A3B8] flex justify-between">
            <span>Titulación dinámica</span>
            <span>Reels / Shorts</span>
          </div>
        </div>
      );
    }

    if (idea.id === 'vid-documental-equipo') {
      return (
        <div className="w-full h-full bg-[#0F172A] text-[#E2E8F0] p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-mono text-[#7DD3FC]">
            <span>DOCUMENTAL</span>
            <span>24 FPS CINE</span>
          </div>
          <div className="space-y-1.5 my-2">
            <div className="h-3 rounded bg-[#1E3A8A]/70 border border-[#38BDF8]/40 flex items-center px-2 text-[9px] font-mono text-[#BAE6FD]">
              V1 · CAM A — ENTREVISTA
            </div>
            <div className="h-3 rounded bg-[#172554] border border-[#334155] flex items-center px-2 text-[9px] font-mono text-[#94A3B8]">
              V2 · B-ROLL TALLER
            </div>
            <div className="h-3 rounded bg-[#111C35] border border-[#334155] flex items-center px-2 text-[9px] font-mono text-[#7DD3FC]">
              A1 · DISEÑO SONORO
            </div>
          </div>
          <div className="text-[10px] text-[#94A3B8] flex justify-between">
            <span>Línea de tiempo</span>
            <span>Narrativa real</span>
          </div>
        </div>
      );
    }

    return (
      <div className="w-full h-full bg-[#070B14] text-[#E2E8F0] p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] font-mono text-[#7DD3FC]">
          <span>AFTERMOVIE</span>
          <span>48 H ENTREGA</span>
        </div>
        <div className="flex items-end justify-center gap-1 h-14 my-1">
          {[32, 54, 42, 72, 60, 84, 48, 66, 38, 56].map((h, i) => (
            <div
              key={i}
              className="w-1.5 rounded-t bg-gradient-to-t from-[#1E40AF] to-[#7DD3FC]"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <div className="text-[10px] text-[#94A3B8] flex justify-between">
          <span>Montaje rítmico</span>
          <span>Multicámara</span>
        </div>
      </div>
    );
  }

  // DISEÑO GRÁFICO — bespoke typography, grid & editorial specimens
  if (idea.discipline === 'diseno-grafico') {
    if (idea.id === 'dg-manifiesto-modular') {
      return (
        <div className="w-full h-full bg-[#F2F1ED] text-[#111113] p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-mono text-[#1E40AF]">
            <span>RETÍCULA 12 COL</span>
            <span>MODULAR</span>
          </div>
          <div className="grid grid-cols-4 gap-1.5 my-1.5 flex-1">
            <div className="col-span-2 bg-[#0B1120] rounded-sm p-2 flex items-end">
              <span className="font-display text-xs font-bold text-[#7DD3FC]">Aa</span>
            </div>
            <div className="col-span-2 bg-[#1E40AF] rounded-sm p-2 flex items-end justify-end">
              <span className="font-mono text-[10px] text-white">03</span>
            </div>
            <div className="col-span-1 bg-[#DEDAD0] rounded-sm" />
            <div className="col-span-3 bg-white border border-[#DEDAD0] rounded-sm px-2 flex items-center text-[10px] font-semibold">
              Sistema de identidad
            </div>
          </div>
          <div className="text-[10px] text-[#52525B] flex justify-between">
            <span>Manual digital</span>
            <span>Brand Kit</span>
          </div>
        </div>
      );
    }

    if (idea.id === 'dg-minimal-galería') {
      return (
        <div className="w-full h-full bg-[#FAFAF8] text-[#111113] p-4 flex flex-col justify-between border-b border-[#E5E3DC]">
          <div className="text-[10px] font-mono text-[#52525B] flex justify-between">
            <span>CATÁLOGO</span>
            <span>PÁG. 04</span>
          </div>
          <div className="mx-auto w-28 h-20 bg-white border border-[#D4D4D8] shadow-sm grid grid-cols-2 p-2 gap-2">
            <div className="bg-[#0B1120] rounded-[2px]" />
            <div className="flex flex-col justify-between">
              <div className="h-1.5 w-full bg-[#111113]" />
              <div className="space-y-1">
                <div className="h-1 w-full bg-[#D4D4D8]" />
                <div className="h-1 w-3/4 bg-[#D4D4D8]" />
              </div>
            </div>
          </div>
          <div className="text-[10px] text-[#52525B] flex justify-between">
            <span>Lookbook impreso</span>
            <span>Edición Cero</span>
          </div>
        </div>
      );
    }

    return (
      <div className="w-full h-full bg-[#0B1120] text-white p-4 flex flex-col justify-between">
        <div className="text-[10px] font-mono text-[#7DD3FC] flex justify-between">
          <span>AFICHE · 2026</span>
          <span>CMYK</span>
        </div>
        <div className="my-1">
          <p className="font-display text-2xl font-bold leading-none tracking-tight text-white">
            FORMA
          </p>
          <p className="font-display text-2xl font-bold leading-none tracking-tight text-[#7DD3FC]">
            & TIPO
          </p>
        </div>
        <div className="text-[10px] text-[#94A3B8] flex justify-between border-t border-[#1E2E52] pt-1.5">
          <span>Vía pública</span>
          <span>Alto impacto</span>
        </div>
      </div>
    );
  }

  // MARKETING — bespoke campaign, funnel & social-grid visuals
  if (idea.id === 'mkt-social-editorial') {
    return (
      <div className="w-full h-full bg-[#0B1120] text-[#E2E8F0] p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] font-mono text-[#7DD3FC]">
          <span>GRILLA MENSUAL</span>
          <span>12 PIEZAS</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 my-1.5">
          {[1, 2, 3, 4, 5, 6].map((cell) => (
            <div
              key={cell}
              className={`h-8 rounded-sm border flex items-center justify-center text-[9px] font-mono ${
                cell % 2 === 0
                  ? 'bg-[#172554] border-[#38BDF8]/50 text-[#7DD3FC]'
                  : 'bg-[#131C31] border-[#1E2E52] text-[#94A3B8]'
              }`}
            >
              0{cell}
            </div>
          ))}
        </div>
        <div className="text-[10px] text-[#94A3B8] flex justify-between">
          <span>Calendario visual</span>
          <span>Social Media</span>
        </div>
      </div>
    );
  }

  if (idea.id === 'mkt-lead-magnet') {
    return (
      <div className="w-full h-full bg-[#0F172A] text-[#E2E8F0] p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] font-mono text-[#7DD3FC]">
          <span>EMBUDO B2B</span>
          <span>CONVERSIÓN</span>
        </div>
        <div className="space-y-1.5 flex flex-col items-center my-1.5">
          <div className="w-full h-4 rounded bg-[#1E40AF] text-[9px] flex items-center justify-center font-medium text-white">
            Alcance y pauta
          </div>
          <div className="w-4/5 h-4 rounded bg-[#1D4ED8] text-[9px] flex items-center justify-center font-medium text-[#E0F2FE]">
            Landing & Dossier
          </div>
          <div className="w-3/5 h-4 rounded bg-[#7DD3FC] text-[9px] flex items-center justify-center font-bold text-[#0B1120]">
            Leads calificados
          </div>
        </div>
        <div className="text-[10px] text-[#94A3B8] flex justify-between">
          <span>Captación directa</span>
          <span>+140% meta</span>
        </div>
      </div>
    );
  }

  if (idea.id === 'mkt-lookbook-estacional') {
    return (
      <div className="w-full h-full bg-[#F2F1ED] text-[#111113] p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] font-mono text-[#1E40AF]">
          <span>OMNICANAL</span>
          <span>TEMPORADA</span>
        </div>
        <div className="bg-white border border-[#DEDAD0] rounded-lg p-2.5 my-1 space-y-1.5">
          <div className="flex items-center justify-between text-[10px] font-semibold">
            <span>Campaña Retail</span>
            <span className="text-[#1E40AF]">Q4</span>
          </div>
          <div className="h-2 w-full bg-[#E5E3DC] rounded overflow-hidden">
            <div className="h-full w-3/4 bg-[#1E40AF]" />
          </div>
          <div className="text-[9px] text-[#52525B]">Email + Anuncios + Landing</div>
        </div>
        <div className="text-[10px] text-[#52525B] flex justify-between">
          <span>Activación comercial</span>
          <span>Edición limitada</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#0B1120] text-[#E2E8F0] p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between text-[10px] font-mono text-[#7DD3FC]">
        <span>ESTRATEGIA</span>
        <span>REBRANDING</span>
      </div>
      <div className="my-1.5 flex items-center justify-between gap-2 border border-[#1E2E52] rounded-lg p-2.5 bg-[#111B33]">
        <div>
          <p className="text-[10px] text-[#94A3B8]">Posicionamiento</p>
          <p className="font-display text-sm font-bold text-[#7DD3FC]">Nivel Premium</p>
        </div>
        <div className="w-8 h-8 rounded-full border-2 border-[#38BDF8] flex items-center justify-center text-[10px] font-mono text-white">
          +1
        </div>
      </div>
      <div className="text-[10px] text-[#94A3B8] flex justify-between">
        <span>Narrativa de marca</span>
        <span>Go-to-market</span>
      </div>
    </div>
  );
}
