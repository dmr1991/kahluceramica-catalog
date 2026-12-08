// src/app/page.tsx
"use client";

import { useState, useEffect } from "react";
import { Instagram, Mail } from "lucide-react";

// Ajusta aquí la fecha y hora de tu lanzamiento
const TARGET_DATE = new Date("2026-12-18T20:00:00").getTime();

interface TimeLeft {
  días: number;
  horas: number;
  min: number;
  seg: number;
}

export default function ComingSoonPage() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    días: 0,
    horas: 0,
    min: 0,
    seg: 0,
  });
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);

    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = TARGET_DATE - now;

      if (difference <= 0) {
        setTimeLeft({ días: 0, horas: 0, min: 0, seg: 0 });
        return;
      }

      setTimeLeft({
        días: Math.floor(difference / (1000 * 60 * 60 * 24)),
        horas: Math.floor((difference / (1000 * 60 * 60)) % 24),
        min: Math.floor((difference / 1000 / 60) % 60),
        seg: Math.floor((difference / 1000) % 60),
      });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="fixed inset-0 z-50 overflow-y-auto min-h-screen w-full relative flex flex-col justify-between items-center p-6 sm:p-10 select-none text-white">
      {/* Imagen Hero de Fondo */}
      <div className="absolute inset-0 z-0">
        <img
          src="/1_HERO_2026_pixeleado.jpg" 
          alt="Proceso artesanal de cerámica"
          className="w-full h-full object-cover object-center"
        />
        {/* Capa de oscurecido para contraste */}
        <div className="absolute inset-0 bg-black/35 backdrop-blur-[1px]" />
      </div>

      {/* Cabecera / Identidad */}
      <header className="relative z-10 pt-6 sm:pt-10 flex flex-col items-center text-center">
        {/* Si deseas mostrar el logo con silueta, descomenta la siguiente línea: */}
        {/* <img src="/logo.png" alt="Logo Kahlu Cerámica" className="h-14 sm:h-18 w-auto object-contain mb-3 brightness-0 invert opacity-95" /> */}
        <h1 className="text-xl sm:text-2xl tracking-[0.35em] uppercase font-light text-white drop-shadow-sm">
          Kahlu Cerámica
        </h1>
        <p className="text-[10px] sm:text-[11px] tracking-[0.4em] uppercase text-white/70 mt-1">
          Guatemala
        </p>
      </header>

      {/* Núcleo / Mensaje y Contador */}
      <section className="relative z-10 max-w-xl w-full text-center flex flex-col items-center py-12">
        <p className="text-[10px] sm:text-[12px] tracking-[0.3em] uppercase text-white/80 mb-4">
          Nuevo catálogo online
        </p>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif italic text-white drop-shadow-sm mb-6">
          Nuevo lanzamiento próximamente
        </h2>
        <p className="text-xs sm:text-sm text-white/85 font-light leading-relaxed max-w-md mb-12">
          Estamos modelando y preparando las horneadas de las nuevas piezas.
          Pronto podrás ver las piezas disponibles.
        </p>

        {/* Contador (descomenta cuando quieras mostrar los números) */}
        {/* {mounted && (
          <div className="grid grid-cols-4 gap-3 sm:gap-6 w-full max-w-sm">
            {(Object.entries(timeLeft) as [keyof TimeLeft, number][]).map(
              ([unit, value]) => (
                <div
                  key={unit}
                  className="bg-black/40 backdrop-blur-md border border-white/20 rounded-sm py-4 px-2 flex flex-col items-center shadow-lg"
                >
                  <span className="text-2xl sm:text-4xl font-serif italic text-white">
                    {String(value).padStart(2, "0")}
                  </span>
                  <span className="text-[9px] tracking-[0.2em] uppercase text-white/70 mt-1">
                    {unit}
                  </span>
                </div>
              ),
            )}
          </div>
        )} */}
      </section>

      {/* Footer / Contacto */}
      <footer className="relative z-10 pb-6 sm:pb-8 flex flex-col items-center gap-4">
        <p className="text-[12px] tracking-widest uppercase text-white/80">
          Acompáñanos en el proceso de la cerámica
        </p>
        <div className="flex items-center gap-6">
          <a
            href="https://instagram.com/kahluceramica"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs tracking-wider uppercase text-white hover:text-white/75 transition-colors"
          >
            <Instagram className="w-4 h-4" />
            <span>@kahluceramica</span>
          </a>
          <span className="text-white/40">•</span>
          <a
            href="mailto:kahluceramica@gmail.com"
            className="flex items-center gap-2 text-xs tracking-wider uppercase text-white hover:text-white/75 transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>Contacto</span>
          </a>
        </div>
      </footer>
    </main>
  );
}