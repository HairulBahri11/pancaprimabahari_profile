import Image from "next/image";
import { WA_DISPLAY, WA_MSG, waLink } from "./data";

const links = [
  { href: "#video", label: "Video" },
  { href: "#harga", label: "Harga" },
  { href: "#keunggulan", label: "Keunggulan" },
];

export default function DoriHeader() {
  return (
    <>
      <div className="bg-lp-navy text-[13px] text-[#cfe6ee]">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-x-5 gap-y-1 px-5 py-2">
          <p>
            <i
              className="fa-solid fa-industry mr-2 text-[#7fe3ae]"
              aria-hidden="true"
            />
            <strong className="text-white">PT Panca Prima Bahari</strong> —
            Pabrik dori fillet tangan pertama, Jabodetabek
          </p>
          <a
            href={waLink(WA_MSG.stock)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-bold text-[#7fe3ae] hover:text-white"
          >
            <i className="fa-brands fa-whatsapp" aria-hidden="true" />
            WhatsApp {WA_DISPLAY}
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-lp-line bg-lp-bg/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1120px] items-center gap-4 px-5 py-2.5">
          <div className="flex items-center gap-3">
            <Image
              src="/assset/logo.png"
              alt=""
              width={55}
              height={55}
              className="h-[52px] w-[52px] flex-none object-contain"
            />
            <span className="leading-tight">
              <b className="block text-[15.5px] font-extrabold text-lp-ink">
                Panca Prima Bahari
              </b>
              <span className="hidden text-xs text-lp-ink3 sm:block">
                Supplier Dori Tangan Pertama
              </span>
            </span>
          </div>

          <nav
            aria-label="Navigasi utama"
            className="ml-auto hidden items-center gap-0.5 md:flex"
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-lp-ink2 transition hover:bg-lp-surface2 hover:text-lp-ink"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <a
            href={waLink(WA_MSG.order)}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto inline-flex min-h-11 items-center gap-2 rounded-xl bg-lp-wa px-4 text-sm font-extrabold text-white shadow-[0_8px_20px_rgba(29,168,81,.30)] transition hover:bg-lp-wa-dark md:ml-1.5"
          >
            <i className="fa-brands fa-whatsapp text-lg" aria-hidden="true" />
            <span className="hidden sm:inline">Chat WhatsApp</span>
            <span className="sm:hidden">Chat</span>
          </a>
        </div>
      </header>
    </>
  );
}
