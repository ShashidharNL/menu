// // components/MenuPage.tsx
// "use client";
// import React, { useEffect, useState } from "react";
// import CustomSidebar from "@/components/ui/CustomSidebar";
// import MenuGrid from "@/components/MenuGrid";
// import { CATEGORIES } from "@/components/data/categories";
// import Carusel from "@/components/Carusel";

// const sampleItems = [
//   // (same sampleItems as you provided)
//   {
//     id: "1",
//     title: "Veg Manchurian Dry",
//     price: "₹229",
//     category: "chinese",
//     tags: ["Tandoor", "Spicy", "Chinese"],
//     image: "/images/1.jpg",
//     veg: true,
//   },
//   {
//     id: "5",
//     title: "maggi",
//     price: "₹149",
//     category: "Chinese",
//     image: "/images/5.jpg",
//     veg: true,
//   },
//   {
//     id: "6",
//     title: "Gobi",
//     price: "₹59",
//     category: "Chinese",
//     image: "/images/6.jpg",
//     veg: true,
//   },
//   {
//     id: "7",
//     title: "Spring Roll (Veg)",
//     price: "₹38",
//     category: "Chinese",
//     image: "/images/7.jpg",
//     veg: true,
//   },
//   {
//     id: "8",
//     title: "Honey Chilli Potato",
//     price: "₹249",
//     category: "Chinese",
//     image: "/images/8.jpg",
//     veg: true,
//   },
//   {
//     id: "9",
//     title: "Spring Roll (Veg)",
//     price: "₹99",
//     category: "Chinese",
//     image: "/images/11.jpg",
//     veg: true,
//   },
//   {
//     id: "10",
//     title: "Honey Chilli Potato",
//     price: "₹89",
//     category: "Chinese",
//     image: "/images/3.jpg",
//     veg: true,
//     description: "A delicious blend of honey  potatoes.",
//   },

//   {
//     id: "11",
//     title: "Garlic Naan",
//     price: "₹89",
//     category: "breads",
//     image: "/images/3.jpg",
//     veg: true,
//   },
//   {
//     id: "12",
//     title: "Paneer Naan",
//     price: "₹89",
//     category: "breads",
//     image: "/images/3.jpg",
//     veg: true,
//   },
//   {
//     id: "13",
//     title: "Garlic Naan",
//     price: "₹89",
//     category: "breads",
//     image: "/images/4.jpg",
//     veg: true,
//   },

//   {
//     id: "14",
//     title: "Paneer Naan",
//     price: "₹89",
//     category: "breads",
//     image: "/images/4.jpg",
//     veg: true,
//   },

//   {
//     id: "15",
//     title: "Garlic Naan",
//     price: "₹89",
//     category: "breads",
//     image: "/images/5.jpg",
//     veg: true,
//   },
//   {
//     id: "16",
//     title: "Paneer Naan",
//     price: "₹89",
//     category: "breads",
//     image: "/images/6.jpg",
//     veg: true,
//   },

//   {
//     id: "17",
//     title: "Garlic Naan",
//     price: "₹89",
//     category: "breads",
//     image: "/images/7.jpg",
//     veg: false,
//   },
//   {
//     id: "18",
//     title: "Paneer Naan",
//     price: "₹89",
//     category: "breads",
//     image: "/images/8.jpg",
//     veg: true,
//   },

//   {
//     id: "19",
//     title: "Garlic Naan",
//     price: "₹89",
//     category: "breads",
//     image: "/images/9.jpg",
//     veg: true,
//   },
//   {
//     id: "20",
//     title: "Paneer Naan",
//     price: "₹89",
//     category: "breads",
//     image: "/images/10.jpg",
//     veg: true,
//   },

//   {
//     id: "21",
//     title: "Tomato Soup",
//     price: "₹99",
//     category: "soups",
//     image: "/images/1.jpg",
//     veg: true,
//   },
//   {
//     id: "22",
//     title: "Tomato Soup",
//     price: "₹99",
//     category: "soups",
//     image: "/images/1.jpg",
//     veg: true,
//   },
//   {
//     id: "23",
//     title: "Tomato Soup",
//     price: "₹99",
//     category: "soups",
//     image: "/images/1.jpg",
//     veg: true,
//   },

//   {
//     id: "24",
//     title: "Tomato Soup",
//     price: "₹99",
//     category: "soups",
//     image: "/images/1.jpg",
//     veg: true,
//   },

