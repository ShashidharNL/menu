// // // components/MenuGrid.tsx
// // "use client";
// // import React from "react";
// // import { Card } from "@/components/ui/card";
// // import { CATEGORIES } from "@/components/data/categories";
// // import type { Category } from "@/components/data/categories";

// // type MenuItem = {
// //   id: string;
// //   title: string;
// //   price?: string;
// //   description?: string;
// //   category?: string;
// //   image?: string;
// //   veg?: boolean;
// // };

// // export function groupByCategory(items: MenuItem[]) {
// //   const map = new Map<string, MenuItem[]>();
// //   for (const it of items) {
// //     const key = (it.category || "misc").toLowerCase();
// //     if (!map.has(key)) map.set(key, []);
// //     map.get(key)!.push(it);
// //   }
// //   return map;
// // }

// // export default function MenuGrid({ items }: { items: MenuItem[] }) {
// //   const grouped = groupByCategory(items);

// //   return (
// //     <div className="max-w-6xl mx-auto px-4 py-8">
// //       {CATEGORIES.map((c) => (
// //         <section key={c.id} id={c.id} className="mb-12">
// //           <h2 className="text-2xl font-bold mb-4">{c.title}</h2>

// //           <div className="grid gap-4 md:grid-cols-2">
// //             {(grouped.get(c.id) ?? []).length > 0 ? (
// //               (grouped.get(c.id) ?? []).map((it) => (
// //                 <Card key={it.id} className="p-4">
// //                   <div className="flex items-start gap-4">
// //                     <div className="flex-1">
// //                       <h4 className="font-semibold">{it.title}</h4>
// //                       {it.price && (
// //                         <div className="text-sm text-muted-foreground">
// //                           {it.price}
// //                         </div>
// //                       )}
// //                     </div>
// //                     <div className="w-28 shrink-0">
// //                       <img
// //                         src={it.image}
// //                         alt={it.title}
// //                         className="h-20 w-full object-cover rounded"
// //                       />
// //                     </div>
// //                   </div>
// //                 </Card>
// //               ))
// //             ) : (
// //               <div className="text-sm text-gray-500">No items</div>
// //             )}
// //           </div>
// //         </section>
// //       ))}
// //     </div>
// //   );
// // }

// // components/MenuGrid.tsx
// "use client";
// import React from "react";
// import { Card } from "@/components/ui/card";

// type MenuItem = {
//   id: string;
//   title: string;
//   price?: string;
//   description?: string;
//   category?: string;
//   image?: string;
//   veg?: boolean;
// };

// export function groupByCategory(items: MenuItem[]) {
//   const map = new Map<string, MenuItem[]>();
//   for (const it of items) {
//     const key = (it.category || "misc").toLowerCase();
//     if (!map.has(key)) map.set(key, []);
//     map.get(key)!.push(it);
//   }
//   return map;
// }

// function AddButton({ onClick }: { onClick?: () => void }) {
//   return (
//     <button
//       onClick={onClick}
//       className="px-4 py-2 bg-white shadow rounded-md font-semibold text-sm border-0 focus:outline-none"
//       aria-label="Add item"
//     >
//       <span className="text-orange-500">ADD</span>
//     </button>
//   );
// }

// function VegIcon({ veg }: { veg?: boolean }) {
//   return veg ? (
//     <svg
//       width="14"
//       height="14"
//       viewBox="0 0 24 24"
//       className="inline-block mr-2"
//     >
//       <rect x="2" y="2" width="20" height="20" rx="3" fill="#2bb24c" />
//       <circle cx="12" cy="12" r="4" fill="white" />
//     </svg>
//   ) : (
//     <svg
//       width="14"
//       height="14"
//       viewBox="0 0 24 24"
//       className="inline-block mr-2"
//     >
//       <rect x="2" y="2" width="20" height="20" rx="3" fill="#e23b3b" />
//       <path
//         d="M7 7 L17 17 M17 7 L7 17"
//         stroke="white"
//         strokeWidth="1.6"
//         strokeLinecap="round"
//       />
//     </svg>
//   );
// }

