export default function Footer() {
  const footerLinkClass =
    "relative py-1 text-[10px] tracking-[0.25em] uppercase text-carbon hover:text-oliva transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-oliva after:transition-all after:duration-300 hover:after:w-full";

  return (
    <footer className="w-full border-t border-stone-200/80 py-12 bg-white">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-[10px] tracking-[0.4em] uppercase text-carbon">
          © 2026 KAHLU CERÁMICA
        </p>

        <div className="flex items-center gap-8">
          <a href="mailto:kahluceramica@gmail.com" className={footerLinkClass}>
            Email
          </a>
          <a
            href="https://instagram.com/kahluceramica"
            target="_blank"
            rel="noopener noreferrer"
            className={footerLinkClass}
          >
            Instagram
          </a>
          <a
            href="https://facebook.com/kahluceramica"
            target="_blank"
            rel="noopener noreferrer"
            className={footerLinkClass}
          >
            Facebook
          </a>
        </div>
      </div>
    </footer>
  );
}
