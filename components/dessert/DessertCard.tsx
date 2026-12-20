import Image from "next/image";
import Link from "next/link";
import type { Dessert } from "@/types/dessert";

interface DessertCardProps {
  dessert: Dessert;
}

const difficultyStyles = {
  آسان: "bg-emerald-50 text-emerald-700 border-emerald-100",
  متوسط: "bg-amber-50 text-amber-700 border-amber-100",
  سخت: "bg-rose-50 text-rose-700 border-rose-100",
};

export default function DessertCard({ dessert }: DessertCardProps) {
  return (
    <Link
      href={`/desserts/${dessert.slug}`}
      className="group block h-full"
      aria-label={`مشاهده دستور پخت ${dessert.title}`}
    >
      <article className="h-full overflow-hidden rounded-[1.75rem] border border-pink-200/70 bg-[#fff8fb] shadow-[0_8px_30px_rgba(212,20,110,0.08)] transition-all duration-300 hover:-translate-y-2 hover:border-pink-300 hover:shadow-[0_18px_40px_rgba(212,20,110,0.16)]">
        <div className="relative aspect-4/3 overflow-hidden">
          <Image
            src={dessert.image}
            alt={dessert.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
            <span className="rounded-full border border-white/40 bg-white/85 px-3 py-1.5 text-xs font-semibold text-[#d4146e] shadow-sm backdrop-blur-md">
              {dessert.category}
            </span>

            <span
              className={`rounded-full border px-3 py-1.5 text-xs font-medium shadow-sm backdrop-blur-md ${
                difficultyStyles[dessert.difficulty]
              }`}
            >
              {dessert.difficulty}
            </span>
          </div>
        </div>

        <div className="p-5">
          <h3 className="text-lg font-bold text-[#4a1730] transition-colors group-hover:text-[#d4146e]">
            {dessert.title}
          </h3>

          <p className="mt-2 line-clamp-2 text-sm leading-7 text-[#8a526d]">
            {dessert.description}
          </p>

          <div className="mt-5 flex items-center justify-between border-t border-pink-100 pt-4 text-xs text-[#8a526d]">
            <span>
              {dessert.cookTime
                ? `${dessert.prepTime + dessert.cookTime} دقیقه`
                : `${dessert.prepTime} دقیقه`}
            </span>
            <span>{dessert.servings} نفر</span>

            <span className="font-semibold text-[#d4146e] transition-transform duration-300 group-hover:-translate-x-1">
              مشاهده دستور
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
