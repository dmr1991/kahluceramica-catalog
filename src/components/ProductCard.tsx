"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ProductCard = ({ product }: { product: any }) => {
  const pathname = usePathname();
  const isMadeToOrderRoute = pathname?.includes("/bajo-pedido");

  // Regla 100% automática:
  // - En /bajo-pedido se muestra siempre si la pieza es por encargo.
  // - En cualquier otra página (catálogo general), solo se muestra si NO tiene stock físico.
  const showMadeToOrderBadge =
    product.isMadeToOrder && (isMadeToOrderRoute || !product.stock || product.stock <= 0);

  return (
    <Link
      href={`/product/${product._id}`}
      className="group flex flex-col overflow-hidden rounded-sm bg-white/80 backdrop-blur-xs border border-arcilla/15 shadow-xs transition-all"
    >
      <div className="aspect-[3/4] w-full overflow-hidden bg-stone-100 relative">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />

        {/* Badge automático según la ruta y el stock */}
        {showMadeToOrderBadge && (
          <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-[9px] tracking-widest uppercase px-2.5 py-1 text-carbon border border-stone-200/60 shadow-xs">
            Bajo pedido
          </span>
        )}
      </div>

      {/* Área inferior limpia con fondo suave detrás del texto */}
      <div className="p-4 sm:p-5 bg-white/80 backdrop-blur-xs flex-1 flex flex-col justify-between space-y-2">
        <div>
          {product.category && (
            <p className="text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-stone-400 mb-1">
              {product.category}
            </p>
          )}

          <h3
            className="text-lg sm:text-xl font-light text-stone-800 group-hover:text-arcilla transition-colors"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {product.name}
          </h3>
        </div>

        {/* Lógica de precios en Quetzales */}
        <div className="flex items-center gap-2 pt-1">
          {product.onSale ? (
            <>
              <p className="text-sm font-medium text-rose-700">
                Q{product.salePrice}
              </p>
              <p className="text-xs text-stone-400 line-through font-light">
                Q{product.price}
              </p>
            </>
          ) : (
            <p className="text-sm text-stone-700 font-medium">
              Q{product.price}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;