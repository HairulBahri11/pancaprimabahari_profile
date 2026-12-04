"use client";

import { useEffect, useState } from "react";
import { WA_MSG, formatIDR, PRICE_BY_GLAZE, waLink } from "./data";

/**
 * Mobile: sticky bottom bar with the starting price (appears after the hero,
 * hides once the order section is on screen). Desktop: floating WhatsApp button.
 */
export default function DoriFloatingCta() {
  const [showBar, setShowBar] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById("atas");
      const threshold = hero ? hero.offsetTop + hero.offsetHeight - 120 : 480;
      const y = window.scrollY;
      // The order section already has its own CTA, so hide the bar there.
      const order = document.getElementById("pesan");
      const orderVisible = order
        ? window.innerHeight + y > order.offsetTop + 80
        : false;
      setShowBar(y > threshold && !orderVisible);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div
        className={`fixed inset-x-0 bottom-0 z-50 flex items-center gap-3 border-t border-lp-line bg-lp-surface/95 px-3.5 pb-[calc(0.65rem+env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-8px_24px_rgba(7,41,63,.12)] backdrop-blur transition-transform duration-300 md:hidden ${
          showBar ? "translate-y-0" : "translate-y-[110%]"
        }`}
        aria-hidden={!showBar}
      >
        <div className="leading-tight">
          <small className="block text-[11.5px] font-bold uppercase tracking-wider text-lp-ink3">
            Harga Pabrik Mulai
          </small>
          <b className="text-lg font-extrabold tabular-nums text-lp-ink">
            {formatIDR(PRICE_BY_GLAZE[50])}/kg
          </b>
        </div>
        <a
          href={waLink(WA_MSG.order)}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={showBar ? 0 : -1}
          className="flex min-h-[50px] flex-1 items-center justify-center gap-2 rounded-[13px] bg-lp-wa px-5 text-[15px] font-extrabold text-white shadow-[0_10px_24px_rgba(29,168,81,.35)]"
        >
          <i className="fa-brands fa-whatsapp text-lg" aria-hidden="true" />
          Pesan Sekarang
        </a>
      </div>

      <a
        href={waLink(WA_MSG.stock)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat WhatsApp"
        className="fixed bottom-[22px] right-[18px] z-50 hidden h-[58px] w-[58px] items-center justify-center rounded-full bg-lp-wa text-[28px] text-white shadow-[0_12px_28px_rgba(29,168,81,.45)] transition hover:scale-105 hover:bg-lp-wa-dark md:flex"
      >
        <i className="fa-brands fa-whatsapp" aria-hidden="true" />
      </a>
    </>
  );
}
