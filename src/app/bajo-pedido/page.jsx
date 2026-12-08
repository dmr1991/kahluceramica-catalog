// src/app/bajo-pedido/page.jsx
import Link from "next/link";
import { unstable_noStore as noStore } from "next/cache";
import {
  ArrowLeft,
  Sparkles,
  Clock,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";
import { getMadeToOrderProducts } from "@/sanity/lib/queries";

export const dynamic = "force-dynamic";

export default async function MadeToOrderPage() {
  noStore();
  const products = await getMadeToOrderProducts();

  return (
    <div className="w-full max-w-[100vw] bg-arena text-carbon flex flex-col justify-between overflow-x-hidden">
      <div className="w-full flex flex-col items-center">
        {/* Cabecera */}
        <section className="w-full pt-28 pb-8 sm:pt-36 md:pt-40 md:pb-12">
          <div className="max-w-6xl w-full mx-auto px-4 sm:px-6">
            <div className="flex justify-start mb-6">
              <Link
                href="/catalog"
                className="inline-flex items-center gap-2 text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-carbon/60 hover:text-carbon transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Volver al catálogo
              </Link>
            </div>

            <div className="border-b border-arcilla/15 pb-8">
              <p className="text-[10px] sm:text-[10px] tracking-[0.3em] uppercase text-carbon mb-3">
                Producción artesanal por encargo
              </p>
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif italic text-carbon mb-4">
                Bajo Pedido
              </h1>
              <p className="text-xs sm:text-sm md:text-base text-carbon/70 font-light max-w-2xl leading-relaxed">
                Piezas modeladas a mano de la colección de Kahlu Cerámica.
                Explora los estilos disponibles por encargo y escríbenos para
                consultar disponibilidad y tiempos.
              </p>
            </div>
          </div>
        </section>

        {/* Galería de Estilos en formato Portrait */}
        <section className="w-full pb-16">
          <div className="max-w-6xl w-full mx-auto px-4 sm:px-6">
            {products && products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
                {products.map((item) => (
                  <article
                    key={item._id}
                    className="group flex flex-col justify-between overflow-hidden rounded-sm bg-white/80 border border-arcilla/15 shadow-xs"
                  >
                    <div>
                      {/* Imagen con proporción vertical (portrait) */}
                      <Link
                        href={`/product/${item._id}`}
                        className="block aspect-[3/4] w-full overflow-hidden relative bg-stone-100"
                      >
                        <img
                          src={
                            item.imageUrl ||
                            "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=900&fit=crop"
                          }
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-[9px] tracking-widest uppercase px-2.5 py-1 text-carbon border border-stone-200/60 shadow-xs">
                          Bajo pedido
                        </span>
                      </Link>

                      {/* Bloque inferior con los textos */}
                      <div className="p-5">
                        <Link href={`/product/${item._id}`}>
                          <h3
                            className="text-xl font-light text-stone-800 mb-1 hover:text-arcilla transition-colors"
                            style={{
                              fontFamily: "'Cormorant Garamond', serif",
                            }}
                          >
                            {item.name}
                          </h3>
                        </Link>
                        {item.onSale && item.salePrice ? (
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-medium text-rose-700">
                              Q{item.salePrice}
                            </p>
                            <p className="text-xs text-stone-400 line-through font-light">
                              Q{item.price}
                            </p>
                          </div>
                        ) : (
                          <p className="text-sm font-medium text-stone-700">
                            Q{item.price}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Enlace de detalles en la parte baja */}
                    <div className="px-5 py-4 border-t border-stone-200/50 flex items-center justify-between bg-white/50">
                      <Link
                        href={`/product/${item._id}`}
                        className="text-[9px] tracking-[0.2em] uppercase text-carbon/60 hover:text-carbon transition-colors"
                      >
                        Ver detalles +
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white/60 rounded-sm border border-arcilla/10 max-w-xl mx-auto px-6">
                <h3 className="text-xl font-serif italic mb-2">
                  Pedidos temporalmente cerrados
                </h3>
                <p className="text-xs text-carbon/70 font-light mb-6 leading-relaxed">
                  Actualmente el cupo de producción está completo. Escríbenos
                  por WhatsApp para unirte a la lista de espera.
                </p>
                <a
                  href="https://wa.me/50245200989?text=Hola%20Kahlu%20Cer%C3%A1mica%2C%20me%20gustar%C3%ADa%20unirme%20a%20la%20lista%20de%20espera%20para%20piezas%20bajo%20pedido."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-carbon/20 px-6 py-3 text-[9px] tracking-[0.25em] uppercase hover:bg-white/40 transition-all rounded-sm text-carbon"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Unirme a la lista de espera
                </a>
              </div>
            )}
          </div>
        </section>

        {/* Tiempos y Proceso */}
        <section className="w-full border-t border-arcilla/15 bg-white py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <p className="text-[12px] tracking-[0.3em] uppercase text-terracota mb-2">
                Información importante
              </p>
              <h2 className="text-2xl sm:text-3xl font-serif italic text-carbon">
                Sobre el proceso y los tiempos del barro
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
              <div className="flex flex-col items-center gap-2">
                <Sparkles className="w-4 h-4 text-arcilla mb-1" />
                <p className="text-[11px] tracking-widest uppercase font-medium">
                  100% Hecho a Mano
                </p>
                <p className="text-xs text-carbon/70 font-light max-w-xs leading-relaxed">
                  Piezas realizadas a mano utilizando distintas técnicas de
                  modelado. Cada una lleva alma y detalles únicos.
                </p>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Clock className="w-4 h-4 text-arcilla mb-1" />
                <p className="text-[11px] tracking-widest uppercase font-medium">
                  Tiempos del Barro
                </p>
                <p className="text-xs text-carbon/70 font-light max-w-xs leading-relaxed">
                  Tiempo estimado de 8 a 14 semanas para modelado, secado,
                  esmaltado y quemas en horno. Sujeto a ciclos de quema.
                </p>
              </div>
              <div className="flex flex-col items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-arcilla mb-1" />
                <p className="text-[11px] tracking-widest uppercase font-medium">
                  Coordinación directa
                </p>
                <p className="text-xs text-carbon/90 font-light max-w-xs leading-relaxed">
                  Escríbenos desde el detalle de cada pieza para coordinar
                  disponibilidad, anticipo y tiempos de entrega.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}