import Image from "next/image";

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 mx-auto mt-4 w-[95%] max-w-6xl rounded-2xl glass">
      <nav className="flex h-16 items-center justify-between px-4 md:px-6">
        <a href="#top" className="flex items-center gap-2.5 text-sm font-semibold tracking-[0.15em] text-white">
          <span className="h-11 w-[70px] shrink-0">
            <Image
              src="/images/logo.png/logo_nav_cropped.png"
              alt="Logo Novera Drone"
              width={140}
              height={88}
              className="h-full w-full object-contain brightness-0 invert"
            />
          </span>
          <span className="hidden sm:inline">NOVERA DRONE</span>
        </a>
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-white/15 bg-white/5 p-1 md:flex">
            <a
              href="#portfolio"
              className="rounded-full px-4 py-1.5 text-sm text-slate-200 transition hover:bg-white/10 hover:text-white"
            >
              Portfolio
            </a>
            <a
              href="#contact"
              className="rounded-full px-4 py-1.5 text-sm text-slate-200 transition hover:bg-white/10 hover:text-white"
            >
              Contact
            </a>
          </div>
          <a
            href="#contact"
            className="rounded-full bg-blue-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-400"
          >
            Demander un devis
          </a>
        </div>
      </nav>
    </header>
  );
}
