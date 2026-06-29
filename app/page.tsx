// // app/page.tsx
// "use client";

// import React from "react";
// import CustomSidebar from "@/components/ui/CustomSidebar11";
// import Carusel from "@/components/Carusel";
// import IntegrationsSection from "@/components/integrations-1";
// import MenuGrid from "@/components/MenuGrid11";
// import MenuPage from "@/components/MenuPage";
// export default function Home() {
//   // collapsed controls sidebar width: expanded -> w-64 (md:ml-64), collapsed -> w-20 (md:ml-20)
//   const [collapsed, setCollapsed] = React.useState(false);

//   // if you want to hide sidebar on certain pages, set this to false
//   const showSidebar = true;

//   // apply left margin only when sidebar is visible so UI doesn't look collapsed when sidebar is absent
//   const sidebarMarginClass = showSidebar
//     ? collapsed
//       ? "md:ml-20"
//       : "md:ml-64"
//     : "";

//   return (
//     <>
//       {showSidebar && (
//         <CustomSidebar collapsed={collapsed} setCollapsed={setCollapsed} />
//       )}

//       <div
//         className={`min-h-screen transition-all duration-300 ease-in-out ${sidebarMarginClass} ml-0`}
//       >
//         <main className="px-6 py-12 max-w-7xl mx-auto">
//           <Carusel />
//           <MenuGrid />
//         </main>
//       </div>
//     </>
//   );
// }

"use client";

import React from "react";
import MenuPage from "@/components/MenuPage";
import Navbar from "@/components/Navbar";
import CartBar, { type CartItem } from "@/components/CartBar";
import CartDrawer from "@/components/CartDrawer";

export default function Home() {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [vegOnly, setVegOnly] = React.useState(false);
  const [cart, setCart] = React.useState<Record<string, CartItem>>({});
  const [cartOpen, setCartOpen] = React.useState(false);

  function addToCart(item: Omit<CartItem, "quantity">) {
    setCart((prev) => {
      const existing = prev[item.id];
      return {
        ...prev,
        [item.id]: {
          ...item,
          quantity: existing ? existing.quantity + 1 : 1,
        },
      };
    });
  }

  function updateQty(id: string, delta: number) {
    setCart((prev) => {
      const existing = prev[id];
      if (!existing) return prev;
      const newQty = existing.quantity + delta;
      if (newQty <= 0) {
        // Remove from cart
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: { ...existing, quantity: newQty } };
    });
  }

  function removeFromCart(id: string) {
    setCart((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }

  return (
    <div>
      <Navbar
        searchQuery={searchQuery}
        onSearch={setSearchQuery}
        vegOnly={vegOnly}
        onVegToggle={() => setVegOnly((v) => !v)}
      />
      <MenuPage
        searchQuery={searchQuery}
        vegOnly={vegOnly}
        cart={cart}
        onAddToCart={addToCart}
        onUpdateQty={updateQty}
      />

      {/* Floating cart bar — appears when cart has items */}
      <CartBar cart={cart} onViewCart={() => setCartOpen(true)} />

      {/* Slide-in cart drawer */}
      <CartDrawer
        open={cartOpen}
        cart={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateQty}
        onRemove={removeFromCart}
      />
    </div>
  );
}

