"use client";

import Image from "next/image";
import { useState } from "react";

const whatsappNumber = "6285648800199";
const promoVideoUrl =
  "https://res.cloudinary.com/duhw6bfck/video/upload/q_auto/f_auto/v1796344552/WhatsApp_Video_2026-12-03_at_20.33.06_eqaem0.mp4";

const glazeOptions = [
  {
    glaze: 50,
    price: 29000,
    description: "Minimal 100kg. Daging bersih ±420 gram daging bersih per kg",
  },
  { glaze: 10, price: 52500, description: "±900 gram daging bersih per kg" },
];

const benefits = [
  {
    title: "Harga langsung dari pabrik",
    description: "Pasokan langsung tanpa perantara distributor atau makelar.",
  },
  {
    title: "Pengiriman Jabodetabek",
    description:
      "Gratis ongkir dengan armada berpendingin; jadwal bisa disesuaikan.",
  },
  {
    title: "Stok backup dan garansi",
    description:
      "Ada stok cadangan di setiap pengiriman. Produk yang tidak sesuai spesifikasi akan diganti.",
  },
  {
    title: "Tempo untuk mitra rutin",
    description:
      "Mitra rutin dapat mendiskusikan skema pembayaran tempo dengan admin.",
  },
];

function formatRupiah(amount: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function makeWhatsAppUrl(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export default function DoriProductLanding() {
  const [selectedGlaze, setSelectedGlaze] = useState(50);
  const [quantity, setQuantity] = useState("100");
  const selectedOption =
    glazeOptions.find((option) => option.glaze === selectedGlaze) ??
    glazeOptions[0];
  const parsedQuantity = Number(quantity);
  const safeQuantity = Number.isFinite(parsedQuantity)
    ? Math.min(100000, Math.max(1, parsedQuantity))
    : 1;
  const netWeight = safeQuantity * (1 - selectedGlaze / 100);
  const total = safeQuantity * selectedOption.price;
  const orderUrl = makeWhatsAppUrl(
    [
      "Halo Panca Prima Bahari, saya mau pesan ikan dori fillet harga pabrik.",
      "",
      `• Kebutuhan: ${safeQuantity} kg (glaze ${selectedGlaze}% — ${formatRupiah(selectedOption.price)}/kg)`,
      `• Estimasi daging bersih: ${new Intl.NumberFormat("id-ID").format(netWeight)} kg`,
      `• Estimasi total: ${formatRupiah(total)}`,
      "• Kota pengiriman: ",
      "",
      "Mohon info stok dan konfirmasi harga final H-1. Terima kasih.",
    ].join("\n"),
  );
  const directOrderUrl = makeWhatsAppUrl(
    "Halo Panca Prima Bahari, saya mau pesan ikan dori fillet harga pabrik. Mohon info stok dan harga final hari ini.",
  );

  function changeQuantity(value: string) {
    setQuantity(value.replace(/\D/g, "").slice(0, 6));
  }

  function adjustQuantity(amount: number) {
    setQuantity(String(Math.min(100000, Math.max(1, safeQuantity + amount))));
  }

  return (
    <div className="min-h-screen bg-[#f3f8fa] text-[#102b3b]">
      <div className="bg-[#092a40] text-sm text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-5 py-2.5 sm:px-8">
          <p>
            <strong>PT Panca Prima Bahari</strong>
            <span className="text-sky-100">
              {" "}
              · Dori fillet langsung dari pabrik
            </span>
          </p>
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-emerald-300 hover:text-white"
          >
            WhatsApp 0856-4880-0199
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-30 border-b border-[#d9e6eb] bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-3 sm:px-8">
          <a href="#atas" className="flex min-w-0 items-center gap-3">
            <Image
              src="/assset/logo.png"
              alt="Logo Panca Prima Bahari"
              width={46}
              height={46}
              className="h-11 w-11 shrink-0 object-contain"
            />
            <span className="min-w-0">
              <span className="block truncate text-sm font-extrabold sm:text-base">
                Panca Prima Bahari
              </span>
              <span className="hidden text-xs text-[#6b8795] sm:block">
                Supplier Dori Tangan Pertama
              </span>
            </span>
          </a>
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-7 text-sm font-semibold text-[#547080] md:flex"
          >
            <a className="hover:text-[#087b83]" href="#harga">
              Harga
            </a>
            <a className="hover:text-[#087b83]" href="#keunggulan">
              Keunggulan
            </a>
            <a className="hover:text-[#087b83]" href="#video">
              Video
            </a>
          </nav>
          <a
            href={directOrderUrl}
            target="_blank"
            rel="noreferrer"
            className="shrink-0 rounded-xl bg-[#159653] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#117c43] sm:px-5 sm:text-sm"
          >
            Chat WhatsApp
          </a>
        </div>
      </header>

      <main id="atas">
        <section className="overflow-hidden bg-[radial-gradient(ellipse_at_82%_15%,rgba(28,153,159,0.17),transparent_38%),linear-gradient(180deg,#e8f2f5_0%,#f3f8fa_100%)]">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#cbdfe5] bg-white/80 p-1.5 pr-4 text-xs font-semibold text-[#496878] shadow-sm">
                <span className="rounded-full bg-[#0b7d83] px-3 py-1.5 text-[10px] font-extrabold tracking-[0.12em] text-white">
                  TANGAN PERTAMA
                </span>
                Langsung dari pabrik, tanpa makelar
              </div>
              <h1 className="max-w-3xl text-4xl font-black leading-[1.08] tracking-[-0.045em] text-[#092a40] sm:text-5xl lg:text-[3.6rem]">
                Dori fillet harga pabrik,{" "}
                <span className="text-[#0b7d83]">langsung ke dapur Anda.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-[#526f7e] sm:text-lg sm:leading-8">
                Pasokan untuk dapur MBG/SPPG, katering, restoran, dan reseller
                frozen food. Harga transparan dari lantai produksi kami di
                Jabodetabek.
              </p>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {glazeOptions.map((option) => (
                  <div
                    key={option.glaze}
                    className="rounded-2xl bg-[#092a40] p-5 text-white shadow-[0_16px_40px_rgba(9,42,64,0.16)]"
                  >
                    <p className="text-xs font-bold uppercase tracking-[0.1em] text-sky-200">
                      Glaze {option.glaze}% ·{" "}
                      {option.glaze === 50
                        ? "Paling ekonomis"
                        : "Daging terbanyak"}
                    </p>
                    <p className="mt-1 text-3xl font-black tracking-tight">
                      {formatRupiah(option.price)}
                      <span className="ml-1 text-sm font-semibold text-sky-100">
                        /kg
                      </span>
                    </p>
                    <p className="mt-1 text-xs text-slate-300">
                      {option.description}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={directOrderUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#159653] px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-emerald-900/10 transition hover:-translate-y-0.5 hover:bg-[#117c43]"
                >
                  Pesan via WhatsApp
                </a>
                <a
                  href="#harga"
                  className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#cbdde3] bg-white px-6 py-3 text-sm font-bold text-[#16394d] hover:border-[#0b7d83] hover:text-[#0b7d83]"
                >
                  Hitung kebutuhan
                </a>
              </div>
              <p className="mt-4 text-xs leading-5 text-[#6b8795]">
                Gratis ongkir Jabodetabek · Umumnya minimal order 25 kg · Harga
                final dikonfirmasi admin H-1
              </p>
            </div>
            <figure className="relative mx-auto w-full max-w-xl">
              <div className="absolute -inset-4 rounded-[2rem] bg-[#0b7d83]/10 blur-2xl" />
              <div className="relative overflow-hidden rounded-[1.75rem] border-[7px] border-white bg-white shadow-[0_28px_70px_rgba(9,42,64,0.18)]">
                <Image
                  src="/assset/Fresh Dorry.png"
                  alt="Dori fillet segar dari Panca Prima Bahari"
                  width={900}
                  height={720}
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 text-center text-xs font-medium text-[#6b8795]">
                Dori fillet pilihan · diproses dan dikirim dalam kondisi beku
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="harga" className="scroll-mt-24 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0b7d83]">
                Harga jelas dari awal
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-[#092a40] sm:text-4xl">
                Cukup dua pilihan glaze
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#617d8b] sm:text-base">
                Pilih sesuai kebutuhan menu dan anggaran. Harga dapat mengikuti
                pasar; admin mengonfirmasi harga final sebelum pengiriman.
              </p>
            </div>

            <div className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {glazeOptions.map((option) => (
                  <article
                    key={option.glaze}
                    className={`rounded-2xl border bg-white p-6 shadow-sm ${
                      selectedGlaze === option.glaze
                        ? "border-[#0b7d83] ring-2 ring-[#0b7d83]/10"
                        : "border-[#d9e6eb]"
                    }`}
                  >
                    <span className="inline-flex rounded-full bg-[#eaf3f5] px-3 py-1 text-xs font-bold text-[#0b7078]">
                      Glaze {option.glaze}% ·{" "}
                      {option.glaze === 50
                        ? "Paling ekonomis"
                        : "Daging terbanyak"}
                    </span>
                    <p className="mt-3 text-3xl font-black tracking-tight text-[#092a40]">
                      {formatRupiah(option.price)}
                      <span className="ml-1 text-sm font-semibold text-[#718a96]">
                        /kg
                      </span>
                    </p>
                    <p className="mt-1 text-sm text-[#617d8b]">
                      {option.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedGlaze(option.glaze)}
                      aria-pressed={selectedGlaze === option.glaze}
                      className="mt-5 min-h-10 rounded-lg border border-[#d5e3e8] px-4 text-sm font-bold text-[#21485b] transition hover:border-[#0b7d83] hover:text-[#0b7d83]"
                    >
                      Pilih glaze {option.glaze}%
                    </button>
                  </article>
                ))}
              </div>

              <div className="rounded-2xl border border-[#d9e6eb] bg-white p-5 shadow-sm sm:p-7">
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#0b7d83]">
                  Kalkulator kebutuhan
                </p>
                <h3 className="mt-2 text-xl font-extrabold text-[#092a40]">
                  Hitung estimasi pesanan
                </h3>
                <p className="mt-1 text-sm text-[#718a96]">
                  Pilih glaze dan jumlah kilogram untuk melihat estimasi.
                </p>

                <div className="mt-6">
                  <span className="mb-2 block text-sm font-bold text-[#29495a]">
                    Pilih glaze
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {glazeOptions.map((option) => (
                      <button
                        key={option.glaze}
                        type="button"
                        onClick={() => setSelectedGlaze(option.glaze)}
                        aria-pressed={selectedGlaze === option.glaze}
                        className={`min-h-11 rounded-full border px-4 text-sm font-bold transition ${
                          selectedGlaze === option.glaze
                            ? "border-[#092a40] bg-[#092a40] text-white"
                            : "border-[#d5e3e8] bg-[#f4f8f9] text-[#29495a] hover:border-[#0b7d83]"
                        }`}
                      >
                        Glaze {option.glaze}% · {formatRupiah(option.price)}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="dori-quantity"
                    className="mb-2 block text-sm font-bold text-[#29495a]"
                  >
                    Kebutuhan (kg)
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="dori-quantity"
                      type="number"
                      min="1"
                      max="100000"
                      step="1"
                      inputMode="numeric"
                      value={quantity}
                      onChange={(event) => changeQuantity(event.target.value)}
                      onBlur={() =>
                        setQuantity(String(Math.round(safeQuantity)))
                      }
                      className="min-h-12 min-w-0 flex-1 rounded-xl border border-[#d5e3e8] bg-white px-4 text-base font-bold text-[#102b3b] outline-none transition focus:border-[#0b7d83] focus:ring-4 focus:ring-[#0b7d83]/10"
                    />
                    <button
                      type="button"
                      onClick={() => adjustQuantity(-10)}
                      aria-label="Kurangi 10 kilogram"
                      className="min-h-12 w-12 rounded-xl border border-[#d5e3e8] bg-[#f4f8f9] text-xl font-bold text-[#29495a] hover:border-[#0b7d83]"
                    >
                      −
                    </button>
                    <button
                      type="button"
                      onClick={() => adjustQuantity(10)}
                      aria-label="Tambah 10 kilogram"
                      className="min-h-12 w-12 rounded-xl border border-[#d5e3e8] bg-[#f4f8f9] text-xl font-bold text-[#29495a] hover:border-[#0b7d83]"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div
                  aria-live="polite"
                  className="mt-5 rounded-xl bg-[#eff6f7] p-4 sm:p-5"
                >
                  <div className="flex justify-between gap-4 py-1.5 text-sm">
                    <span className="text-[#617d8b]">
                      Estimasi daging bersih (glaze {selectedGlaze}%)
                    </span>
                    <strong className="text-right text-[#29495a]">
                      {new Intl.NumberFormat("id-ID", {
                        maximumFractionDigits: 1,
                      }).format(netWeight)}{" "}
                      kg
                    </strong>
                  </div>
                  <div className="flex justify-between gap-4 py-1.5 text-sm">
                    <span className="text-[#617d8b]">Ongkir Jabodetabek</span>
                    <strong className="text-[#0b7d83]">Gratis*</strong>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-4 border-t border-dashed border-[#c8dce2] pt-3">
                    <span className="text-sm font-bold text-[#29495a]">
                      Estimasi total
                    </span>
                    <strong className="text-xl font-black text-[#0b7d83]">
                      {formatRupiah(total)}
                    </strong>
                  </div>
                </div>

                <a
                  href={orderUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 flex min-h-12 w-full items-center justify-center rounded-xl bg-[#159653] px-5 py-3 text-center text-sm font-extrabold text-white transition hover:bg-[#117c43]"
                >
                  Pesan jumlah ini via WhatsApp
                </a>
                <p className="mt-3 text-xs leading-5 text-[#718a96]">
                  *Gratis ongkir Jabodetabek umumnya untuk minimal 25 kg.
                  Konfirmasi harga dan ongkir ke admin sebelum transaksi.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="keunggulan"
          className="scroll-mt-24 border-y border-[#e0eaee] bg-white py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-9 max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0b7d83]">
                Kenapa dari kami
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-[#092a40] sm:text-4xl">
                Pasokan yang mendukung dapur Anda
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit, index) => (
                <article
                  key={benefit.title}
                  className="rounded-2xl border border-[#dce8ec] bg-[#f8fbfc] p-5 sm:p-6"
                >
                  <span className="text-xs font-extrabold tracking-[0.15em] text-[#0b7d83]">
                    0{index + 1}
                  </span>
                  <h3 className="mt-4 text-base font-extrabold text-[#12374b]">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#617d8b]">
                    {benefit.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="video" className="scroll-mt-24 py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#0b7d83]">
                Lihat produk kami
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-[#092a40] sm:text-4xl">
                Dori fillet, dari pabrik ke pelanggan
              </h2>
              <p className="mt-4 text-base leading-7 text-[#617d8b]">
                Kenali produk Dori Panca Prima Bahari lewat video promosi kami.
                Tanyakan ketersediaan stok dan jadwal pengiriman langsung ke
                admin.
              </p>
              <a
                href={directOrderUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex min-h-12 items-center justify-center rounded-xl bg-[#159653] px-5 py-3 text-sm font-extrabold text-white hover:bg-[#117c43]"
              >
                Tanya stok via WhatsApp
              </a>
            </div>
            <div className="overflow-hidden rounded-2xl border border-[#d7e5e9] bg-[#092a40] p-2 shadow-[0_20px_60px_rgba(9,42,64,0.14)] sm:p-3">
              <video
                src={promoVideoUrl}
                controls
                playsInline
                preload="metadata"
                poster="/assset/Fresh%20Dorry.png"
                aria-label="Video promosi Dori fillet Panca Prima Bahari"
                className="aspect-video w-full rounded-xl bg-black object-contain"
              />
            </div>
          </div>
        </section>

        <section className="px-5 pb-16 sm:px-8 sm:pb-20">
          <div className="mx-auto max-w-7xl rounded-[1.75rem] bg-[#092a40] px-6 py-10 text-center text-white shadow-[0_24px_60px_rgba(9,42,64,0.18)] sm:px-10 sm:py-14">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-emerald-300">
              Siap pesan?
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              Cek stok dan harga hari ini
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-sky-100 sm:text-base">
              Sampaikan kebutuhan kilogram dan kota tujuan Anda. Admin akan
              membantu cek stok, ongkir, dan konfirmasi harga final sebelum
              pengiriman.
            </p>
            <a
              href={directOrderUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-xl bg-[#1da85b] px-6 py-3 text-sm font-extrabold text-white hover:bg-[#14803e]"
            >
              Chat WhatsApp · 0856-4880-0199
            </a>
            <p className="mt-3 text-xs text-sky-200">
              Tanya dulu juga boleh, tanpa komitmen.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#d9e6eb] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 text-sm text-[#617d8b] sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-extrabold text-[#12374b]">
              PT Panca Prima Bahari
            </p>
            <p className="mt-1 max-w-xl leading-6">
              Produsen dan distributor dori fillet tangan pertama untuk
              MBG/SPPG, katering, restoran, dan reseller frozen food.
            </p>
          </div>
          <p className="text-xs leading-5 md:text-right">
            © 2026 PT Panca Prima Bahari
            <br />
            Harga final dikonfirmasi admin sebelum pengiriman.
          </p>
        </div>
      </footer>
    </div>
  );
}
