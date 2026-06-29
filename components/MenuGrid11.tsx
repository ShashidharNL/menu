"use client";

import React from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckSquare } from "lucide-react"; // veggie icon example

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
    category: "Chinese",
    image: "/images/1.jpg",
    veg: true,
  },
  {
    id: "2",
    title: "Veg Manchurian Gravy",
    price: "₹229",
    category: "Chinese",
    image: "/images/2.jpg",
    veg: true,
  },
  {
    id: "3",
    title: "Spring Roll (Veg)",
    price: "₹249",
    category: "Chinese",
    image: "/images/3.jpg",
    veg: true,
  },
  {
    id: "4",
    title: "Honey Chilli Potato",
    price: "₹249",
    category: "Chinese",
    image: "/images/4.jpg",
    veg: true,
  },
  {
    id: "5",
    title: "maggi",
    price: "₹149",
    category: "Chinese",
    image: "/images/5.jpg",
    veg: true,
  },
  {
    id: "6",
    title: "Gobi",
    price: "₹59",
    category: "Chinese",
    image: "/images/6.jpg",
    veg: true,
  },
  {
    id: "7",
    title: "Spring Roll (Veg)",
    price: "₹38",
    category: "Chinese",
    image: "/images/7.jpg",
    veg: true,
  },
  {
    id: "8",
    title: "Honey Chilli Potato",
    price: "₹249",
    category: "Chinese",
    image: "/images/8.jpg",
    veg: true,
  },
  {
    id: "9",
    title: "Spring Roll (Veg)",
    price: "₹99",
    category: "Chinese",
    image: "/images/11.jpg",
    veg: true,
  },
  {
    id: "10",
    title: "Honey Chilli Potato",
    price: "₹89",
    category: "Chinese",
    image: "/images/10.jpg",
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

export default function MenuGrid() {
  return (
    <section className="py-10">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-6 md:grid-cols-2">
          {sampleMenu.map((m) => (
            <MenuItemCard key={m.id} item={m} />
          ))}
        </div>
      </div>
    </section>
  );
}

function MenuItemCard({ item }: { item: MenuItem }) {
  return (
    <Card className="p-6">
      <div className="flex items-start gap-6">
        {/* LEFT: text area */}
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
            <h3 className="text-lg font-semibold leading-tight">
              {item.title}
            </h3>
          </div>

          {item.price && (
            <div className="mt-3 text-sm text-muted-foreground">
              {item.price}
            </div>
          )}

          {item.description && (
            <p className="mt-3 text-sm text-muted-foreground line-clamp-3">
              {item.description}
            </p>
          )}

          <hr className="my-5 border-t border-muted/40" />

          <div className="flex items-center gap-3">
            {/* category badge */}
            <span className="inline-block rounded-md border px-2 py-1 text-xs font-medium text-primary/90">
              {item.category}
            </span>

            {/* spacer */}
            <div className="ml-auto text-sm text-muted-foreground">
              {" "}
              {/* empty for alignment */}
            </div>
          </div>
        </div>

        {/* RIGHT: image area */}
        <div className="relative w-[150px] flex-shrink-0">
          {/* image */}
          <div className="overflow-hidden rounded-md border shadow-sm">
            {/* Use next/image if you want optimized images */}
            <img
              src={item.image}
              alt={item.title}
              className="h-28 w-full object-cover"
              onError={(e) => {
                // fallback placeholder
                (e.target as HTMLImageElement).src =
                  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%23eee' width='100%25' height='100%25'/%3E%3C/svg%3E";
              }}
            />
          </div>

          {/* ADD button overlay centered horizontally, sitting partially below image like your screenshot */}
          <div className="absolute left-1/2 bottom-[-18px] -translate-x-1/2">
            <Button
              className="rounded-md px-6 py-2 shadow-md"
              variant="default"
              size="sm"
            >
              ADD
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
