"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { X, Minus, Plus, MessageCircle, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../context/cart-context";

const WHATSAPP_NUMBER = "917678400336";
const CUSTOMER_STORAGE_KEY = "panjabi-cult-customer";

interface CustomerDetails {
  name: string;
  phone: string;
}

function buildWhatsAppMessage(
  items: ReturnType<typeof useCart>["items"],
  total: number,
  customer: CustomerDetails
) {
  const lines = items.map(
    (i) => `• ${i.title} | Size: ${i.size} | Qty: ${i.quantity} | ₹${(i.price * i.quantity).toLocaleString("en-IN")} | SKU: ${i.sku}`
  );
  const message = [
    "🖤 PANJABI CULT — NEW ORDER",
    "",
    `Customer: ${customer.name}`,
    `Phone: ${customer.phone}`,
    "",
    ...lines,
    "",
    `TOTAL: ₹${total.toLocaleString("en-IN")}`,
    "",
    "Please confirm availability and share payment details.",
  ].join("\n");
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** One-time modal shown only when customer details are not yet saved */
function CustomerModal({
  onSave,
  onClose,
}: {
  onSave: (details: CustomerDetails) => void;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const isValid = name.trim().length > 0 && phone.trim().length >= 10;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[300] flex items-end sm:items-center justify-center bg-black/70 px-4"
    >
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 32 }}
        className="w-full max-w-sm bg-concrete-dark border-2 border-concrete-light p-6"
      >
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="font-oswald text-xl text-off-white uppercase tracking-wide">One-time setup</h3>
            <p className="font-inter text-xs text-concrete-gray uppercase tracking-widest mt-1">
              Saved for all future orders
            </p>
          </div>
          <button onClick={onClose} className="text-concrete-gray hover:text-off-white transition-colors cursor-pointer">
            <X size={18} />
          </button>
        </div>

        <div className="space-y-3 mb-6">
          <input
            autoFocus
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-concrete-light border border-concrete-light text-off-white font-inter text-sm px-4 py-3 placeholder:text-concrete-gray/50 focus:outline-none focus:border-acid-green transition-colors"
          />
          <input
            type="tel"
            placeholder="Phone Number (10 digits)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full bg-concrete-light border border-concrete-light text-off-white font-inter text-sm px-4 py-3 placeholder:text-concrete-gray/50 focus:outline-none focus:border-acid-green transition-colors"
          />
        </div>

        <button
          disabled={!isValid}
          onClick={() => onSave({ name: name.trim(), phone: phone.trim() })}
          className="w-full bg-acid-green text-concrete-dark font-oswald text-lg uppercase tracking-wider py-4 hover:bg-off-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          Save &amp; Place Order
        </button>
      </motion.div>
    </motion.div>
  );
}

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, totalItems, totalPrice } = useCart();
  const [customer, setCustomer] = useState<CustomerDetails | null>(null);
  const [showModal, setShowModal] = useState(false);

  // Hydrate saved customer from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(CUSTOMER_STORAGE_KEY);
      if (stored) setCustomer(JSON.parse(stored));
    } catch {}
  }, []);

  function saveCustomer(details: CustomerDetails) {
    localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify(details));
    setCustomer(details);
    setShowModal(false);
    // Open WhatsApp immediately after saving
    window.open(buildWhatsAppMessage(items, totalPrice, details), "_blank");
  }

  function handleOrderClick() {
    if (customer) {
      window.open(buildWhatsAppMessage(items, totalPrice, customer), "_blank");
    } else {
      setShowModal(true);
    }
  }

  function clearCustomer() {
    localStorage.removeItem(CUSTOMER_STORAGE_KEY);
    setCustomer(null);
  }

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/60 z-[150]"
              onClick={closeCart}
            />

            {/* Drawer */}
            <motion.div
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 35 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-concrete-dark border-l-2 border-concrete-light z-[200] flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-6 border-b border-concrete-light shrink-0">
                <div>
                  <h2 className="font-oswald text-2xl text-off-white uppercase tracking-wide">Your Vault</h2>
                  <p className="font-inter text-xs text-concrete-gray uppercase tracking-widest font-bold mt-0.5">
                    {totalItems} {totalItems === 1 ? "Piece" : "Pieces"}
                  </p>
                </div>
                <button
                  onClick={closeCart}
                  className="p-2 text-concrete-gray hover:text-off-white transition-colors cursor-pointer"
                  aria-label="Close cart"
                >
                  <X size={22} />
                </button>
              </div>

              {/* Items */}
              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 min-h-0">
                {items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center text-concrete-gray space-y-4">
                    <ShoppingBag size={48} strokeWidth={1} />
                    <p className="font-oswald text-2xl uppercase">The vault is empty.</p>
                    <p className="font-inter text-xs uppercase tracking-widest">Add pieces from the drops.</p>
                  </div>
                ) : (
                  items.map((item) => (
                    <div key={`${item.productId}-${item.size}`} className="flex gap-4 border-b border-concrete-light pb-6">
                      <div className="relative w-20 h-28 shrink-0 bg-concrete-light overflow-hidden">
                        <Image src={item.imageSrc} alt={item.title} fill sizes="80px" className="object-cover" />
                      </div>
                      <div className="flex flex-col flex-1 min-w-0">
                        <h3 className="font-oswald text-lg text-off-white uppercase leading-tight">{item.title}</h3>
                        <p className="font-inter text-xs text-concrete-gray uppercase tracking-widest font-bold mt-1">
                          Size: {item.size}
                        </p>
                        <p className="font-inter text-sm font-bold text-off-white mt-1">
                          ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                        </p>
                        <div className="flex items-center justify-between mt-auto pt-3">
                          <div className="flex items-center border border-concrete-light">
                            <button
                              onClick={() => updateQuantity(item.productId, item.size, -1)}
                              className="px-3 py-1.5 text-concrete-gray hover:text-off-white hover:bg-concrete-light transition-colors cursor-pointer"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="px-3 font-inter text-sm font-bold text-off-white">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.productId, item.size, 1)}
                              className="px-3 py-1.5 text-concrete-gray hover:text-off-white hover:bg-concrete-light transition-colors cursor-pointer"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <button
                            onClick={() => removeItem(item.productId, item.size)}
                            className="font-inter text-xs text-concrete-gray/60 hover:text-blood-red transition-colors uppercase tracking-widest cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              {items.length > 0 && (
                <div className="px-6 py-5 border-t border-concrete-light space-y-3 shrink-0">
                  <div className="flex justify-between items-center">
                    <span className="font-inter text-xs uppercase tracking-widest font-bold text-concrete-gray">Subtotal</span>
                    <span className="font-oswald text-2xl text-off-white">₹{totalPrice.toLocaleString("en-IN")}</span>
                  </div>

                  {/* Saved customer indicator */}
                  {customer && (
                    <div className="flex items-center justify-between py-1">
                      <p className="font-inter text-xs text-concrete-gray tracking-wide">
                        Ordering as <span className="text-off-white font-bold">{customer.name}</span>
                      </p>
                      <button
                        onClick={clearCustomer}
                        className="font-inter text-[10px] uppercase tracking-widest text-concrete-gray/60 hover:text-blood-red transition-colors cursor-pointer"
                      >
                        Edit
                      </button>
                    </div>
                  )}

                  <button
                    onClick={handleOrderClick}
                    className="flex items-center justify-center gap-3 w-full bg-acid-green text-concrete-dark font-oswald text-lg uppercase tracking-wider py-4 hover:bg-off-white transition-colors cursor-pointer"
                  >
                    <MessageCircle size={18} />
                    Order via WhatsApp
                  </button>
                  <button
                    onClick={closeCart}
                    className="w-full border-2 border-concrete-light text-concrete-gray font-oswald text-lg uppercase tracking-wider py-4 hover:border-off-white hover:text-off-white transition-colors cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* One-time customer modal — rendered outside drawer so it sits above everything */}
      <AnimatePresence>
        {showModal && (
          <CustomerModal
            onSave={saveCustomer}
            onClose={() => setShowModal(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
