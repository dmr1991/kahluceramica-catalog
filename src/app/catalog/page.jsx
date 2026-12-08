// src/app/catalog/page.jsx
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CatalogClient from "@/components/CatalogClient";
import { getProducts } from "@/sanity/lib/queries";

export const dynamic = "force-dynamic";

export default async function CatalogoPage() {
  // Traemos los datos de Sanity en el servidor para que cargue rápido
  const initialProducts = await getProducts();

  return (
    <div className="w-full bg-arena text-carbon flex flex-col justify-between">
      <CatalogClient initialProducts={initialProducts} />

      {/* Banner a Piezas Bajo Pedido */}
      <section className="w-full py-16 sm:py-20 border-t border-arcilla/15 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-[9px] sm:text-[12px] tracking-[0.3em] uppercase text-carbon/70 mb-3">
            Producción artesanal por encargo
          </p>
          <h3 className="text-2xl sm:text-3xl font-serif italic mb-4">
            ¿Buscas una pieza del catálogo fijo de Kahlu Cerámica?
          </h3>
          <p className="text-xs sm:text-sm text-carbon/75 font-light max-w-md mx-auto leading-relaxed mb-6">
            Conoce nuestra colección permanente de estilos disponibles para
            producción bajo encargo, siguiendo los tiempos de producción de la cerámica.
          </p>
          <Link
            href="/bajo-pedido"
            className="inline-flex items-center gap-2 border bg-oliva text-white border-carbon/30 px-6 py-3 text-[9px] sm:text-[10px] tracking-[0.25em] uppercase hover:bg-carbon hover:text-arena transition-all rounded-sm"
          >
            Ver piezas bajo pedido
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}