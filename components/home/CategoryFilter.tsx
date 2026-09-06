"use client";

import { useState } from "react";
import { getCategories } from "@/data/desserts";
import DessertGrid from "./DessertGrid";

export default function CategoryFilter() {
  const categories = getCategories();
  const [selectedCategory, setSelectedCategory] = useState("همه");

  return (
    <section id="categories" className="px-3 py-8 sm:px-5 sm:py-12">
      <div className="mx-auto max-w-7xl rounded-4xl border border-pink-200/70 bg-[#ffe0ec]/70 p-6 shadow-sm sm:rounded-[2.5rem] sm:p-8">
        <div className="text-center">
          <span className="text-sm font-semibold text-[#d4146e]">
            چی دوست داری؟
          </span>

          <h2 className="mt-2 text-2xl font-bold text-[#4a1730]">
            دسته‌بندی دسرها
          </h2>
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          {["همه", ...categories].map((category) => {
            const isActive = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? "bg-[#d4146e] text-white shadow-md shadow-pink-200"
                    : "border border-pink-200 bg-white/80 text-[#8a526d] hover:-translate-y-0.5 hover:border-pink-300 hover:bg-white hover:text-[#d4146e]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-10">
          <DessertGrid category={selectedCategory} />
        </div>
      </div>
    </section>
  );
}
