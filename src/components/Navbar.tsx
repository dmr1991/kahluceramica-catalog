"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { Mail, Menu, X, ChevronDown } from "lucide-react";

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [catalogDesktopOpen, setCatalogDesktopOpen] = useState(false);
  const [catalogMobileOpen, setCatalogMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setCatalogDesktopOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Clase reutilizable para los links de desktop con subrayado animado en verde oliva
  const desktopLinkClass =
    "relative py-1 text-sm tracking-widest uppercase text-carbon hover:text-oliva transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-oliva after:transition-all after:duration-300 hover:after:w-full";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="text-2xl md:text-3xl font-light tracking-[0.3em] uppercase text-carbon hover:text-oliva transition-colors duration-300"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Kahlu
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8 text-carbon">
          <Link href="/" className={desktopLinkClass}>
            Inicio
          </Link>

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setCatalogDesktopOpen(true)}
            onMouseLeave={() => setCatalogDesktopOpen(false)}
          >
            <button
              type="button"
              onClick={() => setCatalogDesktopOpen((prev) => !prev)}
              aria-expanded={catalogDesktopOpen}
              className={`${desktopLinkClass} inline-flex items-center gap-1.5 cursor-pointer ${
                catalogDesktopOpen ? "text-oliva after:w-full" : ""
              }`}
            >
              Catálogo
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  catalogDesktopOpen ? "rotate-180 text-oliva" : ""
                }`}
              />
            </button>

            {catalogDesktopOpen && (
              <div className="absolute left-0 top-full pt-3 w-48 z-50">
                <div className="bg-white border border-stone-200 rounded-xs py-2 shadow-sm flex flex-col">
                  <Link
                    href="/catalog"
                    onClick={() => setCatalogDesktopOpen(false)}
                    className="group px-4 py-2.5 text-[11px] tracking-[0.22em] uppercase text-carbon hover:text-oliva transition-colors flex items-center justify-between"
                  >
                    <span className="relative pb-0.5 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-oliva after:transition-all after:duration-300 group-hover:after:w-full">
                      Disponibles
                    </span>
                  </Link>
                  <Link
                    href="/bajo-pedido"
                    onClick={() => setCatalogDesktopOpen(false)}
                    className="group px-4 py-2.5 text-[11px] tracking-[0.22em] uppercase text-carbon hover:text-oliva transition-colors flex items-center justify-between"
                  >
                    <span className="relative pb-0.5 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-oliva after:transition-all after:duration-300 group-hover:after:w-full">
                      Bajo pedido
                    </span>
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link href="/sobre-kahlu" className={desktopLinkClass}>
            Sobre Kahlu
          </Link>

          <Link href="/workshops" className={desktopLinkClass}>
            Workshops
          </Link>

          <a
            href="mailto:kahluceramica@gmail.com"
            className="p-1.5 rounded-full text-carbon hover:text-oliva hover:bg-oliva/10 transition-all duration-300"
            aria-label="Enviar correo"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href="https://instagram.com/kahluceramica"
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-full text-carbon hover:text-oliva hover:bg-oliva/10 transition-all duration-300"
            aria-label="Instagram"
          >
            <InstagramIcon className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="md:hidden text-carbon hover:text-oliva transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Abrir o cerrar menú"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden px-6 pt-10 pb-12 space-y-6 bg-white border-b border-stone-200/80 animate-in fade-in slide-in-from-top-2 duration-300">
          <Link
            href="/"
            className="block text-sm tracking-[0.3em] uppercase text-carbon hover:text-oliva transition-colors"
            onClick={() => {
              setOpen(false);
              setCatalogMobileOpen(false);
            }}
          >
            Inicio
          </Link>

          <div className="space-y-3">
            <button
              type="button"
              onClick={() => setCatalogMobileOpen((prev) => !prev)}
              aria-expanded={catalogMobileOpen}
              className="w-full flex items-center justify-between text-sm tracking-[0.3em] uppercase text-carbon hover:text-oliva transition-colors cursor-pointer"
            >
              <span>Catálogo</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  catalogMobileOpen ? "rotate-180 text-oliva" : ""
                }`}
              />
            </button>

            {catalogMobileOpen && (
              <div className="pl-4 pt-1 pb-2 space-y-4 border-l-2 border-oliva/50">
                <Link
                  href="/catalog"
                  className="block text-xs tracking-[0.25em] uppercase text-carbon/85 hover:text-oliva transition-colors"
                  onClick={() => {
                    setOpen(false);
                    setCatalogMobileOpen(false);
                  }}
                >
                  Disponibles
                </Link>
                <Link
                  href="/bajo-pedido"
                  className="block text-xs tracking-[0.25em] uppercase text-carbon/85 hover:text-oliva transition-colors"
                  onClick={() => {
                    setOpen(false);
                    setCatalogMobileOpen(false);
                  }}
                >
                  Bajo pedido
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/sobre-kahlu"
            className="block text-sm tracking-[0.3em] uppercase text-carbon hover:text-oliva transition-colors"
            onClick={() => {
              setOpen(false);
              setCatalogMobileOpen(false);
            }}
          >
            Sobre Kahlu
          </Link>

          <Link
            href="/workshops"
            className="block text-sm tracking-[0.3em] uppercase text-carbon hover:text-oliva transition-colors"
            onClick={() => {
              setOpen(false);
              setCatalogMobileOpen(false);
            }}
          >
            Workshops
          </Link>

          <div className="flex gap-8 pt-4 border-t border-stone-100">
            <a
              href="mailto:kahluceramica@gmail.com"
              className="text-carbon/70 hover:text-oliva transition-colors"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
              href="https://instagram.com/kahluceramica"
              target="_blank"
              rel="noopener noreferrer"
              className="text-carbon/70 hover:text-oliva transition-colors"
            >
              <InstagramIcon className="w-5 h-5" />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;