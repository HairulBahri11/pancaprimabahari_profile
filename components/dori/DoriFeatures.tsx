const features = [
  {
    icon: "fa-industry",
    title: "Harga Lantai Pabrik",
    text: "Kami produksi & distribusi sendiri. Tanpa margin distributor dan makelar, harga jadi yang termurah di kelasnya.",
  },
  {
    icon: "fa-truck-fast",
    title: "Gratis Ongkir, Jam Fleksibel",
    text: "Gratis kirim se-Jabodetabek dengan armada berpendingin, dan jam kirim bisa diatur mengikuti jadwal dapur Anda.",
  },
  {
    icon: "fa-boxes-stacked",
    title: "Stok Backup + Garansi",
    text: "Setiap kiriman ada cadangan — dipakai bila perlu, tidak terpakai kami ambil kembali. Barang tak sesuai spek? Kami ganti.",
  },
  {
    icon: "fa-hand-holding-dollar",
    title: "Bisa Tempo",
    text: "Mitra rutin bisa bayar tempo, tidak harus lunas di muka. Pasokan jalan terus, arus kas tetap lega.",
  },
];

export default function DoriFeatures() {
  return (
    <section id="keunggulan" className="scroll-mt-24 py-14 lg:py-20">
      <div className="mx-auto max-w-[1120px] px-5">
        <div className="max-w-[680px]">
          <span className="text-xs font-extrabold uppercase tracking-[0.13em] text-lp-teal-dark">
            Kenapa dari Kami
          </span>
          <h2 className="mt-3 text-[clamp(1.6rem,4.2vw,2.25rem)] font-extrabold leading-tight tracking-tight text-lp-ink">
            4 Alasan Pembeli Pindah ke Pabrik Langsung
          </h2>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <article
              key={f.title}
              className="group rounded-[18px] border border-lp-line bg-lp-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-lp-teal hover:shadow-lp"
            >
              <span className="mb-4 flex h-[50px] w-[50px] items-center justify-center rounded-[14px] bg-lp-surface2 text-xl text-lp-teal transition group-hover:bg-lp-teal group-hover:text-white">
                <i className={`fa-solid ${f.icon}`} aria-hidden="true" />
              </span>
              <h3 className="text-lg font-bold text-lp-ink">{f.title}</h3>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-lp-ink2">
                {f.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
