// src/context/OrderBagContext.tsx
"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { X, Plus, Minus, ShoppingBag, Trash2, Send } from "lucide-react";

const WHATSAPP_NUMBER = "50245200989";
// Interruptor temporal: pon en `true` cuando quieras reactivar el botón flotante y el drawer del carrito
const SHOW_BAG_UI = false;

export interface BagItem {
  _id: string;
  name: string;
  code?: string;
  price: number;
  imageUrl?: string;
  quantity: number;
}

interface OrderBagContextType {
  items: BagItem[];
  isOpen: boolean;
  openBag: () => void;
  closeBag: () => void;
  addItem: (product: Omit<BagItem, "quantity">, qty?: number) => void;
  updateQuantity: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
  clearBag: () => void;
  totalItems: number;
  totalPrice: number;
}

const OrderBagContext = createContext<OrderBagContextType | undefined>(
  undefined,
);

export function OrderBagProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<BagItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [notes, setNotes] = useState("");
  const [isMounted, setIsMounted] = useState(false);

  // Cargar desde localStorage al iniciar
  useEffect(() => {
    setIsMounted(true);
    try {
      const saved = localStorage.getItem("kahlu_order_bag");
      if (saved) setItems(JSON.parse(saved));
    } catch (e) {
      console.error("Error leyendo bolso:", e);
    }
  }, []);

  // Guardar en localStorage cuando cambie
  useEffect(() => {
    if (isMounted) {
      localStorage.setItem("kahlu_order_bag", JSON.stringify(items));
    }
  }, [items, isMounted]);

  const openBag = () => {
    if (SHOW_BAG_UI) setIsOpen(true);
  };
  const closeBag = () => setIsOpen(false);

  const addItem = (product: Omit<BagItem, "quantity">, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i._id === product._id);
      if (existing) {
        return prev.map((i) =>
          i._id === product._id ? { ...i, quantity: i.quantity + qty } : i,
        );
      }
      return [...prev, { ...product, quantity: qty }];
    });
    if (SHOW_BAG_UI) {
      setIsOpen(true);
    }
  };

  const updateQuantity = (id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item._id === id
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item._id !== id));
  };

  const clearBag = () => {
    setItems([]);
    setNotes("");
  };

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  const handleWhatsAppCheckout = () => {
    if (items.length === 0) return;

    const lines = items.map((item) => {
      const skuText = item.code ? ` (Ref: ${item.code})` : "";
      const subtotal = item.price * item.quantity;
      return `• *${item.quantity}x ${item.name}*${skuText} — Q${subtotal}`;
    });

    let message = `Hola Kahlu Cerámica, me gustaría solicitar las siguientes piezas bajo pedido:\n\n`;
    message += lines.join("\n");
    message += `\n\n*Total estimado:* Q${totalPrice}`;

    if (notes.trim()) {
      message += `\n*Notas / Detalles:* ${notes.trim()}`;
    }

    message += `\n\nQuedo atento(a) a la confirmación de disponibilidad y tiempos de quema.`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message,
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <OrderBagContext.Provider
      value={{
        items,
        isOpen: SHOW_BAG_UI && isOpen,
        openBag,
        closeBag,
        addItem,
        updateQuantity,
        removeItem,
        clearBag,
        totalItems,
        totalPrice,
      }}
    >
      {children}

      {/* Botón flotante para abrir el bolso (oculto mientras SHOW_BAG_UI sea false) */}
      {SHOW_BAG_UI && isMounted && totalItems > 0 && !isOpen && (
        <button
          onClick={openBag}
          aria-label="Ver mi carrito"
          className="fixed bottom-6 right-6 z-40 flex items-center gap-3 bg-carbon text-arena px-5 py-3.5 rounded-full shadow-lg hover:bg-carbon/90 transition-all border border-arcilla/20"
        >
          <ShoppingBag className="w-4 h-4 text-arena" />
          <span className="text-[10px] tracking-[0.2em] uppercase font-medium">
            Mi Carrito ({totalItems})
          </span>
        </button>
      )}

      {/* Overlay oscuro */}
      {SHOW_BAG_UI && isOpen && (
        <div
          onClick={closeBag}
          className="fixed inset-0 z-50 bg-carbon/40 backdrop-blur-xs transition-opacity"
        />
      )}

      {/* Drawer Lateral */}
      {SHOW_BAG_UI && (
        <aside
          className={`fixed top-0 right-0 z-50 h-full w-full max-w-md bg-arena text-carbon shadow-2xl border-l border-arcilla/20 flex flex-col justify-between transform transition-transform duration-300 ease-in-out ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Header del Drawer */}
          <div className="p-6 border-b border-arcilla/15 flex items-center justify-between bg-white">
            <div>
              <p className="text-[9px] tracking-[0.3em] uppercase text-carbon">
                Bajo Pedido
              </p>
              <h2 className="text-2xl font-serif italic text-carbon">
                Tu Carrito ({totalItems})
              </h2>
            </div>
            <button
              onClick={closeBag}
              className="p-2 text-carbon/70 hover:text-carbon transition-colors"
              aria-label="Cerrar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Lista de piezas */}
          <div className="flex-1 overflow-y-auto p-6 space-y-5">
            {items.length === 0 ? (
              <div className="text-center py-16">
                <ShoppingBag className="w-8 h-8 text-arcilla/50 mx-auto mb-3" />
                <p className="text-lg font-serif italic text-carbon mb-1">
                  Tu bolso de encargos está vacío
                </p>
                <p className="text-xs text-carbon/70 font-light">
                  Agrega los estilos que te gustaría cotizar o encargar.
                </p>
              </div>
            ) : (
              <>
                {items.map((item) => (
                  <div
                    key={item._id}
                    className="flex gap-4 bg-white/80 p-3.5 rounded-sm border border-arcilla/10"
                  >
                    <img
                      src={
                        item.imageUrl ||
                        "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=300&fit=crop"
                      }
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-xs bg-arena/30 shrink-0"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <h3 className="text-base font-serif italic text-carbon leading-tight">
                            {item.name}
                          </h3>
                          {item.code && (
                            <p className="text-[9px] font-mono uppercase text-arcilla mt-0.5">
                              Ref: {item.code}
                            </p>
                          )}
                        </div>
                        <button
                          onClick={() => removeItem(item._id)}
                          className="text-carbon/40 hover:text-rose-700 transition-colors p-1"
                          title="Eliminar pieza"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        {/* Selector de cantidad */}
                        <div className="inline-flex items-center border border-arcilla/25 rounded-xs bg-arena/30">
                          <button
                            onClick={() => updateQuantity(item._id, -1)}
                            className="p-1.5 text-carbon/70 hover:text-carbon"
                            aria-label="Restar"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 text-xs font-medium">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item._id, 1)}
                            className="p-1.5 text-carbon/70 hover:text-carbon"
                            aria-label="Sumar"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <p className="text-xs font-medium text-carbon">
                          Q{item.price * item.quantity}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Notas opcionales */}
                <div className="pt-2">
                  <label className="block text-[10px] tracking-[0.2em] uppercase text-carbon/80 mb-2">
                    Notas o personalización (opcional)
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ej. Me gustaría cotizar otros tamaños, etc."
                    className="w-full text-xs bg-white/90 border border-arcilla/20 rounded-sm p-3 text-carbon placeholder:text-carbon/40 focus:outline-none focus:border-carbon"
                  />
                </div>
              </>
            )}
          </div>

          {/* Footer del Drawer con total y botón de WhatsApp */}
          {items.length > 0 && (
            <div className="p-6 border-t border-arcilla/15 bg-white space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] tracking-[0.2em] uppercase text-carbon/70">
                    Total estimado
                  </span>
                  <span className="text-lg font-medium text-carbon">
                    Q{totalPrice}
                  </span>
                </div>
                <p className="text-[11px] text-carbon/60 font-light">
                  Tiempo estimado de producción: 8 a 14 semanas. Coordinaremos
                  anticipo y detalles por WhatsApp.
                </p>
              </div>

              <button
                onClick={handleWhatsAppCheckout}
                className="w-full flex items-center justify-center gap-2.5 bg-carbon text-arena py-3.5 px-6 text-[10px] tracking-[0.25em] uppercase hover:bg-carbon/90 transition-all rounded-sm shadow-sm cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                Enviar pedido por WhatsApp
              </button>
            </div>
          )}
        </aside>
      )}
    </OrderBagContext.Provider>
  );
}

export function useOrderBag() {
  const context = useContext(OrderBagContext);
  if (!context) {
    throw new Error("useOrderBag debe usarse dentro de OrderBagProvider");
  }
  return context;
}