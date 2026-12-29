import { GLAZE_OPTIONS, WA_MSG, formatIDR, waLink } from "./data";
import ZoomableImage from "./ZoomableImage";

export default function DoriHero() {
  return (
    <section id="atas" className="lp-hero-bg relative overflow-hidden">
      <div className="mx-auto grid max-w-[1120px] items-center gap-12 px-5 pb-20 pt-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-16 lg:pb-28 lg:pt-20">
        <div>
          <span className="inline-flex items-center gap-2.5 rounded-2xl border border-lp-line bg-lp-surface py-1.5 pl-1.5 pr-4 text-[13px] font-bold leading-snug text-lp-ink2 shadow-lp sm:rounded-full">
            <span className="shrink-0 whitespace-nowrap rounded-full bg-lp-wa px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
              Tangan Pertama
            </span>
            Langsung dari pabrik, tanpa makelar
          </span>

          <h1 className="mt-6 text-[clamp(2.1rem,5.6vw,3.4rem)] font-extrabold leading-[1.1] tracking-tight text-lp-ink">
            Dori Fillet{" "}
            <span className="relative whitespace-nowrap text-lp-teal-dark">
              Termurah
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 left-0 h-[5px] w-full rounded-full bg-lp-amber"
              />
            </span>
            , Langsung dari Pabrik Tangan Pertama.
          </h1>

          <p className="mt-6 max-w-[52ch] text-[17px] leading-relaxed text-lp-ink2">
            Tidak lewat distributor, tidak lewat makelar — harga yang Anda bayar
            adalah harga lantai produksi kami sendiri di Jabodetabek. Buat dapur
            MBG/SPPG, katering, restoran, dan reseller frozen food.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {GLAZE_OPTIONS.map((o) => (
              <div
                key={o.glaze}
                className="relative overflow-hidden rounded-[18px] bg-lp-navy p-5 text-white shadow-lp-lg"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-lp-teal/25 blur-2xl"
                />
                <p className="relative text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#9fc6d4]">
                  Glaze {o.glaze}% — {o.tag}
                </p>
                <p className="relative mt-1.5 text-[1.7rem] font-extrabold leading-tight tabular-nums">
                  {formatIDR(o.price)}
                  <span className="ml-1 text-sm font-semibold text-[#9fc6d4]">
                    /kg
                  </span>
                </p>
                <p className="relative whitespace-pre-line text-[12.5px] text-[#c8dde6]">
                  {o.glaze === 50
                    ? `minimal 100 kg\nDaging bersih ±${o.netGram} gram per kemasan 1 kg.`
                    : `Daging bersih ±${o.netGram} gram per kg`}
                </p>
                {!o.inStock && (
                  <p className="relative mt-2 inline-flex rounded-full bg-red-100 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-red-800">
                    Stok Habis
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={waLink(WA_MSG.factory)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-[14px] bg-lp-wa px-6 text-[15.5px] font-extrabold text-white shadow-[0_10px_24px_rgba(29,168,81,.35)] transition hover:bg-lp-wa-dark active:scale-[.98]"
            >
              <i className="fa-brands fa-whatsapp text-xl" aria-hidden="true" />
              Chat WhatsApp — Cek Stok Hari Ini
            </a>
            <a
              href="#harga"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[14px] border-[1.5px] border-lp-line bg-lp-surface px-6 text-[15.5px] font-extrabold text-lp-ink transition hover:border-lp-teal"
            >
              Lihat Harga
              <i
                className="fa-solid fa-arrow-down text-xs"
                aria-hidden="true"
              />
            </a>
          </div>

          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-lp-ink3">
            {[
              "Gratis ongkir Jabodetabek",
              "Balasan cepat di jam kerja",
              "Tanya dulu juga boleh",
            ].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <i
                  className="fa-solid fa-circle-check text-lp-teal"
                  aria-hidden="true"
                />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <figure>
          <div className="relative">
            <div className="overflow-hidden rounded-3xl border-[6px] border-lp-surface bg-lp-surface2 shadow-lp-lg">
              <ZoomableImage
                src="/assset/dori/dori-fillet-hero.jpg"
                alt="Foto asli tiga fillet dori beku di atas talenan kayu dengan daun hijau"
                caption="Foto asli: fillet dori beku kami, tanpa tulang & tanpa kulit, siap olah."
                width={1600}
                height={1200}
                sizes="(min-width: 1024px) 520px, 100vw"
                priority
                className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              />
            </div>

            <div className="absolute -bottom-5 left-3 flex max-w-[260px] items-center gap-3 rounded-2xl border border-lp-line bg-lp-surface p-3 pr-4 shadow-lp-lg sm:-left-5">
              <span className="flex h-[38px] w-[38px] flex-none items-center justify-center rounded-xl bg-lp-surface2 text-lp-teal">
                <i className="fa-solid fa-camera" aria-hidden="true" />
              </span>
              <p className="text-[13px] leading-snug text-lp-ink2">
                <b className="block text-sm text-lp-ink">
                  Foto Asli Produk Kami
                </b>
                Bukan foto stok — ini dori yang Anda terima
              </p>
            </div>
          </div>

          <figcaption className="mt-10 px-1 text-[13px] text-lp-ink3">
            Foto asli: fillet dori beku kami, tanpa tulang &amp; tanpa kulit,
            siap olah. Klik foto untuk memperbesar.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
