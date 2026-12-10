import Link from "next/link";

const links = [
  { href: "/", label: "خانه" },
  { href: "/#desserts", label: "دسرها" },
  { href: "/#categories", label: "دسته‌بندی‌ها" },
];

export default function Footer() {
  return (
    <footer className="mt-16 px-3 sm:px-5">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-t-[3rem] bg-linear-to-br from-[#d4146e] via-[#db2777] to-[#ec4899] px-6 pb-8 pt-12 text-white shadow-[0_-10px_40px_rgba(212,20,110,0.15)] sm:rounded-t-[4rem] sm:px-10 sm:pt-14 lg:px-16">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 text-xl font-bold backdrop-blur-sm">
                🍰
              </span>

              <div>
                <h2 className="text-xl font-bold">شیرین نگار</h2>
                <p className="mt-0.5 text-sm text-pink-100">
                  دنیای شیرین دسرها
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-md text-sm leading-8 text-pink-100">
              مجموعه‌ای از شیرینی‌ها و دسرهای خوشمزه با دستور پخت ساده و کاربردی
              برای لحظه‌هایی که دوست داری خودت طعم شیرین زندگی را بسازی.
            </p>
          </div>

          <div>
            <h3 className="text-base font-bold">دسترسی سریع</h3>

            <nav className="mt-4 flex flex-col items-start gap-3">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-pink-100 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="text-base font-bold">درباره شیرین نگار</h3>

            <p className="mt-4 text-sm leading-7 text-pink-100">
              جایی برای پیدا کردن ایده‌های خوشمزه و یاد گرفتن طرز تهیه دسرهای
              دوست‌داشتنی.
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 text-center">
          <p className="text-xs text-pink-100 sm:text-sm">
            ساخته شده با عشق برای عاشقان شیرینی و دسر ♥
          </p>

          <p className="mt-3 text-sm font-bold text-white">
            طراحی و توسعه: سینا آقاجانی
          </p>

          <p className="mt-2 text-xs text-pink-100 sm:text-sm">
            © {new Date().getFullYear()} Sina Aghajani. All Rights Reserved.
          </p>

          <p className="mt-2 text-xs text-pink-100">❤️ Made With S for N ❤️</p>
        </div>
      </div>
    </footer>
  );
}
