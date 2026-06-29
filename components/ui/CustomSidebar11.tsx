// components/ui/CustomSidebar.tsx
"use client";

import React from "react";
import {
  Menu,
  Home,
  Settings,
  Grid,
  Search,
  ChevronLeft,
  ChevronRight,
  X,
  LogOut,
} from "lucide-react";

type Props = {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;

  // NEW props:
  onNavigate?: (id: string) => void;
  activeId?: string | null;
};

const MENU = [
  { id: "starters", title: "Starters" },
  { id: "soups", title: "Soups" },
  { id: "breads", title: "Breads" },
  { id: "indian_main_course", title: "Indian Main Course" },
  { id: "rice", title: "Rice" },
  { id: "noodles", title: "Noodles" },
  { id: "desserts", title: "Beverages and Desserts" },
  { id: "salads_raitass", title: "Salad & Raitas" },
  { id: "snacks", title: "Snacks" },
  { id: "drinks", title: "Drinks" },

  // --- More long categories (as you asked) ---
  { id: "south_indian", title: "South Indian" },
  { id: "north_indian", title: "North Indian" },
  { id: "tandoor", title: "Tandoor Specials" },
  { id: "chinese", title: "Chinese" },
  { id: "biryanis", title: "Biryanis" },
  { id: "pasta", title: "Pasta" },
  { id: "pizza", title: "Pizza" },
  { id: "burgers", title: "Burgers & Sandwiches" },
  { id: "shawarma", title: "Shawarma & Rolls" },
  { id: "seafood", title: "Seafood Specials" },
  { id: "breakfast", title: "Breakfast" },
  { id: "thali", title: "Thali Meals" },
  { id: "kids_special", title: "Kids Special" },
  { id: "hot_beverages", title: "Hot Beverages" },
  { id: "cold_beverages", title: "Cold Beverages" },
  { id: "mocktails", title: "Mocktails" },
  { id: "fresh_juices", title: "Fresh Juices" },
  { id: "ice_creams", title: "Ice Creams" },
  { id: "pastries", title: "Cakes & Pastries" },
  { id: "healthy", title: "Healthy & Diet" },
  { id: "combos", title: "Combos & Meal Deals" },
];

