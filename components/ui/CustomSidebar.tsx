// // components/ui/CustomSidebar.tsx
// "use client";

// import React from "react";
// import { Menu } from "lucide-react";
// import { CATEGORIES } from "@/components/data/categories";

// type Props = {
//   collapsed: boolean;
//   setCollapsed: (v: boolean) => void;
//   onNavigate: (id: string) => void;
//   activeId: string | null;
// };

// export default function CustomSidebar({
//   collapsed,
//   setCollapsed,
//   onNavigate,
//   activeId,
// }: Props) {
//   const [mobileOpen, setMobileOpen] = React.useState(false);

//   React.useEffect(() => {
//     document.body.style.overflow = mobileOpen ? "hidden" : "";
//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [mobileOpen]);

//   function handleNav(id: string) {
//     onNavigate(id);
//     setMobileOpen(false);
//   }

//   return (
//     <>
//       <aside
//         className={`fixed top-0 left-0 z-40 h-screen border-r bg-white/80 ${
//           collapsed ? "w-20" : "w-64"
//         } hidden md:flex flex-col`}
//       >
//         <nav className="px-2 py-2 overflow-y-auto flex-1">
//           {CATEGORIES.map((c) => (
//             <button
//               key={c.id}
//               onClick={() => handleNav(c.id)}
//               className={`group w-full text-left rounded-md px-3 py-2 text-sm transition-colors flex items-center gap-3 ${
//                 activeId === c.id
//                   ? "bg-indigo-50 text-indigo-700"
//                   : "hover:bg-gray-50"
//               } ${collapsed ? "justify-center" : "justify-start"}`}
//             >
//               {!collapsed ? c.title : c.title[0]}
//             </button>
//           ))}
//         </nav>
//       </aside>

//       {/* mobile: hamburger + drawer */}
//       <div className="md:hidden">
//         <button
//           className="fixed left-4 top-4 z-50 p-2 bg-white rounded-md shadow"
//           onClick={() => setMobileOpen(true)}
//         >
//           <Menu size={18} />
//         </button>

//         {/* backdrop */}
//         <div
//           className={`fixed inset-0 z-40 bg-black/40 transition-opacity ${
//             mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
//           }`}
//           onClick={() => setMobileOpen(false)}
//         />

//         <div
//           className={`fixed inset-y-0 left-0 z-50 w-72 bg-white shadow transform transition-transform ${
//             mobileOpen ? "translate-x-0" : "-translate-x-full"
//           }`}
//         >
//           <div className="p-4 overflow-auto h-[calc(100vh-40px)]">
//             {CATEGORIES.map((c) => (
//               <button
//                 key={c.id}
//                 onClick={() => handleNav(c.id)}
//                 className="w-full text-left px-3 py-3 rounded-md hover:bg-gray-50"
//               >
//                 <div className="text-sm font-medium">{c.title}</div>
//                 <div className="text-xs text-gray-400">Quick link</div>
//               </button>
//             ))}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// // components/ui/CustomSidebar.tsx
// "use client";

// import React from "react";
// import { Menu } from "lucide-react";
// import { CATEGORIES } from "@/components/data/categories";

// type Props = {
//   collapsed: boolean;
//   setCollapsed: (v: boolean) => void;
//   onNavigate: (id: string) => void;
//   activeId: string | null;
// };

// export default function CustomSidebar({
//   collapsed,
//   setCollapsed,
//   onNavigate,
//   activeId,
// }: Props) {
//   const [mobileOpen, setMobileOpen] = React.useState(false);

//   React.useEffect(() => {
//     document.body.style.overflow = mobileOpen ? "hidden" : "";
//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [mobileOpen]);

//   function handleNav(id: string) {
//     onNavigate(id);
//     setMobileOpen(false);
//   }

//   return (
//     <>
//       <aside
//         className={`fixed top-0 left-0 z-40 h-screen border-r bg-white/80 ${
//           collapsed ? "w-20" : "w-64"
//         } hidden md:flex flex-col`}
//       >
//         <nav className="px-2 py-2 overflow-y-auto flex-1">
//           {CATEGORIES.map((c) => (
//             <button
//               key={c.id}
//               onClick={() => handleNav(c.id)}
//               className={`group w-full text-left rounded-md px-3 py-2 text-sm transition-colors flex items-center gap-3 ${
//                 activeId === c.id
//                   ? "bg-indigo-50 text-indigo-700"
//                   : "hover:bg-gray-50"
//               } ${collapsed ? "justify-center" : "justify-start"}`}
//             >
//               {!collapsed ? c.title : c.title[0]}
//             </button>
//           ))}
//         </nav>
//       </aside>

