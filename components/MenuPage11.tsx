"use client";

import React, { useEffect, useRef, useState } from "react";

// Tailwind + shadcn/ui buttons/cards assumed available
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// --- data types + sample data ---

type MenuItem = {
  id: string;
  title: string;
  price?: string;
  description?: string;
  category?: string;
  image?: string;
  veg?: boolean;
};

const sampleMenu: MenuItem[] = [
  {
    id: "1",
    title: "Veg Manchurian Dry",
    price: "₹229",
    category: "chinese",
    image: "/images/1.jpg",
    veg: true,
  },
  {
    id: "2",
    title: "Veg Manchurian Gravy",
    price: "₹229",
    category: "chinese",
    image: "/images/2.jpg",
    veg: true,
  },
  {
    id: "3",
    title: "Spring Roll (Veg)",
    price: "₹249",
    category: "chinese",
    image: "/images/3.jpg",
    veg: true,
  },

  {
    id: "11",
    title: "Garlic Naan",
    price: "₹89",
    category: "breads",
    image: "/images/11.jpg",
    veg: true,
  },
  {
    id: "12",
    title: "Butter Naan",
    price: "₹79",
    category: "breads",
    image: "/images/12.jpg",
    veg: true,
  },

  {
    id: "21",
    title: "Tomato Soup",
    price: "₹99",
    category: "soups",
    image: "/images/21.jpg",
    veg: true,
  },
  {
    id: "22",
    title: "Hot & Sour Soup",
    price: "₹109",
    category: "soups",
    image: "/images/22.jpg",
    veg: true,
  },
];

const CATEGORIES = [
  { id: "starters", title: "Starters" },
  { id: "soups", title: "Soups" },
  { id: "breads", title: "Breads" },
  { id: "chinese", title: "Chinese" },
  { id: "drinks", title: "Drinks" },
];

// --- utility: group items by category ---
function groupByCategory(items: MenuItem[]) {
  const map = new Map<string, MenuItem[]>();
  for (const it of items) {
    const key = it.category || "misc";
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(it);
  }
  return map;
}