// export default function MenuGrid({ items }: { items: MenuItem[] }) {
//   const grouped = groupByCategory(items);

//   // helper helpers at top of file (inside components/MenuGrid.tsx)
//   function normalizeTag(t: string) {
//     return t.trim().toLowerCase();
//   }
//   function displayTag(t: string) {
//     // Capitalize first letter (Tandoor, Chinese, Chef's Special etc.)
//     return t.length ? t[0].toUpperCase() + t.slice(1) : t;
//   }

//   return (
//     <div className="max-w-6xl mx-auto px-4 py-8">
//       {Array.from(grouped.entries()).map(([cat, list]) => (
//         <section key={cat} id={cat} className="mb-12">
//           <h2 className="text-2xl font-bold mb-4 capitalize">{cat}</h2>

//           <div className="grid gap-4 md:grid-cols-2">
//             {list.length > 0 ? (
//               list.map((it, idx) => (
//                 // ensure card allows the button to overflow its bounds
//                 <Card key={it.id} className="p-0 overflow-visible">
//                   <div
//                     className={`p-4 ${
//                       idx === 0 ? "" : "border-t border-gray-100"
//                     }`}
//                   >
//                     <div className="flex items-start gap-4">
//                       <div className="flex-1 min-w-0">
//                         <div className="flex items-center mb-1">
//                           <VegIcon veg={it.veg} />
//                           <h4 className="font-semibold text-lg truncate">
//                             {it.title}
//                           </h4>
//                         </div>

//                         {it.price && (
//                           <div className="text-sm text-muted-foreground mb-2">
//                             {it.price}
//                           </div>
//                         )}

//                         {it.description && (
//                           <p className="text-sm text-gray-500 mb-2 line-clamp-2">
//                             {it.description}
//                           </p>
//                         )}

//                         {/* <div className="mt-1">
//                           <span className="inline-block text-xs px-2 py-1 rounded-md bg-blue-50 text-blue-600 border border-blue-100">
//                             Tandoor
//                           </span>
//                         </div> */}
//                         {/* NEW: compute tags + render them consistently */}
//                         <div className="mt-2 flex flex-wrap gap-2">
//                           {(() => {
//                             // collect tags: explicit it.tags first, then fallback to category
//                             const rawTags: string[] =
//                               Array.isArray((it as any).tags) &&
//                               (it as any).tags.length
//                                 ? (it as any).tags
//                                 : it.category
//                                 ? [it.category]
//                                 : [];

//                             // normalize + dedupe
//                             const normed = Array.from(
//                               new Set(rawTags.map((t) => normalizeTag(t)))
//                             );

//                             return normed.map((t) => (
//                               <span
//                                 key={t}
//                                 className="inline-block text-xs px-2 py-1 rounded-md bg-blue-50 text-blue-600 border border-blue-100"
//                               >
//                                 {displayTag(t)}
//                               </span>
//                             ));
//                           })()}
//                         </div>
//                       </div>

//                       {/* -----------------------
//                           IMPORTANT PART — image + overlay button
//                           ----------------------- */}
//                       <div className="w-28 shrink-0 relative">
//                         {/* relative so the absolute button positions to this box */}
//                         <div className="h-20 w-full rounded overflow-hidden shadow-sm">
//                           <img
//                             src={it.image}
//                             alt={it.title}
//                             className="h-full w-full object-cover block"
//                           />
//                         </div>

//                         {/* place the ADD button centered, overlapping bottom edge */}
//                         <div className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2">
//                           <AddButton />
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </Card>
//               ))
//             ) : (
//               <div className="text-sm text-gray-500">No items</div>
//             )}
//           </div>
//         </section>
//       ))}
//     </div>
//   );
// }

// // components/MenuGrid.tsx
// "use client";
// import React from "react";
// import { Card } from "@/components/ui/card";