//   {
//     id: "25",
//     title: "Tomato Soup",
//     price: "₹99",
//     category: "soups",
//     image: "/images/1.jpg",
//     veg: true,
//   },
//   {
//     id: "26",
//     title: "Tomato Soup",
//     price: "₹99",
//     category: "soups",
//     image: "/images/1.jpg",
//     veg: true,
//   },

//   {
//     id: "27",
//     title: "Tomato Soup",
//     price: "₹99",
//     category: "soups",
//     image: "/images/1.jpg",
//     veg: true,
//   },
//   {
//     id: "28",
//     title: "Tomato Soup",
//     price: "₹99",
//     category: "soups",
//     image: "/images/1.jpg",
//     veg: true,
//   },

//   {
//     id: "29",
//     title: "Tomato Soup",
//     price: "₹99",
//     category: "soups",
//     image: "/images/1.jpg",
//     veg: true,
//   },
// ];

// export default function MenuPage() {
//   const [collapsed, setCollapsed] = useState(false);
//   const [activeId, setActiveId] = useState<string | null>(null);

//   // scroll offset for fixed sidebar/header
//   const SCROLL_OFFSET = 16; // px — adjust if you have a header

//   function handleNavigate(id: string) {
//     const el = document.getElementById(id);
//     if (!el) return;

//     const y = el.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;
//     window.scrollTo({ top: y, behavior: "smooth" });

//     el.setAttribute("tabindex", "-1");
//     el.focus();
//   }

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         const visible = entries
//           .filter((e) => e.isIntersecting)
//           .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
//         if (visible) {
//           setActiveId(visible.target.id);
//         }
//       },
//       {
//         root: null,
//         rootMargin: "-30% 0px -40% 0px",
//         threshold: [0, 0.1, 0.25, 0.5],
//       }
//     );

//     CATEGORIES.forEach((c) => {
//       const el = document.getElementById(c.id);
//       if (el) observer.observe(el);
//     });

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <CustomSidebar
//         collapsed={collapsed}
//         setCollapsed={setCollapsed}
//         onNavigate={handleNavigate}
//         activeId={activeId}
//       />

//       {/* IMPORTANT: main uses padding-left to make space for fixed sidebar.
//           Keep these values in sync with CustomSidebar's widths:
//             collapsed -> w-20  => md:pl-20
//             expanded  -> w-64  => md:pl-64
//       */}
//       <main
//         className={`transition-all duration-300 ${
//           collapsed ? "md:pl-20" : "md:pl-64"
//         }`}
//       >
//         {/* Put the carousel inside the padded main so it aligns with MenuGrid */}
//         <div className="px-6 pt-4 max-w-7xl mx-auto">
//           <Carusel />
//         </div>

//         {/* MenuGrid already has its own container/padding; keep below */}
//         <MenuGrid items={sampleItems} />
//       </main>
//     </div>
//   );
// }

// components/MenuPage.tsx
"use client";
import React, { useEffect, useState } from "react";
import CustomSidebar from "@/components/ui/CustomSidebar";
import MenuGrid from "@/components/MenuGrid";
import { CATEGORIES } from "@/components/data/categories";
import Carusel from "@/components/Carusel";
import type { CartItem } from "@/components/CartBar";

