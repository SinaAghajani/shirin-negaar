import type { Ingredient } from "@/types/dessert";

interface IngredientsProps {
  ingredients: Ingredient[];
}

export default function Ingredients({ ingredients }: IngredientsProps) {
  return (
    <section className="rounded-3xl border border-pink-200/70 bg-[#fff8fb] p-4 shadow-[0_8px_30px_rgba(212,20,110,0.06)] sm:rounded-4xl sm:p-8">
      <div className="mb-4 sm:mb-6">
        <span className="text-xs font-semibold text-[#d4146e] sm:text-sm">
          چیزهایی که نیاز داری
        </span>

        <h2 className="mt-1.5 text-xl font-bold text-[#4a1730] sm:mt-2 sm:text-2xl">
          مواد لازم
        </h2>
      </div>

      <ul className="flex flex-col gap-2.5 sm:grid sm:grid-cols-2 sm:gap-3">
        {ingredients.map((ingredient, index) => (
          <li
            key={`${ingredient.name}-${index}`}
            className="flex items-start gap-3 rounded-2xl border border-pink-100 bg-[#ffeaf2] px-3.5 py-3 text-sm text-[#6d304d] sm:items-center sm:px-4 sm:py-3.5"
          >
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#d4146e] text-[11px] font-bold text-white sm:mt-0 sm:h-7 sm:w-7 sm:text-xs">
              {index + 1}
            </span>

            <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
              <span className="wrap-break-word font-medium leading-6 text-[#4a1730]">
                {ingredient.name}
              </span>

              <span className="w-fit shrink-0 rounded-full bg-white/70 px-2.5 py-1 text-xs font-semibold text-[#d4146e]">
                {ingredient.amount}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}