import Image from "next/image";
import Link from "next/link";
import type { Dessert } from "@/types/dessert";

interface DessertHeaderProps {
  dessert: Dessert;
}

export default function DessertHeader({ dessert }: DessertHeaderProps) {
  return (
    <section className="px-3 pb-8 pt-6 sm:px-5 sm:pb-12 sm:pt-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-4xl border border-pink-200/70 bg-linear-to-br from-[#ffe0ec] via-[#ffd6e6] to-[#cf9ab8] shadow-[0_15px_50px_rgba(212,20,110,0.1)] sm:rounded-[3rem]">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-70 overflow-hidden sm:min-h-95 lg:order-2 lg:min-h-130">
            <Image
              src={dessert.image}
              alt={dessert.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-10 lg:order-1 lg:p-14">
            <Link
              href="/"
              className="mb-6 w-fit text-sm font-medium text-[#d4146e] transition-colors hover:text-[#a80f56]"
            >
              ← بازگشت به دسرها
            </Link>

            <span className="w-fit rounded-full bg-white/70 px-4 py-2 text-xs font-semibold text-[#d4146e] shadow-sm backdrop-blur-sm">
              {dessert.category}
            </span>

            <h1 className="mt-5 text-3xl font-bold leading-[1.4] text-[#4a1730] sm:text-4xl lg:text-5xl">
              {dessert.title}
            </h1>

            <p className="mt-5 text-sm leading-8 text-[#8a526d] sm:text-base sm:leading-9">
              {dessert.description}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-2xl border border-white/70 bg-white/60 p-4 text-center backdrop-blur-sm">
                <span className="block text-xs text-[#8a526d]">آماده‌سازی</span>
                <strong className="mt-1 block text-sm text-[#4a1730]">
                  {dessert.prepTime} دقیقه
                </strong>
              </div>

              <div className="rounded-2xl border border-white/70 bg-white/60 p-4 text-center backdrop-blur-sm">
                <span className="block text-xs text-[#8a526d]">پخت</span>
                <strong className="mt-1 block text-sm text-[#4a1730]">
                  {dessert.cookTime ? `${dessert.cookTime} دقیقه` : "بدون پخت"}
                </strong>
              </div>

              <div className="rounded-2xl border border-white/70 bg-white/60 p-4 text-center backdrop-blur-sm">
                <span className="block text-xs text-[#8a526d]">تعداد</span>
                <strong className="mt-1 block text-sm text-[#4a1730]">
                  {dessert.servings} نفر
                </strong>
              </div>

              <div className="rounded-2xl border border-white/70 bg-white/60 p-4 text-center backdrop-blur-sm">
                <span className="block text-xs text-[#8a526d]">سختی</span>
                <strong className="mt-1 block text-sm text-[#4a1730]">
                  {dessert.difficulty}
                </strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