const sampleItems = [
  // Starters
  {
    id: "1",
    title: "Veg Manchurian Dry",
    price: "₹229",
    category: "starters",
    tags: ["Chinese", "Spicy"],
    image: "/images/1.jpg",
    veg: true,
    description: "Crispy vegetable balls tossed in spicy soy-garlic sauce.",
  },
  {
    id: "2",
    title: "Chicken Tikka",
    price: "₹349",
    category: "starters",
    tags: ["Tandoor", "Spicy"],
    image: "/images/2.jpg",
    veg: false,
    description: "Boneless chicken chunks marinated in yogurt and spices, roasted in tandoor.",
  },
  {
    id: "3",
    title: "Chilli Paneer",
    price: "₹279",
    category: "starters",
    tags: ["Chinese", "Popular"],
    image: "/images/3.jpg",
    veg: true,
    description: "Paneer cubes tossed with bell peppers and onions in a spicy chili sauce.",
  },
  {
    id: "4",
    title: "Fish Amritsari",
    price: "₹399",
    category: "starters",
    tags: ["Seafood", "Crispy"],
    image: "/images/4.jpg",
    veg: false,
    description: "Gram flour coated crispy fried fish pieces marinated with carom seeds and spices.",
  },

  // Soups
  {
    id: "5",
    title: "Tomato Dhaniya Shorba",
    price: "₹149",
    category: "soups",
    tags: ["Healthy"],
    image: "/images/5.jpg",
    veg: true,
    description: "Thin Indian tomato soup flavored with fresh coriander.",
  },
  {
    id: "6",
    title: "Hot & Sour Chicken Soup",
    price: "₹179",
    category: "soups",
    tags: ["Spicy", "Chinese"],
    image: "/images/6.jpg",
    veg: false,
    description: "Classic spicy and sour thick soup with minced chicken and vegetables.",
  },

  // Main Course
  {
    id: "7",
    title: "Paneer Butter Masala",
    price: "₹299",
    category: "north_indian",
    tags: ["Curry", "Mild"],
    image: "/images/7.jpg",
    veg: true,
    description: "Cottage cheese simmered in a rich, creamy tomato and cashew gravy.",
  },
  {
    id: "8",
    title: "Butter Chicken",
    price: "₹389",
    category: "north_indian",
    tags: ["Curry", "Popular", "Chef's Special"],
    image: "/images/8.jpg",
    veg: false,
    description: "Tandoori chicken pieces cooked in a smooth, buttery tomato gravy.",
  },
  {
    id: "9",
    title: "Dal Makhani",
    price: "₹249",
    category: "north_indian",
    tags: ["Comfort Food", "Curry"],
    image: "/images/10.jpg",
    veg: true,
    description: "Whole black lentils slow-cooked overnight with butter and cream.",
  },
  {
    id: "10",
    title: "Mutton Rogan Josh",
    price: "₹449",
    category: "north_indian",
    tags: ["Spicy", "Curry"],
    image: "/images/11.jpg",
    veg: false,
    description: "Tender mutton pieces cooked in traditional Kashmiri style red gravy.",
  },

  // Breads
  {
    id: "11",
    title: "Butter Naan",
    price: "₹60",
    category: "breads",
    tags: ["Tandoor"],
    image: "/images/test.jpg",
    veg: true,
  },
  {
    id: "12",
    title: "Garlic Naan",
    price: "₹75",
    category: "breads",
    tags: ["Tandoor"],
    image: "/images/1.jpg",
    veg: true,
  },
  {
    id: "13",
    title: "Keema Naan",
    price: "₹150",
    category: "breads",
    tags: ["Tandoor", "Non-veg"],
    image: "/images/2.jpg",
    veg: false,
    description: "Naan stuffed with spiced minced mutton.",
  },

  // Biryanis & Rice
  {
    id: "14",
    title: "Hyderabadi Chicken Dum Biryani",
    price: "₹349",
    category: "biryanis",
    tags: ["Spicy", "Popular"],
    image: "/images/3.jpg",
    veg: false,
    description: "Aromatic basmati rice cooked with marinated chicken and authentic spices on dum.",
  },
  {
    id: "15",
    title: "Veg Dum Biryani",
    price: "₹279",
    category: "biryanis",
    tags: ["Mild"],
    image: "/images/4.jpg",
    veg: true,
    description: "Mixed vegetables and basmati rice slow-cooked with aromatic spices.",
  },
  {
    id: "16",
    title: "Mutton Biryani",
    price: "₹429",
    category: "biryanis",
    tags: ["Spicy"],
    image: "/images/5.jpg",
    veg: false,
    description: "Flavorful basmati rice cooked with succulent pieces of mutton.",
  },

  // Chinese Main
  {
    id: "17",
    title: "Hakka Noodles (Veg)",
    price: "₹199",
    category: "noodles",
    tags: ["Chinese"],
    image: "/images/6.jpg",
    veg: true,
  },
  {
    id: "18",
    title: "Chicken Fried Rice",
    price: "₹249",
    category: "rice",
    tags: ["Chinese"],
    image: "/images/7.jpg",
    veg: false,
  },

  // Desserts & Beverages
  {
    id: "19",
    title: "Gulab Jamun",
    price: "₹99",
    category: "desserts",
    tags: ["Sweet"],
    image: "/images/8.jpg",
    veg: true,
    description: "Soft, deep-fried milk solid dumplings soaked in sugar syrup.",
  },
  {
    id: "20",
    title: "Sweet Lassi",
    price: "₹110",
    category: "cold_beverages",
    tags: ["Refreshing"],
    image: "/images/10.jpg",
    veg: true,
    description: "Traditional sweet yogurt-based drink.",
  },
];


