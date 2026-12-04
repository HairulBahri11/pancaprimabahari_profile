export const WA_NUMBER = "6285648800199";
export const WA_DISPLAY = "0856-4880-0199";

export const VIDEO_URL =
  "https://res.cloudinary.com/duhw6bfck/video/upload/q_auto/f_auto/v1796344552/WhatsApp_Video_2026-12-03_at_20.33.06_eqaem0.mp4";

export type Glaze = 50 | 10;

export const GLAZE_OPTIONS: {
  glaze: Glaze;
  price: number;
  tag: string;
  title: string;
  netGram: number;
  description: string;
  featured: boolean;
}[] = [
  {
    glaze: 50,
    price: 27500,
    tag: "Paling Ekonomis",
    title: "Dori Fillet Glaze 50%",
    netGram: 500,
    description:
      "Daging bersih ±500 gram per kemasan 1 kg. Pilihan tepat untuk volume besar dan budget ketat.",
    featured: false,
  },
  {
    glaze: 10,
    price: 52500,
    tag: "Daging Terbanyak",
    title: "Dori Fillet Glaze 10%",
    netGram: 900,
    description:
      "Daging bersih ±900 gram per kemasan 1 kg. Es paling tipis — paling efisien per porsi masakan.",
    featured: true,
  },
];

export const PRICE_BY_GLAZE: Record<Glaze, number> = {
  50: 27500,
  10: 52500,
};

export function waLink(message?: string) {
  const base = `https://wa.me/${WA_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const WA_MSG = {
  stock: "Halo Panca Prima Bahari, saya mau tanya stok ikan dori fillet.",
  order: "Halo Panca Prima Bahari, saya mau pesan ikan dori fillet.",
  factory:
    "Halo Panca Prima Bahari, saya mau pesan ikan dori fillet harga pabrik.",
  final:
    "Halo Panca Prima Bahari, saya mau pesan ikan dori fillet harga pabrik. Mohon info stok dan harga final hari ini.",
};

export function formatIDR(n: number) {
  return "Rp" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export function formatNum(n: number) {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
