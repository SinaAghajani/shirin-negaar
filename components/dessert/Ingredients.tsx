interface IngredientsProps {
  ingredients: string[];
}

export default function Ingredients({ ingredients }: IngredientsProps) {
  return (
    <section className="rounded-4xl border border-pink-200/70 bg-[#fff8fb] p-6 shadow-[0_8px_30px_rgba(212,20,110,0.06)] sm:p-8">
      <div className="mb-6">
        <span className="text-sm font-semibold text-[#d4146e]">
          چیزهایی که نیاز داری
        </span>

        <h2 className="mt-2 text-2xl font-bold text-[#4a1730]">مواد لازم</h2>
      </div>

      <ul className="grid gap-3 sm:grid-cols-2">
        {ingredients.map((ingredient, index) => (
          <li
            key={`${ingredient}-${index}`}
            className="flex items-center gap-3 rounded-2xl border border-pink-100 bg-[#ffeaf2] px-4 py-3.5 text-sm text-[#6d304d]"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#d4146e] text-xs font-bold text-white">
              {index + 1}
            </span>

            <span>{ingredient}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