// --- Sidebar component ---
function CustomSidebar({
  collapsed,
  onNavigate,
  activeId,
  setCollapsed,
}: {
  collapsed: boolean;
  onNavigate: (id: string) => void;
  activeId: string | null;
  setCollapsed: (v: boolean) => void;
}) {
  // mobile state
  const [mobileOpen, setMobileOpen] = useState(false);

  // close mobile when navigating
  function handleNav(id: string) {
    onNavigate(id);
    setMobileOpen(false);
    // if desktop collapsed toggle nothing; caller may handle
  }

  return (
    <>
      <aside
        className={`fixed top-0 left-0 z-40 h-screen border-r border-gray-200 bg-white/80 backdrop-blur transition-all duration-300 ease-in-out ${
          collapsed ? "w-20" : "w-64"
        } hidden md:flex flex-col`}
      >
        <div className="p-4 pt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-gradient-to-br from-indigo-500 to-pink-500 text-white font-bold">
                M
              </div>
              <div className={`${collapsed ? "hidden" : "block"}`}>
                <div className="text-lg font-semibold">Menu</div>
                <div className="text-xs text-gray-500">v1.0</div>
              </div>
            </div>
            <button
              className="rounded-full p-1 hover:bg-gray-100"
              onClick={() => setCollapsed(!collapsed)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-gray-600"
              >
                {collapsed ? <path d="M5 12h14" /> : <path d="M5 12h14" />}
              </svg>
            </button>
          </div>
        </div>

        <nav className="mt-4 flex-1 overflow-y-auto px-2 py-2">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => handleNav(c.id)}
              className={`group w-full text-left rounded-md px-3 py-2 text-sm transition-colors flex items-center gap-3 ${
                activeId === c.id
                  ? "bg-indigo-50 text-indigo-700"
                  : "hover:bg-gray-50"
              } ${collapsed ? "justify-center" : "justify-start"}`}
            >
              <span className={`${collapsed ? "hidden" : "block"}`}>
                {c.title}
              </span>
              {collapsed && <span className="text-xs">{c.title[0]}</span>}
            </button>
          ))}
        </nav>
      </aside>

      {/* mobile */}
      <div className="md:hidden">
        <button
          className="fixed left-4 top-4 z-50 inline-flex items-center justify-center rounded-md bg-white p-2 shadow-sm"
          aria-label="Open menu"
          onClick={() => setMobileOpen(true)}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>

        <div
          className={`fixed inset-0 z-40 bg-black/40 transition-opacity ${
            mobileOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
          onClick={() => setMobileOpen(false)}
        />

        <div
          className={`fixed inset-y-0 left-0 z-50 w-72 transform bg-white shadow-lg transition-transform duration-300 ease-in-out ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          role="dialog"
          aria-modal="true"
        >
          <div className="p-4 overflow-y-auto h-[calc(100vh-40px)]">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                onClick={() => {
                  handleNav(c.id);
                }}
                className="flex w-full items-start gap-3 rounded-md px-3 py-3 hover:bg-gray-50"
              >
                <div>
                  <div className="text-sm font-medium">{c.title}</div>
                  <div className="text-xs text-gray-400">Quick link</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

// --- Menu section card ---
function MenuItemCard({ item }: { item: MenuItem }) {
  return (
    <Card className="p-4">
      <div className="flex items-start gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-start gap-3">
            {item.veg && (
              <span
                className="mt-0.5 inline-flex h-3.5 w-3.5 items-center justify-center rounded-sm border border-green-600 bg-white text-green-600"
                title="Vegetarian"
              >
                <span className="sr-only">Veg</span>
                <span style={{ fontSize: 10 }}>●</span>
              </span>
            )}
            <h4 className="text-md font-semibold leading-tight">
              {item.title}
            </h4>
          </div>

          {item.price && (
            <div className="mt-2 text-sm text-muted-foreground">
              {item.price}
            </div>
          )}

          {item.description && (
            <p className="mt-2 text-sm text-muted-foreground line-clamp-3">
              {item.description}
            </p>
          )}
        </div>

        <div className="w-[110px] flex-shrink-0">
          <div className="overflow-hidden rounded-md border shadow-sm">
            <img
              src={item.image}
              alt={item.title}
              className="h-20 w-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%23eee' width='100%25' height='100%25'/%3E%3C/svg%3E";
              }}
            />
          </div>
        </div>
      </div>
    </Card>
  );
}

// --- Main page component that wires sidebar and sections ---
export default function MenuPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  // refs for each category section
  const sectionsRef = useRef<Record<string, HTMLElement | null>>({});

  const grouped = groupByCategory(sampleMenu);

  // Create refs on mount
  useEffect(() => {
    for (const c of CATEGORIES) {
      sectionsRef.current[c.id] = document.getElementById(c.id);
    }
  }, []);

  // IntersectionObserver to update activeId when user scrolls
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = (entry.target as HTMLElement).id;
            setActiveId(id);
          }
        });
      },
      { root: null, rootMargin: "-40% 0px -40% 0px", threshold: 0 }
    );

    CATEGORIES.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) obs.observe(el);
    });

    return () => obs.disconnect();
  }, []);

  function handleNavigate(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    // smooth scroll and offset for fixed sidebar
    el.scrollIntoView({ behavior: "smooth", block: "start" });

    // small focus for a11y
    el.setAttribute("tabindex", "-1");
    (el as HTMLElement).focus();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <CustomSidebar
        collapsed={collapsed}
        onNavigate={handleNavigate}
        activeId={activeId}
        setCollapsed={setCollapsed}
      />

      <main
        className={`transition-all duration-300 ${
          collapsed ? "md:pl-24" : "md:pl-72"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 py-8">
          {CATEGORIES.map((c) => (
            <section
              key={c.id}
              id={c.id}
              className="mb-12"
              aria-labelledby={`${c.id}-heading`}
            >
              <h2 id={`${c.id}-heading`} className="text-2xl font-bold mb-4">
                {c.title}
              </h2>

              <div className="grid gap-4 md:grid-cols-2">
                {grouped
                  .get(c.id)
                  ?.map((it) => <MenuItemCard key={it.id} item={it} />) ?? (
                  <div className="text-sm text-gray-500">No items</div>
                )}
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
