import { desserts } from "@/data/desserts";
import DessertCard from "@/components/dessert/DessertCard";

interface DessertGridProps {
  category?: string;
}

export default function DessertGrid({ category = "همه" }: DessertGridProps) {
  const filteredDesserts =
    category === "همه"
      ? desserts
      : desserts.filter((dessert) => dessert.category === category);

  return (
    <section id="desserts" className="px-3 py-10 sm:px-5 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <span className="text-sm font-semibold text-[#d4146e]">
              انتخاب‌های شیرین
            </span>

            <h2 className="mt-2 text-2xl font-bold text-[#4a1730] sm:text-3xl">
              {category === "همه" ? "محبوب‌ترین دسرها" : `دسرهای ${category}`}
            </h2>
          </div>

          <span className="hidden rounded-full bg-pink-100 px-4 py-2 text-xs font-medium text-[#d4146e] sm:block">
            {filteredDesserts.length} دستور خوشمزه
          </span>
        </div>

        {filteredDesserts.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredDesserts.map((dessert) => (
              <DessertCard key={dessert.id} dessert={dessert} />
            ))}
          </div>
        ) : (
          <div className="rounded-4xl border border-pink-200 bg-[#fff8fb] px-6 py-16 text-center">
            <p className="text-base font-semibold text-[#4a1730]">
              هنوز دسری در این دسته‌بندی وجود ندارد.
            </p>

            <p className="mt-2 text-sm text-[#8a526d]">
              به‌زودی دسرهای بیشتری به شیرین نگار اضافه می‌شوند.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