// type MenuItem = {
//   id: string;
//   title: string;
//   price?: string;
//   description?: string;
//   category?: string;
//   image?: string;
//   veg?: boolean;
// };

// export function groupByCategory(items: MenuItem[]) {
//   const map = new Map<string, MenuItem[]>();
//   for (const it of items) {
//     const key = (it.category || "misc").toLowerCase();
//     if (!map.has(key)) map.set(key, []);
//     map.get(key)!.push(it);
//   }
//   return map;
// }

// function AddButton({ onClick }: { onClick?: () => void }) {
//   return (
//     <button
//       onClick={onClick}
//       className="px-3 py-1.5 bg-white shadow rounded-md font-semibold text-xs border-0 focus:outline-none"
//       aria-label="Add item"
//     >
//       <span className="text-orange-500">ADD</span>
//     </button>
//   );
// }

// function VegIcon({ veg }: { veg?: boolean }) {
//   return veg ? (
//     <svg
//       width="14"
//       height="14"
//       viewBox="0 0 24 24"
//       className="inline-block mr-2"
//     >
//       <rect x="2" y="2" width="20" height="20" rx="3" fill="#2bb24c" />
//       <circle cx="12" cy="12" r="4" fill="white" />
//     </svg>
//   ) : (
//     <svg
//       width="14"
//       height="14"
//       viewBox="0 0 24 24"
//       className="inline-block mr-2"
//     >
//       <rect x="2" y="2" width="20" height="20" rx="3" fill="#e23b3b" />
//       <path
//         d="M7 7 L17 17 M17 7 L7 17"
//         stroke="white"
//         strokeWidth="1.6"
//         strokeLinecap="round"
//       />
//     </svg>
//   );
// }

// // helper helpers at top of file (inside components/MenuGrid.tsx)
// function normalizeTag(t: string) {
//   return t.trim().toLowerCase();
// }
// function displayTag(t: string) {
//   // Capitalize each word (e.g. "tandoor special")
//   return t
//     .split(/\s+/)
//     .map((w) => (w.length ? w[0].toUpperCase() + w.slice(1) : w))
//     .join(" ");
// }

// export default function MenuGrid({ items }: { items: MenuItem[] }) {
//   const grouped = groupByCategory(items);

//   return (
//     <div className="max-w-6xl mx-auto px-4 py-8">
//       {Array.from(grouped.entries()).map(([cat, list]) => (
//         <section key={cat} id={cat} className="mb-12">
//           {/* use nicer heading text */}
//           <h2 className="text-2xl font-bold mb-4">{displayTag(cat)}</h2>

//           {/* responsive grid: 1 col on xs, 2 cols on md+ */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             {list.length > 0 ? (
//               list.map((it, idx) => (
//                 // Wrap Card children in a container with overflow-visible so absolute ADD can escape
//                 <Card key={it.id} className="p-0">
//                   <div
//                     className={`p-4 ${
//                       idx === 0 ? "" : "border-t border-gray-100"
//                     } overflow-visible`}
//                   >
//                     <div className="flex items-start gap-4">
//                       <div className="flex-1 min-w-0">
//                         <div className="flex items-center mb-1">
//                           <VegIcon veg={it.veg} />
//                           <h4 className="font-semibold text-lg truncate">
//                             {it.title}
//                           </h4>
//                         </div>

//                         {it.price && (
//                           <div className="text-sm text-muted-foreground mb-2">
//                             {it.price}
//                           </div>
//                         )}

//                         {it.description && (
//                           <p className="text-sm text-gray-500 mb-2 line-clamp-2">
//                             {it.description}
//                           </p>
//                         )}

//                         <div className="mt-2 flex flex-wrap gap-2">
//                           {(() => {
//                             const rawTags: string[] =
//                               Array.isArray((it as any).tags) &&
//                               (it as any).tags.length
//                                 ? (it as any).tags
//                                 : it.category
//                                 ? [it.category]
//                                 : [];

