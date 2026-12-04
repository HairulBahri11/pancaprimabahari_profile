import { WA_DISPLAY, WA_MSG, waLink } from "./data";

const contacts = [
  {
    icon: "fa-brands fa-whatsapp",
    label: `WhatsApp: ${WA_DISPLAY}`,
    href: waLink(),
  },
  {
    icon: "fa-solid fa-globe",
    label: "pancaprimabahari.com",
    href: "https://pancaprimabahari.com/",
  },
  {
    icon: "fa-solid fa-comment-dots",
    label: "Chat WhatsApp Admin",
    href: waLink(WA_MSG.order),
  },
  {
    icon: "fa-solid fa-calculator",
    label: "Kalkulator kebutuhan",
    href: "#harga",
    internal: true,
  },
];

const socials = [
  {
    icon: "fa-brands fa-instagram",
    label: "Instagram — @pancaprimaa",
    href: "https://www.instagram.com/pancaprimaa/",
  },
  {
    icon: "fa-brands fa-tiktok",
    label: "TikTok — @proteinmbg",
    href: "https://www.tiktok.com/@proteinmbg",
  },
  {
    icon: "fa-brands fa-tiktok",
    label: "TikTok — @supplierdorifillet",
    href: "https://www.tiktok.com/@supplierdorifillet",
  },
  {
    icon: "fa-brands fa-youtube",
    label: "YouTube — @pancaprimabahari",
    href: "https://www.youtube.com/@pancaprimabahari",
  },
];

function LinkList({
  items,
}: {
  items: { icon: string; label: string; href: string; internal?: boolean }[];
}) {
  return (
    <ul className="grid gap-1">
      {items.map((i) => (
        <li key={i.label}>
          <a
            href={i.href}
            {...(i.internal
              ? {}
              : { target: "_blank", rel: "noopener noreferrer" })}
            className="-ml-2 inline-flex min-h-10 items-center gap-2.5 rounded-lg px-2 font-semibold text-lp-teal-dark underline decoration-lp-teal/40 decoration-[1.5px] underline-offset-[3px] transition hover:bg-lp-surface2 hover:decoration-lp-teal"
          >
            <i className={`${i.icon} w-4 text-center`} aria-hidden="true" />
            {i.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function DoriFooter() {
  return (
    <footer className="pb-28 pt-12 text-[14.5px] text-lp-ink2 md:pb-10">
      <div className="mx-auto max-w-[1120px] px-5">
        <div className="grid gap-8 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <h4 className="mb-2.5 text-[15px] font-extrabold text-lp-ink">
              PT Panca Prima Bahari
            </h4>
            <p className="max-w-sm leading-relaxed">
              Produsen &amp; distributor dori fillet tangan pertama skala pabrik
              — mitra pasokan dapur MBG/SPPG, katering, restoran, dan reseller
              frozen food di Jabodetabek.
            </p>
          </div>
          <div>
            <h4 className="mb-2.5 text-[15px] font-extrabold text-lp-ink">
              Hubungi Kami
            </h4>
            <LinkList items={contacts} />
          </div>
          <div>
            <h4 className="mb-2.5 text-[15px] font-extrabold text-lp-ink">
              Ikuti Kami
            </h4>
            <LinkList items={socials} />
          </div>
        </div>

        <div className="mt-7 flex flex-wrap justify-between gap-x-5 gap-y-2 border-t border-lp-line pt-4 text-[13px] text-lp-ink3 md:pr-20">
          <span>
            &copy; 2026 PT Panca Prima Bahari — Ikan Dori Fillet Tangan
            Pertama, Skala Pabrik.
          </span>
          <span>
            Wilayah layanan utama: Jabodetabek · Harga final dikonfirmasi H-1.
          </span>
        </div>
      </div>
    </footer>
  );
}
