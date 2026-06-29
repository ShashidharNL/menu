// components/Navbar.tsx
"use client";

import React from "react";
import Image from "next/image";
import logo from "@/public/images/1.jpg";

type NavbarProps = {
  searchQuery?: string;
  onSearch?: (query: string) => void;
  vegOnly?: boolean;
  onVegToggle?: () => void;
};

export default function Navbar({
  searchQuery = "",
  onSearch = () => {},
  vegOnly = false,
  onVegToggle = () => {},
}: NavbarProps) {
  // vegOnly and onVegToggle are now controlled by the parent (page.tsx)

  return (
    <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-40">
      <div className=" mx-auto px-4 sm:px-6 lg:px-8">
        {/* stack on mobile, row on larger screens */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 py-3 sm:py-4">
          {/* Left: logo + title */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 relative rounded-md overflow-hidden bg-white shadow-sm">
                <Image
                  src={logo}
                  alt="logo"
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>
            </div>
            <div className="min-w-0">
              <div className="text-lg sm:text-xl font-semibold leading-tight text-gray-900 truncate">
                Punjabi Swag
              </div>
              <div className="text-sm text-gray-500 truncate">Punjabi Swag</div>
            </div>
          </div>

          {/* Center: search */}
          <div className="flex-1 w-full">
            <label htmlFor="nav-search" className="sr-only">
              Search for items
            </label>
            <div className="relative max-w-2xl mx-auto">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg
                  className="h-5 w-5 text-gray-400"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 100-15 7.5 7.5 0 000 15z"
                  />
                </svg>
              </div>

              <input
                id="nav-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearch(e.target.value)}
                placeholder="Search for items..."
                className="w-full pl-12 pr-4 h-11 sm:h-12 rounded-lg bg-white border border-gray-200 shadow-sm placeholder-gray-400 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-offset-0 focus:ring-orange-200"
                aria-label="Search for items"
              />
            </div>
          </div>

          {/* Right: Veg only pill (desktop) */}
          <div className="hidden md:flex flex-shrink-0">
            <button
              onClick={onVegToggle}
              aria-pressed={vegOnly}
              className="inline-flex items-center gap-3 h-11 sm:h-12 px-4 bg-white rounded-lg border border-gray-200 shadow-sm text-sm font-medium text-gray-800 hover:shadow-md transition"
            >
              <span>Veg only</span>
              <span
                className={`relative inline-flex h-6 w-11 rounded-full border-2 transition-colors duration-200 ${
                  vegOnly
                    ? "bg-green-500 border-green-500"
                    : "bg-white border-gray-300"
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 bg-white rounded-full shadow-sm transform transition-transform duration-200 ${
                    vegOnly ? "translate-x-4" : "translate-x-0"
                  }`}
                />
              </span>
            </button>
          </div>

          {/* Right: compact Veg toggle on mobile */}
          <div className="flex md:hidden justify-end">
            <button
              onClick={onVegToggle}
              aria-pressed={vegOnly}
              className="inline-flex items-center gap-2 h-9 px-3 bg-white rounded-lg border border-gray-200 shadow-sm text-xs font-medium text-gray-800"
            >
              <span>Veg only</span>
              <span
                className={`relative inline-flex h-5 w-9 rounded-full border-2 transition-colors duration-200 ${
                  vegOnly
                    ? "bg-green-500 border-green-500"
                    : "bg-white border-gray-300"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 bg-white rounded-full shadow-sm transform transition-transform duration-200 ${
                    vegOnly ? "translate-x-3.5" : "translate-x-0"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
