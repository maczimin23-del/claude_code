"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { pricingConfig } from "@/config/pricing";
import { calculateCart } from "@/lib/calculate";
import { useCart } from "@/lib/cart";
import { staggerContainer } from "@/lib/motion";
import { Header } from "@/components/Header";
import { FurnitureCard } from "@/components/FurnitureCard";
import { CartBar } from "@/components/CartBar";

export default function HomePage() {
  const { items, addItem } = useCart();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const breakdown = useMemo(() => calculateCart(items, pricingConfig), [items]);

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-1 flex-col">
      <Header />
      <motion.main
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="flex-1 space-y-3 px-4 pt-5 pb-4"
      >
        {pricingConfig.furnitureTypes.map((furnitureType) => (
          <FurnitureCard
            key={furnitureType.id}
            furnitureType={furnitureType}
            expanded={expandedId === furnitureType.id}
            onToggleExpand={() => setExpandedId((cur) => (cur === furnitureType.id ? null : furnitureType.id))}
            onAdd={addItem}
          />
        ))}
      </motion.main>
      <CartBar breakdown={breakdown} currency={pricingConfig.currency} />
    </div>
  );
}
