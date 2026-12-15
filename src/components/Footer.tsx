interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#111113] text-[#F4F4F5]">
      <div className="max-w-[1200px] mx-auto px-6 py-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div>
          <span className="font-display text-lg font-bold tracking-tight text-white">
            ORBITA STUDIO
          </span>
          <p className="text-sm text-[#A1A1AA] mt-1.5">
            Diseño gráfico a otro nivel · Fotografía, Video, Diseño Gráfico y Marketing.
          </p>
        </div>

        <nav
          aria-label="Enlaces de pie de página"
          className="flex flex-wrap items-center gap-6 text-sm text-[#D4D4D8]"
        >
          {[
            { id: 'inicio', label: 'Inicio' },
            { id: 'servicios', label: 'Servicios' },
            { id: 'como-funciona', label: 'Cómo funciona' },
            { id: 'explora', label: 'Explora' },
            { id: 'personalicemos', label: 'Personalicemos' },
            { id: 'contactanos', label: 'Contáctanos' },
          ].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
              }}
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="border-t border-[#27272A]">
        <div className="max-w-[1200px] mx-auto px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#A1A1AA]">
          <span>© 2026 Orbita Studio. Todos los derechos reservados.</span>
          <span>hola@orbitastudio.co · Atención de lunes a viernes</span>
        </div>
      </div>
    </footer>
  );
}
