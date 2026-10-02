import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import ProductSection from "@/components/ProductSection";
import { getProducts } from "@/sanity/lib/queries"; // Importamos la conexión

export default async function Home() {
  // Traemos los productos reales de Sanity
  const allProducts = await getProducts();

  // Filtramos usando los campos que configuramos en el esquema
  const featured = allProducts.filter((p: any) => p.isFeatured);
  const newPieces = allProducts.filter((p: any) => p.isNew);

  return (
    <div className="min-h-screen">
      <Navbar /> {/* Asegúrate de que el Navbar esté aquí si lo necesitas */}
      {/* Hero - El diseño elegante de KAHLU */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('./1_HERO_2026.jpg')", //IMAGEN DE HERO
          }}
        >
          <div className="absolute inset-0 bg-black/70" />{" "}
          {/* Capa de oscurecimiento OVERLAY para mejorar la legibilidad */}
        </div>
        <div className="relative z-10 text-center text-white px-6">
          <p className="text-xs md:text-sm tracking-[0.5em] uppercase mb-4 opacity-80">
            Cerámica Artesanal
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-[0.2em] mb-6 font-serif">
            KAHLU
          </h1>
          <p className="text-sm md:text-base font-light tracking-wider max-w-md mx-auto mb-10 opacity-90">
            Piezas decorativas y funcionales únicas modeladas y esmaltadas a
            mano en Guatemala
          </p>
          <Link
            href="/catalog"
            className="inline-flex items-center gap-3 border border-white/60 px-8 py-3 text-xs tracking-[0.3em] uppercase hover:bg-white/10 transition-colors"
          >
            Explorar catálogo
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
      {/* Colección Destacada - Datos de Sanity */}
      <ProductSection
        title="Author's Favorites"
        subtitle="Una selección especial"
        products={featured.slice(0, 4)}
        linkTo="/catalog"
      />
      {/* Divider quote - Estética artesanal */}
      <section className="py-20 md:py-28 bg-crema">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-2xl md:text-3xl font-light italic leading-relaxed text-stone-600 font-serif">
            "La cerámica enseña a ir despacio: dejar que las manos escuchen al
            barro, que la tierra recuerde su forma, y que cada pieza guarde algo
            del mundo que la inspiró."
          </p>
        </div>
      </section>
      {/* Nuevas Piezas - Datos de Sanity */}
      <ProductSection
        title="Piezas más recientes"
        subtitle="Recién salidas del horno"
        products={newPieces.slice(0, 4)}
        linkTo="/catalog"
      />
      {/* CTA final */}
      <section className="py-20 md:py-28 bg-crema text-center">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-light mb-4 font-serif text-stone-800">
            Todas las piezas disponibles
          </h2>
          <p className="text-stone-500 text-sm mb-8 max-w-md mx-auto">
            Explora nuestro catálogo completo y encuentra la pieza perfecta para
            tu espacio
          </p>
          <Link
            href="/catalog"
            className="inline-flex items-center gap-3 bg-stone-800 text-white px-8 py-3 text-xs tracking-[0.3em] uppercase hover:bg-stone-700 transition-colors"
          >
            Ver catálogo completo
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
      {/* Banner a Piezas Bajo Pedido */}
      <section className="w-full py-16 sm:py-20 border-t border-arcilla/15 bg-white/0">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-carbon/70 mb-3">
            Producción artesanal por encargo
          </p>
          <h3 className="text-2xl sm:text-3xl font-serif italic mb-4">
            ¿Buscas una pieza del catálogo fijo de Kahlu Cerámica?
          </h3>
          <p className="text-xs sm:text-sm text-carbon/75 font-light max-w-md mx-auto leading-relaxed mb-6">
            Conoce nuestra colección permanente de estilos disponibles para
            producción bajo encargo, siguiendo los tiempos de producción de la
            cerámica.
          </p>
          <Link
            href="/bajo-pedido"
            className="inline-flex items-center gap-2 border border-carbon/30 bg-terracota px-6 py-3 text-[9px] sm:text-[10px] tracking-[0.25em] text-white uppercase hover:bg-carbon hover:text-arena transition-all rounded-sm"
          >
            Ver piezas bajo pedido
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
      {/* Footer minimalista */}
      <footer className="border-t border-stone-100 py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[10px] tracking-[0.4em] uppercase text-carbon-400">
            © 2026 KAHLU CERÁMICA
          </p>
          <div className="flex items-center gap-6 text-[10px] tracking-widest uppercase text-carbon-400">
            <a
              href="mailto:kahluceramica@gmail.com"
              className="hover:text-stone-400 transition-colors"
            >
              Email
            </a>
            <a
              href="https://instagram.com/kahluceramica"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-stone-400 transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