type MenuPageProps = {
  searchQuery?: string;
  vegOnly?: boolean;
  cart?: Record<string, CartItem>;
  onAddToCart?: (item: Omit<CartItem, "quantity">) => void;
  onUpdateQty?: (id: string, delta: number) => void;
};

export default function MenuPage({
  searchQuery = "",
  vegOnly = false,
  cart = {},
  onAddToCart = () => {},
  onUpdateQty = () => {},
}: MenuPageProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  function handleNavigate(id: string) {
    const el = document.getElementById(id);
    if (!el) return;

    // Slightly bigger offset on very small screens so heading is visible
    const isSmallScreen = window.innerWidth < 640; // < sm
    const SCROLL_OFFSET = isSmallScreen ? 80 : 16;

    const y = el.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;
    window.scrollTo({ top: y, behavior: "smooth" });

    el.setAttribute("tabindex", "-1");
    el.focus();
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          setActiveId(visible.target.id);
        }
      },
      {
        root: null,
        rootMargin: "-30% 0px -40% 0px",
        threshold: [0, 0.1, 0.25, 0.5],
      }
    );

    CATEGORIES.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // 1. Filter by search query
  const query = searchQuery.trim().toLowerCase();
  const searchFiltered = query
    ? sampleItems.filter((item) => {
        const inTitle = item.title.toLowerCase().includes(query);
        const inCategory = (item.category ?? "").toLowerCase().includes(query);
        const inDesc = (item.description ?? "").toLowerCase().includes(query);
        const inTags = ((item as any).tags ?? []).some((t: string) =>
          t.toLowerCase().includes(query)
        );
        return inTitle || inCategory || inDesc || inTags;
      })
    : sampleItems;

  // 2. Filter by veg-only toggle
  const filteredItems = vegOnly
    ? searchFiltered.filter((item) => item.veg === true)
    : searchFiltered;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar handles its own responsive behaviour */}
      <CustomSidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        onNavigate={handleNavigate}
        activeId={activeId}
      />

      {/* Main content shifts right only on md+ to make space for fixed sidebar */}
      <main
        className={`transition-all duration-300 ease-in-out ${
          collapsed ? "md:pl-20" : "md:pl-64"
        } pt-2 sm:pt-4`}
      >
        {/* Carousel — hide when searching or veg-only is active */}
        {!query && !vegOnly && (
          <div className="px-3 sm:px-4 md:px-6 lg:px-8 max-w-7xl mx-auto mb-3 sm:mb-4 md:mb-6">
            <Carusel />
          </div>
        )}

        {/* Active-filter banner (search or veg-only) */}
        {(query || vegOnly) && (
          <div className="px-3 sm:px-4 md:px-6 lg:px-8 max-w-7xl mx-auto mb-2 pt-4 flex flex-wrap items-center gap-2">
            {/* Veg only badge */}
            {vegOnly && (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-green-50 text-green-700 border border-green-200">
                <svg width="10" height="10" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="3" fill="#2bb24c" />
                  <circle cx="12" cy="12" r="4" fill="white" />
                </svg>
                Veg only
              </span>
            )}
            {/* Search result count */}
            {query && (
              <p className="text-sm text-gray-500">
                {filteredItems.length === 0 ? (
                  <>No results for <strong>&ldquo;{searchQuery}&rdquo;</strong>{vegOnly ? " (veg only)" : ""}</>
                ) : (
                  <>
                    Showing <strong>{filteredItems.length}</strong> result
                    {filteredItems.length !== 1 ? "s" : ""} for{" "}
                    <strong>&ldquo;{searchQuery}&rdquo;</strong>
                    {vegOnly ? " (veg only)" : ""}
                  </>
                )}
              </p>
            )}
            {/* Veg-only count when no search */}
            {!query && vegOnly && (
              <p className="text-sm text-gray-500">
                Showing <strong>{filteredItems.length}</strong> veg item{filteredItems.length !== 1 ? "s" : ""}
              </p>
            )}
          </div>
        )}

        {/* MenuGrid has its own responsive container */}
        <MenuGrid
          items={filteredItems}
          cart={cart}
          onAddToCart={onAddToCart}
          onUpdateQty={onUpdateQty}
        />
      </main>
    </div>
  );
}
