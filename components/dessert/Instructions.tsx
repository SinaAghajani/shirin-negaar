interface InstructionsProps {
  instructions: string[];
}

export default function Instructions({ instructions }: InstructionsProps) {
  return (
    <section className="rounded-4xl border border-pink-200/70 bg-[#fff8fb] p-6 shadow-[0_8px_30px_rgba(212,20,110,0.06)] sm:p-8">
      <div className="mb-7">
        <span className="text-sm font-semibold text-[#d4146e]">قدم به قدم</span>

        <h2 className="mt-2 text-2xl font-bold text-[#4a1730]">طرز تهیه</h2>
      </div>

      <ol className="space-y-5">
        {instructions.map((instruction, index) => (
          <li key={`${instruction}-${index}`} className="relative flex gap-4">
            <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-[#ec4899] to-[#d4146e] text-sm font-bold text-white shadow-md shadow-pink-200">
              {index + 1}
            </div>

            <div className="flex-1 rounded-2xl border border-pink-100 bg-[#ffeaf2] px-4 py-3.5 text-sm leading-8 text-[#6d304d]">
              {instruction}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
