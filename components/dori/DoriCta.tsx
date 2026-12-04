import { WA_DISPLAY, WA_MSG, waLink } from "./data";

const points = [
  "Konfirmasi harga final H-1 sebelum kirim",
  "Gratis ongkir Jabodetabek (umumnya min. 25 kg)",
  "Stok backup di setiap pengiriman",
];

export default function DoriCta() {
  return (
    <section id="pesan" className="scroll-mt-24 bg-lp-soft py-14 lg:py-20">
      <div className="mx-auto max-w-[1120px] px-5">
        <div className="relative overflow-hidden rounded-[28px] bg-lp-navy px-6 py-12 text-center text-white shadow-lp-lg sm:px-10 sm:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full bg-lp-teal/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-lp-wa/20 blur-3xl"
          />

          <div className="relative">
            <span className="text-xs font-extrabold uppercase tracking-[0.13em] text-[#7fe3ae]">
              Pesan Sekarang
            </span>
            <h2 className="mx-auto mt-3 max-w-2xl text-[clamp(1.6rem,4.2vw,2.25rem)] font-extrabold leading-tight tracking-tight">
              Pesan Langsung Chat WhatsApp Admin
            </h2>
            <p className="mx-auto mt-3 max-w-[58ch] text-base text-[#c8dde6]">
              Tidak perlu isi form — klik tombol di bawah, sebutkan kebutuhan kg
              dan kota Anda, admin langsung cek stok &amp; harga final hari ini.
            </p>

            <ul className="mx-auto mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2.5">
              {points.map((p) => (
                <li
                  key={p}
                  className="flex items-center gap-2.5 text-left text-[14.5px] text-[#dcebf1]"
                >
                  <span className="flex h-6 w-6 flex-none items-center justify-center rounded-lg bg-lp-teal text-[11px] text-white">
                    <i className="fa-solid fa-check" aria-hidden="true" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>

            <a
              href={waLink(WA_MSG.final)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-[56px] items-center justify-center gap-3 rounded-[14px] bg-lp-wa px-7 text-base font-extrabold text-white shadow-[0_10px_24px_rgba(29,168,81,.40)] transition hover:bg-lp-wa-dark active:scale-[.98] sm:text-[17px]"
            >
              <i className="fa-brands fa-whatsapp text-2xl" aria-hidden="true" />
              Chat WhatsApp Admin — {WA_DISPLAY}
            </a>
            <p className="mt-3 text-[13px] text-[#9fc6d4]">
              Balasan cepat di jam kerja · Tanya dulu juga boleh, tanpa
              komitmen.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
