// src/components/AddToOrderButton.tsx
"use client";

import { useState } from "react";
import { Plus, Minus, ShoppingBag } from "lucide-react";
import { useOrderBag } from "@/context/OrderBagContext";

export default function AddToOrderButton({ product }: { product: any }) {
  const [qty, setQty] = useState(1);
  const { addItem } = useOrderBag();

  const handleAdd = () => {
    addItem(
      {
        _id: product._id,
        name: product.name,
        code: product.code,
        price: product.salePrice || product.price,
        imageUrl: product.imageUrl,
      },
      qty
    );
    setQty(1);
  };

  return (
    <div className="flex items-center gap-2.5">
      {/* Selector rápido de cantidad */}
      <div className="inline-flex items-center border border-arcilla/25 rounded-xs bg-arena/20">
        <button
          type="button"
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          className="px-2 py-2 text-carbon/70 hover:text-carbon transition-colors"
          aria-label="Disminuir cantidad"
        >
          <Minus className="w-3 h-3" />
        </button>
        <span className="px-2.5 text-xs font-medium text-carbon">{qty}</span>
        <button
          type="button"
          onClick={() => setQty((q) => q + 1)}
          className="px-2 py-2 text-carbon/70 hover:text-carbon transition-colors"
          aria-label="Aumentar cantidad"
        >
          <Plus className="w-3 h-3" />
        </button>
      </div>

      {/* Botón agregar */}
      <button
        type="button"
        onClick={handleAdd}
        className="inline-flex items-center gap-2 bg-carbon text-arena px-4 py-2.5 text-[9px] tracking-[0.2em] uppercase hover:bg-carbon/90 transition-all rounded-xs cursor-pointer"
      >
        <ShoppingBag className="w-3 h-3" />
        Agregar
      </button>
    </div>
  );
}