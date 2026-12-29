import { GLAZE_OPTIONS, formatIDR, waLink } from "./data";
import DoriCalculator from "./DoriCalculator";
import ZoomableImage from "./ZoomableImage";

const proofs = [
  {
    src: "/assset/dori/dori-timbangan.jpg",
    icon: "fa-scale-balanced",
    title: "Bukti Timbangan Nyata",
    text: "1 kemasan kami ditimbang langsung: 1,120 kg. Timbangan jujur, tanpa rekayasa.",
    alt: "Foto asli kemasan dori fillet di atas timbangan digital yang menunjukkan berat 1,120 kg",
  },
  {
    src: "/assset/dori/dori-closeup.jpg",
    icon: "fa-magnifying-glass",
    title: "Close-Up Fillet Asli",
    text: "Satu fillet utuh sebesar telapak tangan lebih — serat daging putih, bersih, tanpa duri.",
    alt: "Foto asli close-up satu fillet dori dipegang tangan, terlihat serat daging putih bersihnya",
  },
];

export default function DoriPricing() {
  return (
    <section id="harga" className="scroll-mt-24 bg-lp-soft py-14 lg:py-20">
      <div className="mx-auto max-w-[1120px] px-5">
        <div className="max-w-[680px]">
          <span className="text-xs font-extrabold uppercase tracking-[0.13em] text-lp-teal-dark">
            Harga Pabrik
          </span>
          <h2 className="mt-3 text-[clamp(1.6rem,4.2vw,2.25rem)] font-extrabold leading-tight tracking-tight text-lp-ink">
            Cuma 2 Pilihan. Jelas dari awal.
          </h2>
          <p className="mt-3 text-[16.5px] text-lp-ink2">
            Pilih sesuai kebutuhan: harga masuk paling murah, atau daging bersih
            paling banyak.
          </p>
        </div>

        {/* Price cards */}
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {GLAZE_OPTIONS.map((o) => (
            <article
              key={o.glaze}
              className={`relative flex flex-col gap-1.5 overflow-hidden rounded-[22px] bg-lp-surface p-6 shadow-lp sm:p-7 ${
                o.featured ? "border-2 border-lp-teal" : "border border-lp-line"
              }`}
            >
              {o.featured && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-lp-teal/15 blur-2xl"
                />
              )}
              <div className="relative flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wider ${
                    o.featured
                      ? "bg-lp-teal text-white"
                      : "bg-lp-surface2 text-lp-teal-dark"
                  }`}
                >
                  {o.tag}
                </span>
                {!o.inStock && (
                  <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-red-800">
                    Stok Habis
                  </span>
                )}
              </div>
              <h3 className="relative mt-3 text-lg font-bold text-lp-ink">
                {o.title}
              </h3>
              <p className="relative text-[2.4rem] font-extrabold leading-tight tabular-nums text-lp-ink">
                {formatIDR(o.price)}
                <span className="ml-1.5 text-base font-semibold text-lp-ink3">
                  /kg
                </span>
              </p>
              <p className="relative flex-1 whitespace-pre-line text-[14.5px] leading-relaxed text-lp-ink2">
                {o.description}
              </p>
              <a
                href={waLink(
                  o.inStock
                    ? `Halo Panca Prima Bahari, saya mau pesan dori fillet glaze ${o.glaze}% (${formatIDR(o.price)}/kg). Mohon info stoknya.`
                    : `Halo Panca Prima Bahari, stok dori fillet glaze ${o.glaze}% sedang habis. Mohon info kapan tersedia kembali.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="relative mt-4 inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-[14px] bg-lp-wa px-6 text-[15.5px] font-extrabold text-white shadow-[0_10px_24px_rgba(29,168,81,.35)] transition hover:bg-lp-wa-dark active:scale-[.98]"
              >
                <i
                  className="fa-brands fa-whatsapp text-xl"
                  aria-hidden="true"
                />
                {o.inStock ? `Pesan Glaze ${o.glaze}%` : "Tanya Stok Kembali"}
              </a>
            </article>
          ))}
        </div>

        <p className="pickup-note p-4" role="note">
          📦 <strong>Catatan pengambilan:</strong> untuk pengambilan kurang dari
          1 ton, harga belum termasuk sterofoam <strong>Rp70.000</strong>.
        </p>

        {/* Calculator + proof photos */}
        <div className="mt-5 grid gap-5 lg:grid-cols-[1.15fr_.85fr_.85fr]">
          <DoriCalculator />

          {proofs.map((p) => (
            <figure
              key={p.src}
              className="flex flex-col overflow-hidden rounded-[22px] border border-lp-line bg-lp-surface shadow-lp"
            >
              <div className="relative min-h-[280px] flex-1 bg-lp-surface2">
                <ZoomableImage
                  src={p.src}
                  alt={p.alt}
                  caption={`${p.title} — ${p.text}`}
                  width={1200}
                  height={1600}
                  sizes="(min-width: 1024px) 28vw, 100vw"
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="p-4 text-sm leading-relaxed text-lp-ink2">
                <b className="mb-0.5 flex items-center gap-2 text-[15px] text-lp-ink">
                  <i
                    className={`fa-solid ${p.icon} text-lp-teal`}
                    aria-hidden="true"
                  />
                  {p.title}
                </b>
                {p.text}
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-5 text-[13px] leading-relaxed text-lp-ink3">
          Harga mengikuti update pasar dan selalu dikonfirmasi admin H-1 sebelum
          kirim — tidak ada perubahan sepihak di nota. Minimal order pengiriman
          gratis umumnya 25 kg.
        </p>
      </div>
    </section>
  );
}
