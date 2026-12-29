"use client";

import { useState } from "react";
import {
  GLAZE_OPTIONS,
  PRICE_BY_GLAZE,
  formatIDR,
  formatNum,
  waLink,
  type Glaze,
} from "./data";

const MAX_QTY = 100000;

export default function DoriCalculator() {
  const [glaze, setGlaze] = useState<Glaze>(50);
  // keep the raw string so the field can be emptied while typing
  const [qtyText, setQtyText] = useState("100");

  const parsed = parseFloat(qtyText);
  const qty = Number.isNaN(parsed) ? 1 : Math.min(Math.max(parsed, 1), MAX_QTY);

  const price = PRICE_BY_GLAZE[glaze];
  const net = qty * (1 - glaze / 100);
  const total = qty * price;

  const message =
    "Halo Panca Prima Bahari, saya mau pesan ikan dori fillet harga pabrik.\n\n" +
    `• Kebutuhan: ${formatNum(qty)} kg (glaze ${glaze}% — ${formatIDR(price)}/kg)\n` +
    `• Estimasi daging bersih: ${formatNum(net)} kg\n` +
    `• Estimasi total: ${formatIDR(total)} (ongkir Jabodetabek GRATIS)\n\n` +
    "Mohon info stok dan konfirmasi harga final H-1. Terima kasih.";

  const step = (delta: number) =>
    setQtyText(String(Math.min(Math.max(qty + delta, 1), MAX_QTY)));

  const stepBtn =
    "flex h-[50px] w-[50px] flex-none items-center justify-center rounded-xl border-[1.5px] border-lp-line bg-lp-surface2 text-lp-ink transition hover:border-lp-teal";

  return (
    <div className="flex flex-col rounded-[22px] border border-lp-line bg-lp-surface p-6 shadow-lp">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-lp-surface2 text-lp-teal">
          <i className="fa-solid fa-calculator" aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-[19px] font-bold leading-tight text-lp-ink">
            Hitung Kebutuhan Anda
          </h3>
          <p className="text-[13.5px] text-lp-ink3">
            Pilih glaze dan jumlah kg — totalnya langsung terlihat.
          </p>
        </div>
      </div>

      <fieldset className="mt-5">
        <legend className="mb-2 text-sm font-bold text-lp-ink">
          Pilih glaze
        </legend>
        <div className="flex flex-wrap gap-2">
          {GLAZE_OPTIONS.map((o) => (
            <button
              key={o.glaze}
              type="button"
              aria-pressed={glaze === o.glaze}
              onClick={() => setGlaze(o.glaze)}
              className="min-h-[46px] rounded-full border-[1.5px] border-lp-line bg-lp-surface2 px-4 text-[14.5px] font-extrabold text-lp-ink transition hover:border-lp-teal aria-pressed:border-lp-navy2 aria-pressed:bg-lp-navy2 aria-pressed:text-white"
            >
              Glaze {o.glaze}% · {formatIDR(o.price)}
              {!o.inStock && " · Stok Habis"}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-5">
        <label
          htmlFor="dori-qty"
          className="mb-2 block text-sm font-bold text-lp-ink"
        >
          Kebutuhan (kg)
        </label>
        <div className="flex gap-2.5">
          <input
            id="dori-qty"
            type="number"
            inputMode="numeric"
            min={1}
            max={MAX_QTY}
            step={1}
            value={qtyText}
            onChange={(e) => setQtyText(e.target.value)}
            onBlur={() => setQtyText(String(qty))}
            className="h-[50px] min-w-[100px] flex-1 rounded-xl border-[1.5px] border-lp-line bg-lp-surface px-3.5 text-[17px] font-bold tabular-nums text-lp-ink outline-none transition focus:border-lp-teal focus:ring-4 focus:ring-lp-teal/15"
          />
          <button
            type="button"
            onClick={() => step(-10)}
            aria-label="Kurangi 10 kg"
            className={stepBtn}
          >
            <i className="fa-solid fa-minus text-sm" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => step(10)}
            aria-label="Tambah 10 kg"
            className={stepBtn}
          >
            <i className="fa-solid fa-plus text-sm" aria-hidden="true" />
          </button>
        </div>
      </div>

      <dl
        aria-live="polite"
        className="mt-5 grid gap-1.5 rounded-[14px] bg-lp-surface2 p-4 text-[14.5px]"
      >
        <div className="flex justify-between gap-4">
          <dt className="text-lp-ink2">Daging bersih (glaze {glaze}%)</dt>
          <dd className="text-right font-bold tabular-nums text-lp-ink">
            {formatNum(net)} kg
          </dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-lp-ink2">Ongkir Jabodetabek</dt>
          <dd className="text-right font-bold text-lp-teal-dark">GRATIS</dd>
        </div>
        <div className="mt-1 flex items-baseline justify-between gap-4 border-t border-dashed border-lp-line pt-3">
          <dt className="text-base text-lp-ink2">Total estimasi</dt>
          <dd className="text-xl font-extrabold tabular-nums text-lp-teal-dark">
            {formatIDR(total)}
          </dd>
        </div>
      </dl>

      <a
        href={waLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-[14px] bg-lp-wa px-5 text-[15.5px] font-extrabold text-white shadow-[0_10px_24px_rgba(29,168,81,.35)] transition hover:bg-lp-wa-dark active:scale-[.98]"
      >
        <i className="fa-brands fa-whatsapp text-xl" aria-hidden="true" />
        Pesan Jumlah Ini via WhatsApp
      </a>
    </div>
  );
}