//                             const normed = Array.from(
//                               new Set(rawTags.map((t) => normalizeTag(t)))
//                             );
//                             return normed.map((t) => (
//                               <span
//                                 key={t}
//                                 className="inline-block text-xs px-2 py-1 rounded-md bg-blue-50 text-blue-600 border border-blue-100"
//                               >
//                                 {displayTag(t)}
//                               </span>
//                             ));
//                           })()}
//                         </div>
//                       </div>

//                       {/* image area: responsive sizing and allow overflow */}
//                       <div className="shrink-0 w-20 sm:w-24 md:w-28 relative">
//                         <div className="h-16 sm:h-20 w-full rounded overflow-hidden shadow-sm">
//                           <img
//                             src={it.image}
//                             alt={it.title}
//                             className="h-full w-full object-cover block"
//                           />
//                         </div>

//                         {/* ADD button centered and allowed to overflow because parent container has overflow-visible */}
//                         <div className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2">
//                           <AddButton />
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </Card>
//               ))
//             ) : (
//               <div className="text-sm text-gray-500">No items</div>
//             )}
//           </div>
//         </section>
//       ))}
//     </div>
//   );
// }

// components/MenuGrid.tsx
"use client";
import React from "react";
import { Card } from "@/components/ui/card";
import type { CartItem } from "@/components/CartBar";

type MenuItem = {
  id: string;
  title: string;
  price?: string;
  description?: string;
  category?: string;
  image?: string;
  veg?: boolean;
};

export function groupByCategory(items: MenuItem[]) {
  const map = new Map<string, MenuItem[]>();
  for (const it of items) {
    const key = (it.category || "misc").toLowerCase();
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(it);
  }
  return map;
}

