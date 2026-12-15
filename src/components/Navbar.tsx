import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { OrbitaBrandMark } from './OrbitaBrandMark';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    window.requestAnimationFrame(() => {
      onNavigate(sectionId);
    });
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FAFAF8]/95 backdrop-blur-sm border-b border-[#E5E3DC]">
      <div className="relative max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('inicio');
          }}
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] rounded-lg"
        >
          <OrbitaBrandMark />
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52525B]"
        >
          <a
            href="#servicios"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('servicios');
            }}
            className="hover:text-[#111113] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Servicios
          </a>
          <a
            href="#como-funciona"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('como-funciona');
            }}
            className="hover:text-[#111113] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Cómo funciona
          </a>
          <a
            href="#explora"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('explora');
            }}
            className="hover:text-[#111113] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Explora
          </a>
          <a
            href="#personalicemos"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('personalicemos');
            }}
            className="hover:text-[#111113] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Personalicemos
          </a>
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('contactanos')}
            className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1E40AF]"
          >
            Contáctanos
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            className="md:hidden p-2.5 text-[#111113] hover:bg-[#F2F1ED] rounded-lg transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer (out-of-flow so closing does not shift scroll position) */}
      {mobileOpen && (
        <nav
          aria-label="Menú móvil"
          className="md:hidden absolute top-full left-0 right-0 z-50 border-b border-[#E5E3DC] bg-[#FAFAF8] shadow-lg px-6 py-4 flex flex-col gap-1.5"
        >
          {[
            { id: 'servicios', label: 'Servicios' },
            { id: 'como-funciona', label: 'Cómo funciona' },
            { id: 'explora', label: 'Explora' },
            { id: 'personalicemos', label: 'Personalicemos' },
            { id: 'contactanos', label: 'Contáctanos' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className="w-full text-left py-3 px-3.5 text-sm font-medium text-[#111113] hover:bg-[#F2F1ED] active:bg-[#E5E3DC] rounded-lg transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