//       {/* mobile: hamburger + drawer */}
//       <div className="md:hidden">
//         <button
//           className="fixed left-4 top-4 z-50 p-2 bg-white rounded-md shadow"
//           onClick={() => setMobileOpen(true)}
//           aria-label="Open menu"
//         >
//           <Menu size={18} />
//         </button>

//         {/* backdrop */}
//         <div
//           className={`fixed inset-0 z-40 bg-black/40 transition-opacity ${
//             mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
//           }`}
//           onClick={() => setMobileOpen(false)}
//         />

//         <div
//           className={`fixed inset-y-0 left-0 z-50 w-72 bg-white shadow transform transition-transform ${
//             mobileOpen ? "translate-x-0" : "-translate-x-full"
//           }`}
//         >
//           <div className="p-4 overflow-auto h-[calc(100vh-40px)]">
//             {CATEGORIES.map((c) => (
//               <button
//                 key={c.id}
//                 onClick={() => handleNav(c.id)}
//                 className="w-full text-left px-3 py-3 rounded-md hover:bg-gray-50"
//               >
//                 <div className="text-sm font-medium">{c.title}</div>
//                 <div className="text-xs text-gray-400">Quick link</div>
//               </button>
//             ))}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// // components/ui/CustomSidebar.tsx
// "use client";

// import React from "react";
// import { Menu } from "lucide-react";
// import { CATEGORIES } from "@/components/data/categories";

// type Props = {
//   collapsed: boolean;
//   setCollapsed: (v: boolean) => void;
//   onNavigate: (id: string) => void;
//   activeId: string | null;
// };

// export default function CustomSidebar({
//   collapsed,
//   setCollapsed,
//   onNavigate,
//   activeId,
// }: Props) {
//   const [mobileOpen, setMobileOpen] = React.useState(false);

//   React.useEffect(() => {
//     document.body.style.overflow = mobileOpen ? "hidden" : "";
//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [mobileOpen]);

//   function handleNav(id: string) {
//     onNavigate(id);
//     setMobileOpen(false);
//   }

//   return (
//     <>
//       {/* DESKTOP SIDEBAR */}
//       <aside
//         className={`
//           hidden md:flex flex-col
//           fixed left-0 z-40
//           bg-white border-r border-gray-200
//           transition-all duration-300
//           ${collapsed ? "w-20" : "w-64"}
//           top-[80px] h-[calc(100vh-80px)]
//         `}
//       >
//         {/* Menu title + collapse button (like Punjabi Swag left panel header) */}
//         <div className="flex items-center justify-between px-4 pt-4 pb-3 border-b border-gray-100">
//           {!collapsed && (
//             <h2 className="text-base font-semibold text-gray-900">Menu</h2>
//           )}

//           <button
//             onClick={() => setCollapsed(!collapsed)}
//             className="ml-auto inline-flex h-7 w-7 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 hover:bg-gray-50 text-xs"
//             aria-label={collapsed ? "Expand menu" : "Collapse menu"}
//           >
//             {collapsed ? "›" : "‹"}
//           </button>
//         </div>

//         {/* Category list – scrollable, clean list, active highlight */}
//         <nav className="px-2 py-3 overflow-y-auto flex-1">
//           {CATEGORIES.map((c) => (
//             <button
//               key={c.id}
//               onClick={() => handleNav(c.id)}
//               className={`group w-full text-left rounded-md transition-colors flex items-center
//                 ${
//                   collapsed
//                     ? "justify-center px-1 py-2 text-[11px]"
//                     : "justify-start px-3 py-2 text-sm"
//                 }
//                 ${
//                   activeId === c.id
//                     ? "bg-indigo-50 text-indigo-700 font-semibold"
//                     : "text-gray-700 hover:bg-gray-50"
//                 }`}
//             >
//               {/* when collapsed, show first letter only */}
//               {collapsed ? c.title[0] : c.title}
//             </button>
//           ))}
//         </nav>
//       </aside>

//       {/* MOBILE: hamburger + drawer (your original behaviour) */}
//       <div className="md:hidden">
//         <button
//           className="fixed left-4 top-4 z-50 p-2 bg-white rounded-md shadow"
//           onClick={() => setMobileOpen(true)}
//           aria-label="Open menu"
//         >
//           <Menu size={18} />
//         </button>

//         {/* backdrop */}
//         <div
//           className={`fixed inset-0 z-40 bg-black/40 transition-opacity ${
//             mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
//           }`}
//           onClick={() => setMobileOpen(false)}
//         />