/** Shows ADD when item not in cart; shows −/+ stepper when it is */
function CartControl({
  item,
  quantity,
  onAdd,
  onUpdate,
}: {
  item: MenuItem;
  quantity: number;
  onAdd: () => void;
  onUpdate: (delta: number) => void;
}) {
  if (quantity === 0) {
    return (
      <button
        onClick={onAdd}
        className="px-4 py-1.5 bg-white shadow-md rounded-md font-bold text-xs border border-green-200 text-green-600 hover:bg-green-50 active:scale-95 transition-all duration-150 focus:outline-none"
        aria-label={`Add ${item.title}`}
      >
        ADD
      </button>
    );
  }

  return (
    <div className="flex items-center gap-0 shadow-md rounded-md overflow-hidden border border-green-200">
      <button
        onClick={() => onUpdate(-1)}
        className="h-7 w-7 flex items-center justify-center bg-white text-green-600 font-bold text-base hover:bg-green-50 active:scale-90 transition"
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="h-7 w-7 flex items-center justify-center bg-white text-xs font-bold text-gray-800 border-x border-green-200">
        {quantity}
      </span>
      <button
        onClick={() => onUpdate(+1)}
        className="h-7 w-7 flex items-center justify-center bg-white text-green-600 font-bold text-base hover:bg-green-50 active:scale-90 transition"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}

function VegIcon({ veg }: { veg?: boolean }) {
  return veg ? (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      className="inline-block mr-2 shrink-0"
    >
      <rect x="2" y="2" width="20" height="20" rx="3" fill="#2bb24c" />
      <circle cx="12" cy="12" r="4" fill="white" />
    </svg>
  ) : (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      className="inline-block mr-2 shrink-0"
    >
      <rect x="2" y="2" width="20" height="20" rx="3" fill="#e23b3b" />
      <path
        d="M7 7 L17 17 M17 7 L7 17"
        stroke="white"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

// helper helpers at top of file (inside components/MenuGrid.tsx)
function normalizeTag(t: string) {
  return t.trim().toLowerCase();
}
function displayTag(t: string) {
  // Capitalize each word (e.g. "tandoor special")
  return t
    .split(/\s+/)
    .map((w) => (w.length ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");
}

export default function MenuGrid({
  items,
  cart = {},
  onAddToCart = () => {},
  onUpdateQty = () => {},
}: {
  items: MenuItem[];
  cart?: Record<string, CartItem>;
  onAddToCart?: (item: Omit<CartItem, "quantity">) => void;
  onUpdateQty?: (id: string, delta: number) => void;
}) {
  const grouped = groupByCategory(items);

  return (
    <div className="w-full max-w-6xl mx-auto px-3 sm:px-4 md:px-6 lg:px-0 py-4 sm:py-6 md:py-8">
      {Array.from(grouped.entries()).map(([cat, list]) => (
        <section key={cat} id={cat} className="mb-8 sm:mb-10 md:mb-12">
          {/* nicer heading text, responsive size */}
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4">
            {displayTag(cat)}
          </h2>

          {/* responsive grid: 1 col on mobile, 2 cols on md+ */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
            {list.length > 0 ? (
              list.map((it) => (
                <Card key={it.id} className="p-0 h-full">
                  <div className="p-3 sm:p-4 h-full overflow-visible">
                    {/* stack on mobile, side-by-side on larger screens */}
                    <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4 h-full">
                      {/* IMAGE BLOCK – on mobile show first, on larger screens right side */}
                      <div className="order-1 sm:order-2 flex-shrink-0 w-full sm:w-24 md:w-28 relative mt-1 sm:mt-0">
                        {it.image && (
                          <div className="h-32 xs:h-36 sm:h-24 md:h-28 w-full rounded overflow-hidden shadow-sm">
                            <img
                              src={it.image}
                              alt={it.title}
                              className="h-full w-full object-cover block"
                            />
                          </div>
                        )}

                        {/* Cart control: ADD button or −/+ stepper */}
                        <div className="absolute left-1/2 bottom-0 translate-y-1/2 -translate-x-1/2">
                          <CartControl
                            item={it}
                            quantity={cart[it.id]?.quantity ?? 0}
                            onAdd={() =>
                              onAddToCart({
                                id: it.id,
                                title: it.title,
                                price: it.price ?? "₹0",
                                image: it.image,
                                veg: it.veg,
                              })
                            }
                            onUpdate={(delta) => onUpdateQty(it.id, delta)}
                          />
                        </div>
                      </div>

                      {/* TEXT BLOCK */}
                      <div className="order-2 sm:order-1 flex-1 min-w-0">
                        <div className="flex items-start gap-1 mb-1">
                          <VegIcon veg={it.veg} />
                          <h4 className="font-semibold text-base sm:text-lg md:text-xl truncate">
                            {it.title}
                          </h4>
                        </div>

                        {it.price && (
                          <div className="text-sm sm:text-base text-muted-foreground mb-1 sm:mb-2">
                            {it.price}
                          </div>
                        )}

                        {it.description && (
                          <p className="text-xs sm:text-sm text-gray-500 mb-2 sm:mb-3 sm:line-clamp-2">
                            {it.description}
                          </p>
                        )}

                        <div className="mt-1 sm:mt-2 flex flex-wrap gap-1.5 sm:gap-2">
                          {(() => {
                            const rawTags: string[] =
                              Array.isArray((it as any).tags) &&
                              (it as any).tags.length
                                ? (it as any).tags
                                : it.category
                                ? [it.category]
                                : [];

                            const normed = Array.from(
                              new Set(rawTags.map((t) => normalizeTag(t)))
                            );
                            return normed.map((t) => (
                              <span
                                key={t}
                                className="inline-block text-[10px] sm:text-xs px-2 py-1 rounded-md bg-blue-50 text-blue-600 border border-blue-100"
                              >
                                {displayTag(t)}
                              </span>
                            ));
                          })()}
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))
            ) : (
              <div className="text-sm text-gray-500 col-span-full">
                No items
              </div>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
