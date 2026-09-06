import Link from "next/link";

export default function Hero() {
  return (
    <section className="px-3 pb-8 pt-6 sm:px-5 sm:pb-12 sm:pt-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-4xl bg-linear-to-br from-[#ffe0ec] via-[#ffd1e3] to-[#fbcfe8] px-5 py-16 shadow-[0_15px_50px_rgba(212,20,110,0.12)] sm:rounded-[3rem] sm:px-10 sm:py-24 lg:px-20">
        <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-[#ec4899]/15 blur-2xl" />
        <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#d4146e]/10 blur-3xl" />

        <div className="relative mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full border border-pink-300/60 bg-white/60 px-4 py-2 text-xs font-semibold text-[#d4146e] shadow-sm backdrop-blur-sm sm:text-sm">
            خوشمزه‌ها اینجا منتظر تو هستند 🍰
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-[1.35] tracking-tight text-[#4a1730] sm:text-5xl lg:text-6xl">
            شیرینی زندگی را
            <span className="mt-2 block bg-linear-to-l from-[#a80f56] via-[#d4146e] to-[#ec4899] bg-clip-text text-transparent">
              با نگار بچش :)
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#8a526d] sm:text-base sm:leading-9 lg:text-lg">
            بهترین دسرها و شیرینی‌ها را پیدا کن، دستور پختشان را یاد بگیر و
            آشپزی را به یک تجربه شیرین و دوست‌داشتنی تبدیل کن.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="#desserts"
              className="w-full rounded-2xl bg-[#d4146e] px-7 py-3.5 text-sm font-bold text-amber-100 shadow-lg shadow-pink-300/50 transition-all duration-300 hover:-translate-y-1 hover:bg-[#a80f56] hover:text-amber-100 hover:shadow-xl sm:w-auto"
            >
              دیدن دسرها
            </Link>

            <Link
              href="#categories"
              className="w-full rounded-2xl border border-pink-300 bg-white/60 px-7 py-3.5 text-sm font-semibold text-[#d4146e] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white sm:w-auto"
            >
              دسته‌بندی‌ها
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
