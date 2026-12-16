import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, ChevronLeft, ChevronRight, RotateCw } from 'lucide-react';
import { DISCIPLINES, HERO_STUDIO_IMAGE } from '../data/studioData';
import type { DisciplineId } from '../types/studio';
import { StudioImage } from './StudioImage';

interface HeroSectionProps {
  onStartProject: () => void;
  onSelectService: (disciplineId: DisciplineId) => void;
  onChooseService: (disciplineId: DisciplineId) => void;
}

export function HeroSection({
  onStartProject,
  onSelectService,
  onChooseService,
}: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [orbitRotationCount, setOrbitRotationCount] = useState(0);
  const [dragPx, setDragPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragStartXRef = useRef<number | null>(null);
  const didDragRef = useRef(false);
  const lastWheelTimeRef = useRef(0);

  const total = DISCIPLINES.length;
  const stepPx = 240;

  const rotateOrbit = useCallback(
    (delta: number) => {
      setActiveIndex((prev) => (prev + delta + total) % total);
      setOrbitRotationCount((prev) => prev + delta);
    },
    [total],
  );

  const selectOrbitIndex = useCallback(
    (targetIdx: number) => {
      let diff = targetIdx - activeIndex;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;
      setActiveIndex(targetIdx);
      setOrbitRotationCount((prev) => prev + diff);
    },
    [activeIndex, total],
  );

  useEffect(() => {
    if (!isDragging) return;

    const handleWindowPointerMove = (e: PointerEvent) => {
      if (dragStartXRef.current === null) return;
      const rawDx = e.clientX - dragStartXRef.current;
      if (Math.abs(rawDx) > 8) {
        didDragRef.current = true;
      }
      // Clamp visual drag displacement within +-1.15 steps for continuous circular snap
      const clamped = Math.max(-stepPx * 1.15, Math.min(stepPx * 1.15, rawDx));
      setDragPx(clamped);
    };

    const handleWindowPointerUp = (e: PointerEvent) => {
      if (dragStartXRef.current === null) return;
      const rawDx = e.clientX - dragStartXRef.current;
      dragStartXRef.current = null;
      setIsDragging(false);
      setDragPx(0);

      if (Math.abs(rawDx) > 42) {
        // Dragging left (rawDx < 0) advances clockwise (+1); dragging right rewinds (-1)
        rotateOrbit(rawDx < 0 ? 1 : -1);
      }

      // Clear drag guard on next frame so genuine taps still work
      window.requestAnimationFrame(() => {
        didDragRef.current = false;
      });
    };

    window.addEventListener('pointermove', handleWindowPointerMove);
    window.addEventListener('pointerup', handleWindowPointerUp);
    window.addEventListener('pointercancel', handleWindowPointerUp);

    return () => {
      window.removeEventListener('pointermove', handleWindowPointerMove);
      window.removeEventListener('pointerup', handleWindowPointerUp);
      window.removeEventListener('pointercancel', handleWindowPointerUp);
    };
  }, [isDragging, rotateOrbit]);

  const fractionalShift = isDragging ? dragPx / stepPx : 0;

  const getCircularPosition = (idx: number) => {
    let slot = ((idx - activeIndex) % total + total) % total; // 0, 1, 2, 3
    if (slot === 3) slot = -1;
    // Wrap the back card (slot 2) around the appropriate side while dragging
    if (slot === 2 && fractionalShift > 0) {
      slot = -2;
    }
    return slot + fractionalShift;
  };

  const activeDiscipline = DISCIPLINES[activeIndex];

  return (
    <section id="inicio" className="scroll-mt-16 border-b border-[#E5E3DC]">
      <div className="max-w-[1200px] mx-auto px-6 pt-12 pb-14 lg:pt-16 lg:pb-20">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 min-w-0 flex flex-col justify-between py-2">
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

          <div className="lg:col-span-7 min-w-0">
            <div className="w-full h-[300px] sm:h-[380px] lg:h-full min-h-[380px] rounded-xl overflow-hidden border border-[#E5E3DC]">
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

        {/* Continuous Circular Orbital Swipe Carousel of the 4 Disciplines */}
        <div className="mt-14 pt-10 border-t border-[#E5E3DC]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#52525B] mb-1">
                Desliza o toca cualquier cuadro para centrarlo en órbita
              </p>
              <h2 className="font-display text-2xl font-bold text-[#111113]">
                Disciplinas destacadas
              </h2>
            </div>

            {/* Orbital Wheel Controls */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 self-start md:self-auto">
              <div className="flex flex-wrap items-center gap-1.5">
                {DISCIPLINES.map((disc, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={disc.id}
                      type="button"
                      onClick={() => selectOrbitIndex(idx)}
                      aria-label={`Centrar ${disc.name}`}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isCurrent
                          ? 'bg-[#0B1120] text-[#7DD3FC] border border-[#38BDF8]'
                          : 'bg-[#F2F1ED] text-[#52525B] hover:text-[#111113] border border-[#E5E3DC]'
                      }`}
                    >
                      {disc.name}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => rotateOrbit(-1)}
                  aria-label="Girar órbita al servicio anterior"
                  className="p-2.5 rounded-lg bg-[#0B1120] text-[#7DD3FC] hover:bg-[#131F3A] border border-[#1E2E52] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => rotateOrbit(1)}
                  aria-label="Girar órbita al siguiente servicio"
                  className="p-2.5 rounded-lg bg-[#0B1120] text-[#7DD3FC] hover:bg-[#131F3A] border border-[#1E2E52] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Continuous Circular Orbit Stage (Supports Touch Swipe, Pointer Drag & Wheel) */}
          <div
            ref={stageRef}
            role="region"
            aria-label="Carrusel giratorio circular continuo de servicios"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') rotateOrbit(-1);
              if (e.key === 'ArrowRight') rotateOrbit(1);
            }}
            onWheel={(e) => {
              if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 20) {
                const now = Date.now();
                if (now - lastWheelTimeRef.current > 350) {
                  lastWheelTimeRef.current = now;
                  rotateOrbit(e.deltaX > 0 ? 1 : -1);
                }
              }
            }}
            onPointerDown={(e) => {
              if (e.pointerType === 'mouse' && e.button !== 0) return;
              dragStartXRef.current = e.clientX;
              didDragRef.current = false;
              setIsDragging(true);
            }}
            className="relative isolate overflow-hidden rounded-2xl bg-[#070B14] border border-[#17223B] px-3 sm:px-6 pt-8 pb-6 select-none touch-pan-y cursor-grab active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            {/* Subtle Orbital Track Ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 sm:inset-x-14 top-1/2 -translate-y-1/2 h-[220px] rounded-[100%] border border-[#1E3A8A]/50"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 w-12 h-12 rounded-full border border-[#38BDF8]/30 flex items-center justify-center transition-transform duration-300"
              style={{
                transform: `translate(-50%, -50%) rotate(${(orbitRotationCount - fractionalShift) * 90}deg)`,
              }}
            >
              <RotateCw className="w-4 h-4 text-[#7DD3FC]/45" />
            </div>

            {/* Unified Responsive Circular Orbital Row */}
            <div className="relative h-[460px] sm:h-[475px]">
              {DISCIPLINES.map((item, idx) => {
                const pos = getCircularPosition(idx);
                const angle = pos * (Math.PI / 2);
                const depth = Math.cos(angle); // 1 front, 0 sides, -1 back
                const sinX = Math.sin(angle); // 0 center, ±1 sides, 0 back

                const isCenter = idx === activeIndex && !isDragging;
                const isFrontZone = depth > 0.72;
                const isBehind = depth < -0.35;

                // Continuous trigonometric circular curve
                const translateXPercent = sinX * 94;
                const translateY = (1 - depth) * 20;
                const scale = 0.72 + 0.34 * ((depth + 1) / 2); // 1.06 at front, 0.89 at sides, 0.72 at back
                const opacity = isBehind ? 0 : 0.62 + 0.38 * Math.max(0, depth);
                const zIndex = Math.round((depth + 1) * 20);

                return (
                  <div
                    key={item.id}
                    style={{
                      transform: `translate(-50%, 0) translate3d(${translateXPercent}%, ${translateY}px, 0) scale(${scale})`,
                      opacity,
                      zIndex,
                      pointerEvents: isBehind ? 'none' : 'auto',
                      transitionProperty: isDragging ? 'none' : 'transform, opacity',
                      transitionDuration: '320ms',
                      transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                    className="absolute left-1/2 top-5 w-[262px] sm:w-[320px] md:w-[350px] lg:w-[375px]"
                  >
                    <div
                      role={isCenter ? undefined : 'button'}
                      tabIndex={isCenter ? undefined : 0}
                      aria-label={isCenter ? undefined : `Centrar servicio ${item.name}`}
                      onClick={() => {
                        if (didDragRef.current) return;
                        if (!isCenter) {
                          selectOrbitIndex(idx);
                        }
                      }}
                      onKeyDown={(e) => {
                        if (!isCenter && (e.key === 'Enter' || e.key === ' ')) {
                          e.preventDefault();
                          selectOrbitIndex(idx);
                        }
                      }}
                      className={`rounded-xl overflow-hidden transition-all duration-200 ${
                        isFrontZone
                          ? 'bg-[#0B1120] border-2 border-[#38BDF8] shadow-[0_22px_50px_rgba(56,189,248,0.22),0_18px_40px_rgba(2,6,23,0.9)]'
                          : 'bg-[#0D1528] border border-[#1E2E52] hover:border-[#38BDF8]/55 cursor-pointer'
                      }`}
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden">
                        <StudioImage
                          src={item.image}
                          alt={item.imageAlt}
                          title={item.name}
                          className="w-full h-full object-cover pointer-events-none"
                        />
                      </div>

                      <div className="p-4 sm:p-5 bg-[#0B1120]">
                        <div className="flex items-center justify-between gap-2 text-xs text-[#94A3B8] mb-1.5">
                          <span className="font-mono tabular-nums text-[#7DD3FC]">
                            {item.number}
                          </span>
                          <span>{item.turnaround}</span>
                        </div>

                        <h3 className="font-display text-lg sm:text-xl font-bold text-[#7DD3FC]">
                          {item.name}
                        </h3>

                        {isFrontZone ? (
                          <>
                            <p className="text-xs sm:text-sm text-[#CBD5E1] mt-1.5 leading-relaxed line-clamp-3">
                              {item.description}
                            </p>

                            <div className="mt-4 pt-3.5 border-t border-[#1E2E52] flex items-center justify-between gap-2">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (!didDragRef.current) {
                                    onChooseService(item.id);
                                  }
                                }}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#7DD3FC] hover:bg-[#BAE6FD] text-[#0B1120] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>Elegir servicio</span>
                              </button>

                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (!didDragRef.current) {
                                    onSelectService(item.id);
                                  }
                                }}
                                className="inline-flex items-center gap-1 text-xs font-medium text-[#93C5FD] hover:text-[#BAE6FD] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                              >
                                <span>Ver detalles</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </>
                        ) : (
                          <>
                            <p className="text-xs sm:text-sm text-[#CBD5E1] mt-1 line-clamp-2">
                              {item.shortTagline}
                            </p>
                            <div className="mt-3 pt-2.5 border-t border-[#1E2E52] flex items-center justify-between text-xs font-medium text-[#93C5FD]">
                              <span>Tocar para centrar</span>
                              <ArrowRight className="w-3.5 h-3.5 text-[#7DD3FC]" />
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Orbital Position & Swipe Hint */}
            <div className="mt-3 flex items-center justify-between gap-4 px-2 text-xs text-[#94A3B8]">
              <span>
                En órbita: <strong className="text-[#7DD3FC]">{activeDiscipline.name}</strong>
              </span>
              <span className="font-mono tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
