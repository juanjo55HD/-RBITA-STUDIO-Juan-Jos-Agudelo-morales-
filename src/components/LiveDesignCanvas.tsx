import {
  BACKGROUND_OPTIONS,
  COLOR_PALETTE_OPTIONS,
  DESIGN_IDEAS,
  DISCIPLINES,
  FONT_PAIRING_OPTIONS,
} from '../data/studioData';
import type { StudioCustomization } from '../types/studio';
import { StudioImage } from './StudioImage';

interface LiveDesignCanvasProps {
  customization: StudioCustomization;
  compact?: boolean;
}

export function LiveDesignCanvas({ customization, compact = false }: LiveDesignCanvasProps) {
  const discipline =
    DISCIPLINES.find((d) => d.id === customization.discipline) ?? DISCIPLINES[2];
  const idea =
    DESIGN_IDEAS.find((i) => i.id === customization.ideaId) ??
    DESIGN_IDEAS.find((i) => i.discipline === customization.discipline) ??
    DESIGN_IDEAS[0];
  const bg =
    BACKGROUND_OPTIONS.find((b) => b.id === customization.backgroundId) ??
    BACKGROUND_OPTIONS[0];
  const palette =
    COLOR_PALETTE_OPTIONS.find((c) => c.id === customization.colorId) ??
    COLOR_PALETTE_OPTIONS[0];
  const font =
    FONT_PAIRING_OPTIONS.find((f) => f.id === customization.fontId) ??
    FONT_PAIRING_OPTIONS[0];

  const displayTitle = customization.brandTitle.trim() || idea.defaultHeadline;
  const displaySubtitle = customization.brandSubtitle.trim() || idea.defaultSubline;

  const referenceImage =
    customization.referenceMode === 'fotografia'
      ? DISCIPLINES.find((d) => d.id === 'fotografia')?.image ?? idea.image
      : customization.referenceMode === 'diseno-grafico'
        ? DISCIPLINES.find((d) => d.id === 'diseno-grafico')?.image ?? idea.image
        : idea.image;

  const referenceLabel =
    customization.referenceMode === 'fotografia'
      ? 'Referencia: Fotografía'
      : customization.referenceMode === 'diseno-grafico'
        ? 'Referencia: Diseño Gráfico'
        : `Idea: ${idea.title}`;

  return (
    <div
      className="rounded-xl border transition-colors duration-200 overflow-hidden"
      style={{
        backgroundColor: bg.bgHex,
        color: bg.textHex,
        borderColor: bg.borderHex,
        fontFamily: font.bodyFamily,
      }}
    >
      {/* Top Canvas Header */}
      <div
        className={`flex items-center justify-between gap-4 border-b ${
          compact ? 'px-4 py-2.5' : 'px-6 py-3.5'
        }`}
        style={{ borderColor: bg.borderHex }}
      >
        <div className="flex items-center gap-2 text-xs" style={{ color: bg.mutedHex }}>
          <span className="font-semibold" style={{ color: bg.textHex }}>
            {discipline.name}
          </span>
          <span aria-hidden="true">·</span>
          <span className="truncate max-w-[200px]">{referenceLabel}</span>
        </div>
        <span
          className="font-mono text-[11px] tabular-nums"
          style={{ color: palette.accentHex === '#18181B' && bg.isDark ? '#E4E4E7' : palette.accentHex }}
        >
          {idea.index} / 05
        </span>
      </div>

      {/* Dynamic Layout Composition based on chosen Idea */}
      <div className={compact ? 'p-4' : 'p-6 sm:p-8'}>
        {idea.layout === 'split' && (
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
            <div className="sm:col-span-6 flex flex-col justify-between">
              <div>
                <p
                  className="text-xs font-medium mb-2"
                  style={{
                    color: palette.accentHex === '#18181B' && bg.isDark ? '#A1A1AA' : palette.accentHex,
                  }}
                >
                  {idea.format}
                </p>
                <h4
                  className={`${compact ? 'text-xl' : 'text-2xl sm:text-3xl'} font-bold leading-tight mb-2`}
                  style={{ fontFamily: font.displayFamily, textWrap: 'balance' }}
                >
                  {displayTitle}
                </h4>
                <p className="text-sm leading-relaxed" style={{ color: bg.mutedHex }}>
                  {displaySubtitle}
                </p>
              </div>
              <div className="mt-5 pt-3 border-t flex items-center justify-between text-xs" style={{ borderColor: bg.borderHex }}>
                <span>Orbita Studio</span>
                <span
                  className="px-2.5 py-1 rounded text-xs font-semibold"
                  style={{
                    backgroundColor: palette.accentHex,
                    color: palette.accentTextHex,
                  }}
                >
                  Vista previa
                </span>
              </div>
            </div>
            <div className="sm:col-span-6">
              <div className={`${compact ? 'h-40' : 'h-60'} rounded-lg overflow-hidden border`} style={{ borderColor: bg.borderHex }}>
                <StudioImage src={referenceImage} alt={displayTitle} title={displayTitle} />
              </div>
            </div>
          </div>
        )}

        {idea.layout === 'poster' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4
                className={`${compact ? 'text-2xl' : 'text-3xl sm:text-4xl'} font-bold tracking-tight leading-none`}
                style={{ fontFamily: font.displayFamily }}
              >
                {displayTitle}
              </h4>
              <span
                className="font-mono text-xs tabular-nums"
                style={{
                  color: palette.accentHex === '#18181B' && bg.isDark ? '#D4D4D8' : palette.accentHex,
                }}
              >
                EDICIÓN 2026
              </span>
            </div>
            <div className={`${compact ? 'h-44' : 'h-64'} rounded-lg overflow-hidden border`} style={{ borderColor: bg.borderHex }}>
              <StudioImage src={referenceImage} alt={displayTitle} title={displayTitle} />
            </div>
            <div className="flex items-center justify-between gap-4 pt-1 text-xs" style={{ color: bg.mutedHex }}>
              <span>{displaySubtitle}</span>
              <span
                className="w-6 h-1.5 rounded-full shrink-0"
                style={{ backgroundColor: palette.accentHex }}
              />
            </div>
          </div>
        )}

        {idea.layout === 'editorial' && (
          <div className="space-y-4">
            <div className={`${compact ? 'h-40' : 'h-56'} rounded-lg overflow-hidden border`} style={{ borderColor: bg.borderHex }}>
              <StudioImage src={referenceImage} alt={displayTitle} title={displayTitle} />
            </div>
            <div
              className="p-4 rounded-lg border"
              style={{ backgroundColor: bg.surfaceHex, borderColor: bg.borderHex }}
            >
              <div className="flex items-center justify-between gap-2 text-xs mb-1.5" style={{ color: bg.mutedHex }}>
                <span>{idea.format}</span>
                <span>{font.displayLabel}</span>
              </div>
              <h4
                className={`${compact ? 'text-lg' : 'text-2xl'} font-bold mb-1`}
                style={{ fontFamily: font.displayFamily }}
              >
                {displayTitle}
              </h4>
              <p className="text-sm" style={{ color: bg.mutedHex }}>
                {displaySubtitle}
              </p>
            </div>
          </div>
        )}

        {idea.layout === 'minimal' && (
          <div className="py-4 text-center space-y-5">
            <p
              className="text-xs tracking-widest uppercase"
              style={{
                color: palette.accentHex === '#18181B' && bg.isDark ? '#A1A1AA' : palette.accentHex,
              }}
            >
              {discipline.name} · {idea.title}
            </p>
            <h4
              className={`${compact ? 'text-2xl' : 'text-3xl sm:text-4xl'} font-semibold tracking-tight mx-auto max-w-md`}
              style={{ fontFamily: font.displayFamily, textWrap: 'balance' }}
            >
              {displayTitle}
            </h4>
            <div className={`${compact ? 'h-36' : 'h-52'} max-w-md mx-auto rounded-lg overflow-hidden border`} style={{ borderColor: bg.borderHex }}>
              <StudioImage src={referenceImage} alt={displayTitle} title={displayTitle} />
            </div>
            <p className="text-xs max-w-sm mx-auto" style={{ color: bg.mutedHex }}>
              {displaySubtitle}
            </p>
          </div>
        )}

        {idea.layout === 'campaign' && (
          <div className="space-y-4">
            <div
              className="p-5 rounded-lg"
              style={{
                backgroundColor: palette.accentHex,
                color: palette.accentTextHex,
              }}
            >
              <p className="text-xs opacity-85 mb-1">{idea.format}</p>
              <h4
                className={`${compact ? 'text-xl' : 'text-2xl sm:text-3xl'} font-bold leading-tight`}
                style={{ fontFamily: font.displayFamily }}
              >
                {displayTitle}
              </h4>
              <p className="text-xs sm:text-sm opacity-90 mt-1.5">{displaySubtitle}</p>
            </div>
            <div className="grid grid-cols-12 gap-3 items-stretch">
              <div className="col-span-8">
                <div className={`${compact ? 'h-32' : 'h-44'} rounded-lg overflow-hidden border`} style={{ borderColor: bg.borderHex }}>
                  <StudioImage src={referenceImage} alt={displayTitle} title={displayTitle} />
                </div>
              </div>
              <div
                className="col-span-4 rounded-lg border p-3 flex flex-col justify-between"
                style={{ backgroundColor: bg.surfaceHex, borderColor: bg.borderHex }}
              >
                <span className="text-[11px]" style={{ color: bg.mutedHex }}>
                  Paleta activa
                </span>
                <div className="space-y-1.5">
                  <div className="h-4 rounded" style={{ backgroundColor: palette.accentHex }} />
                  <div className="h-4 rounded" style={{ backgroundColor: bg.bgHex, border: `1px solid ${bg.borderHex}` }} />
                </div>
                <span className="text-[11px] font-medium truncate">{palette.label}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
