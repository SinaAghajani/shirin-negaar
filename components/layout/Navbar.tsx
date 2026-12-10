import Link from "next/link";
import BackgroundMusic from "@/components/layout/BackgroundMusic";

const navigation = [
  { href: "/", label: "خانه" },
  { href: "/#desserts", label: "دسرها" },
  { href: "/#categories", label: "دسته‌بندی‌ها" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-5">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between rounded-2xl border border-pink-200/70 bg-white/90 px-4 shadow-[0_8px_30px_rgba(212,20,110,0.12)] backdrop-blur-xl sm:h-18 sm:px-6">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="group flex items-center gap-2"
            aria-label="شیرین نگار"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-pink-400 to-[#d4146e] text-lg text-white shadow-md shadow-pink-200 transition-transform duration-300 group-hover:rotate-6">
              🍰
            </span>

            <span className="text-lg font-bold text-[#4a1730] sm:text-xl">
              شیرین نگار
            </span>
          </Link>

          <BackgroundMusic />
        </div>

        <div className="hidden items-center gap-1 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-xl px-4 py-2.5 text-sm font-medium text-[#8a526d] transition-all duration-200 hover:bg-pink-100 hover:text-[#d4146e]"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <Link
          href="/#desserts"
          className="rounded-xl bg-[#d4146e] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-pink-200 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#a80f56] hover:shadow-lg hover:shadow-pink-200 sm:px-5"
        >
          <span className="hidden text-amber-100 sm:inline">
            دستورهای خوشمزه
          </span>
          <span className="sm:hidden">دسرها</span>
        </Link>
      </nav>
    </header>
  );
}
