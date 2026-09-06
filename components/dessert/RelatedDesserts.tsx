import { desserts } from "@/data/desserts";
import DessertCard from "./DessertCard";

interface RelatedDessertsProps {
  currentSlug: string;
  category: string;
}

export default function RelatedDesserts({
  currentSlug,
  category,
}: RelatedDessertsProps) {
  const relatedDesserts = desserts
    .filter(
      (dessert) =>
        dessert.slug !== currentSlug && dessert.category === category,
    )
    .slice(0, 4);

  if (relatedDesserts.length === 0) {
    return null;
  }

  return (
    <section className="px-3 py-10 sm:px-5 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <span className="text-sm font-semibold text-[#d4146e]">
            شاید این‌ها را هم دوست داشته باشی
          </span>

          <h2 className="mt-2 text-2xl font-bold text-[#4a1730] sm:text-3xl">
            دسرهای مشابه
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {relatedDesserts.map((dessert) => (
            <DessertCard key={dessert.id} dessert={dessert} />
          ))}
        </div>
      </div>
    </section>
  );
}