export default function CustomSidebar({ collapsed, setCollapsed }: Props) {
  // mobile drawer open state (local)
  const [mobileOpen, setMobileOpen] = React.useState(false);

  // lock body scroll when mobile menu open
  React.useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      {/* -------------------------
          Desktop / Tablet Sidebar
         ------------------------- */}
      <aside
        aria-hidden={false}
        className={`fixed top-0 left-0 z-40 h-screen border-r border-gray-200 bg-white/80 backdrop-blur transition-all duration-300 ease-in-out
          ${collapsed ? "w-20" : "w-64"}
          hidden md:flex flex-col`}
      >
        {/* header */}
        {/* <div className="flex items-center justify-between px-3 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-gradient-to-br from-indigo-500 to-pink-500 text-white font-bold">
              N
            </div>
            <div className={`${collapsed ? "hidden" : "block"}`}>
              <div className="text-lg font-semibold">My Menu</div>
              <div className="text-xs text-gray-500">v1.0</div>
            </div>
          </div>

          <button
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={() => setCollapsed(!collapsed)}
            className="rounded-full p-1 hover:bg-gray-100"
          >
            {collapsed ? (
              <ChevronRight
                className="transform transition-transform"
                size={18}
              />
            ) : (
              <ChevronLeft
                className="transform transition-transform"
                size={18}
              />
            )}
          </button>
        </div> */}

        {/* search (hide when collapsed) */}
        {/* <div className={`${collapsed ? "hidden" : "px-3 pb-2"}`}>
          <div className="relative">
            <input
              placeholder="Search..."
              className="w-full rounded-lg border border-gray-200 bg-white/60 py-2 pl-10 pr-3 text-sm outline-none focus:ring-2 focus:ring-indigo-300"
            />
            <div className="absolute left-3 top-1.5 text-gray-400">
              <Search size={16} />
            </div>
          </div>
        </div> */}

        {/* scrollable menu */}
        <div className="mt-2 flex flex-1 flex-col gap-3 overflow-y-auto px-1 py-2 scrollbar-thin scrollbar-thumb-rounded scrollbar-thumb-gray-300">
          <div className="px-2">
            <div
              className={`mb-2 px-2 text-xs font-medium text-gray-400 ${
                collapsed ? "hidden" : "block"
              }`}
            >
              MAIN
            </div>

            {/* <ul className="flex flex-col gap-1">
              {MENU.map((m) => {
                const Icon = m.icon;
                return (
                  <li key={m.id}>
                    <a
                      className={`group flex items-center gap-3 rounded-md px-2 py-2 text-sm hover:bg-gray-50 hover:text-indigo-600 transition-colors
                        ${collapsed ? "justify-center" : "justify-start"}`}
                      href="#"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-md bg-white shadow-sm text-gray-600">
                        <Icon size={16} />
                      </span>
                      <span className={`${collapsed ? "hidden" : "block"}`}>
                        {m.title}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul> */}
            {MENU.map((m) => {
              return (
                <li key={m.id}>
                  <a
                    className={`group flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-gray-50 hover:text-indigo-600 transition-colors
          ${collapsed ? "justify-center" : "justify-start"}`}
                    href="#"
                  >
                    {/* removed icon span */}
                    <span className={`${collapsed ? "hidden" : "block"}`}>
                      {m.title}
                    </span>
                  </a>
                </li>
              );
            })}
          </div>

          {/* <div className="mx-2 h-px bg-gray-100" /> */}

          {/* <div className="px-2">
            <div
              className={`mb-2 px-2 text-xs font-medium text-gray-400 ${
                collapsed ? "hidden" : "block"
              }`}
            >
              RESOURCES
            </div>

            <div className="grid gap-2">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-3 rounded-md p-2 hover:bg-gray-50 transition ${
                    collapsed ? "justify-center" : ""
                  }`}
                >
                  <div className="h-9 w-9 rounded-md bg-slate-50 flex items-center justify-center text-gray-600">
                    <Grid size={14} />
                  </div>
                  <div className={`${collapsed ? "hidden" : "block"}`}>
                    <div className="text-sm font-medium">Resource {i + 1}</div>
                    <div className="text-xs text-gray-400">
                      Short description
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div> */}
        </div>

        {/* footer */}
        {/* <div className="sticky bottom-0 w-full bg-white/70 px-3 py-3">
          <div className="flex items-center justify-between gap-3 rounded-md border border-gray-100 bg-white/60 p-2 shadow-sm">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-full bg-indigo-500 text-white flex items-center justify-center font-medium">
                S
              </div>
              <div className={`${collapsed ? "hidden" : "block"}`}>
                <div className="text-sm font-medium">Shash</div>
                <div className="text-xs text-gray-500">Admin</div>
              </div>
            </div>
            <button className="rounded-lg p-2 hover:bg-gray-100">
              <LogOut size={16} />
            </button>
          </div>
        </div> */}
      </aside>

      {/* -------------------------
          Mobile: Slide-over Drawer
         ------------------------- */}
      <div className="md:hidden">
        {/* top left hamburger to open drawer */}
        <button
          className="fixed left-4 top-4 z-50 inline-flex items-center justify-center rounded-md bg-white p-2 shadow-sm"
          aria-label="Open menu"
          onClick={() => setMobileOpen(true)}
        >
          <Menu size={18} />
        </button>

        {/* backdrop */}
        <div
          className={`fixed inset-0 z-40 bg-black/40 transition-opacity ${
            mobileOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
          onClick={() => setMobileOpen(false)}
          aria-hidden={!mobileOpen}
        />

        {/* slide panel */}
        <div
          className={`fixed inset-y-0 left-0 z-50 w-72 transform bg-white shadow-lg transition-transform duration-300 ease-in-out ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          role="dialog"
          aria-modal="true"
        >
          {/* <div className="flex items-center justify-between px-3 py-4 border-b">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-gradient-to-br from-indigo-500 to-pink-500 text-white font-bold">
                N
              </div>
              <div>
                <div className="text-lg font-semibold">My Menu</div>
                <div className="text-xs text-gray-500">v1.0</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                className="rounded-md p-2 hover:bg-gray-100"
                onClick={() => {
                  setCollapsed(false);
                  setMobileOpen(false);
                }}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                className="rounded-md p-2 hover:bg-gray-100"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
              >
                <X size={18} />
              </button>
            </div>
          </div> */}

          <div className="p-3 overflow-y-auto h-[calc(100vh-80px)]">
            {/* <div className="mb-4">
              <input
                placeholder="Search..."
                className="w-full rounded-lg border border-gray-200 py-2 px-3 text-sm"
              />
            </div> */}

            {/* <nav className="flex flex-col gap-2">
              {MENU.map((m) => {
                const Icon = m.icon;
                return (
                  <a
                    key={m.id}
                    href="#"
                    className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-gray-50"
                  >
                    <div className="h-9 w-9 flex items-center justify-center rounded-md bg-slate-50 text-gray-600">
                      <Icon size={16} />
                    </div>
                    <div>
                      <div className="text-sm font-medium">{m.title}</div>
                      <div className="text-xs text-gray-400">Quick link</div>
                    </div>
                  </a>
                );
              })}
            </nav> */}
            {MENU.map((m) => {
              return (
                <a
                  key={m.id}
                  href="#"
                  className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-gray-50"
                >
                  {/* removed icon box */}
                  <div>
                    <div className="text-sm font-medium">{m.title}</div>
                    <div className="text-xs text-gray-400">Quick link</div>
                  </div>
                </a>
              );
            })}

            {/* <div className="mt-6 border-t pt-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-indigo-500 text-white flex items-center justify-center font-medium">
                    S
                  </div>
                  <div>
                    <div className="text-sm font-medium">Shash</div>
                    <div className="text-xs text-gray-500">Admin</div>
                  </div>
                </div>
                <button className="rounded-lg p-2 hover:bg-gray-100">
                  <LogOut size={16} />
                </button>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </>
  );
}