//         {/* slide-in drawer */}
//         <div
//           className={`fixed inset-y-0 left-0 z-50 w-72 bg-white shadow transform transition-transform ${
//             mobileOpen ? "translate-x-0" : "-translate-x-full"
//           }`}
//         >
//           <div className="px-4 pt-5 pb-3 border-b border-gray-100 flex items-center justify-between">
//             <h2 className="text-base font-semibold text-gray-900">Menu</h2>
//             <button
//               onClick={() => setMobileOpen(false)}
//               className="text-sm text-gray-500"
//             >
//               Close
//             </button>
//           </div>

//           <div className="p-3 overflow-auto h-[calc(100vh-60px)]">
//             {CATEGORIES.map((c) => (
//               <button
//                 key={c.id}
//                 onClick={() => handleNav(c.id)}
//                 className={`w-full text-left px-3 py-3 rounded-md text-sm ${
//                   activeId === c.id
//                     ? "bg-indigo-50 text-indigo-700 font-semibold"
//                     : "text-gray-700 hover:bg-gray-50"
//                 }`}
//               >
//                 {c.title}
//               </button>
//             ))}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// components/ui/CustomSidebar.tsx
"use client";

import React from "react";
import { Menu, X } from "lucide-react";
import { CATEGORIES } from "@/components/data/categories";

type Props = {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
  onNavigate: (id: string) => void;
  activeId: string | null;
};

export default function CustomSidebar({
  collapsed, // kept for compatibility with MenuPage, but not used on desktop now
  setCollapsed,
  onNavigate,
  activeId,
}: Props) {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  function handleNav(id: string) {
    onNavigate(id);
    setMobileOpen(false);
  }

  return (
    <>
      {/* DESKTOP SIDEBAR – matches Punjabi Swag layout */}
      <aside
        className="
          hidden md:flex flex-col
          fixed left-0 top-[80px]
          h-[calc(100vh-80px)]
          w-64
          bg-white border-r border-gray-200
          z-40
        "
      >
        {/* Menu heading under logo area */}
        <div className="px-6 pt-6 pb-3">
          <h2 className="text-base font-semibold text-gray-900">Menu</h2>
        </div>

        {/* Category list – clean, no visible scrollbar */}
        <nav className="flex-1 px-4 pb-4 overflow-y-auto hide-scrollbar">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => handleNav(c.id)}
              className={`w-full text-left rounded-md px-2.5 py-2.5 text-sm 
                ${
                  activeId === c.id
                    ? "bg-indigo-50 text-indigo-700 font-semibold"
                    : "text-gray-800 hover:bg-gray-50"
                }`}
            >
              {c.title}
            </button>
          ))}
        </nav>
      </aside>

      {/* MOBILE: keep EXACT behaviour you have now (floating button + bottom sheet) */}
      <div className="md:hidden">
        {/* FAB menu button */}
        <button
          className="fixed bottom-4 right-4 z-50 h-12 w-12 rounded-full bg-white shadow-lg flex items-center justify-center border border-gray-200 active:scale-95 transition-transform"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5 text-gray-800" />
        </button>

        {/* Backdrop */}
        <div
          className={`fixed inset-0 z-40 bg-black/40 transition-opacity ${
            mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          onClick={() => setMobileOpen(false)}
        />

        {/* Bottom sheet */}
        <div
          className={`
            fixed inset-x-0 bottom-0 z-50
            transform transition-transform duration-300
            ${mobileOpen ? "translate-y-0" : "translate-y-full"}
          `}
        >
          <div className="mx-auto w-full max-w-md rounded-t-2xl bg-white shadow-2xl pb-4">
            {/* drag handle */}
            <div className="pt-2 pb-1 flex justify-center">
              <div className="h-1.5 w-10 rounded-full bg-gray-300" />
            </div>

            {/* header */}
            <div className="px-4 pb-2 flex items-center justify-between">
              <h2 className="text-base font-semibold text-gray-900">Menu</h2>
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="h-8 w-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* list */}
            <div className="px-3 pb-2 max-h-[55vh] overflow-y-auto">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => handleNav(c.id)}
                  className={`w-full text-left px-3 py-3 mb-1 rounded-lg text-sm flex items-center justify-between
                    ${
                      activeId === c.id
                        ? "bg-indigo-50 text-indigo-700 font-semibold"
                        : "text-gray-800 hover:bg-gray-50"
                    }`}
                >
                  <span>{c.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
