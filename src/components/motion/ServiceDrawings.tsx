import type { ReactNode } from "react";
import type { ServiceSlug } from "@/types";

// Small drawings for the services that have no project to show yet. Decorative: the card's title says it all.

const text = (x: number, y: number, size: number, value: string, more: React.SVGProps<SVGTextElement> = {}) =>
  <text x={x} y={y} fontSize={size} {...more}>{value}</text>;

/** One page, before and after. */
function Redesign() {
  return (
    <svg viewBox="0 0 640 400" className="tile-drawing" aria-hidden="true">
      <defs>
        <pattern id="tile-hatch" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="16" height="16" fill="#ddd" /><rect width="8" height="16" fill="#bbb" /></pattern>
        <radialGradient id="tile-ember" cx="1" cy="1" r="1"><stop stopColor="var(--color-primary)" stopOpacity=".5" /><stop offset="1" stopColor="var(--color-primary)" stopOpacity="0" /></radialGradient>
        <linearGradient id="tile-brand" x2="1" y2="1"><stop offset=".1" stopColor="var(--color-primary)" /><stop offset="1" stopColor="var(--color-secondary)" /></linearGradient>
        <clipPath id="tile-page"><rect width="640" height="400" rx="20" /></clipPath>
      </defs>
      <g clipPath="url(#tile-page)">
        <rect width="320" height="400" fill="#dcd8c8" />
        <g fontFamily="Times New Roman, serif" textAnchor="middle">
          {text(160, 56, 29, "Welcome to our site!!!", { fill: "#7b1010", fontWeight: 700 })}
          <rect x="16" y="78" width="288" height="36" fill="#5d6470" />
          {text(160, 102, 18, "Home | About | Links | Contact", { fill: "#fff" })}
          <g stroke="#999" strokeWidth="4">
            <rect x="18" y="130" width="136" height="116" fill="url(#tile-hatch)" /><rect x="166" y="130" width="136" height="116" fill="#fff" />
            <rect x="18" y="258" width="136" height="124" fill="#fff" /><rect x="166" y="258" width="136" height="124" fill="url(#tile-hatch)" />
          </g>
          <g fill="#1b1b8f">{["Click here for", "prices. Click", "here to email", "us."].map((line, row) => <text key={line} x="234" y={158 + row * 22} fontSize="18">{line}</text>)}</g>
          <g fill="#1b1b8f">{["NEW!! Offers", "are listed at the", "bottom."].map((line, row) => <text key={line} x="86" y={286 + row * 22} fontSize="18">{line}</text>)}</g>
        </g>
        <rect x="320" width="320" height="400" fill="#0e1017" /><rect x="320" width="320" height="400" fill="url(#tile-ember)" />
        <rect x="348" y="26" width="26" height="26" rx="8" fill="url(#tile-brand)" />
        <g fill="var(--color-white)">
          {[["Services", 412], ["Prices", 492], ["Contact", 556]].map(([line, x]) => <text key={line} x={x} y="45" fontSize="16">{line}</text>)}
          <g fontSize="37" fontWeight="500" letterSpacing="-1.4">{["Everything", "people need,", "right away."].map((line, row) => <text key={line} x="348" y={116 + row * 40}>{line}</text>)}</g>
        </g>
        <rect x="348" y="222" width="136" height="42" rx="21" fill="var(--color-primary-button)" />
        {text(416, 249, 17, "Book a visit", { fill: "var(--color-white)", fontWeight: 600, textAnchor: "middle" })}
        <rect x="348" y="290" width="80" height="90" rx="12" fill="#1d2130" /><rect x="438" y="290" width="80" height="90" rx="12" fill="#1d2130" /><rect x="528" y="290" width="88" height="90" rx="12" fill="url(#tile-brand)" />
      </g>
      <rect x="317" width="6" height="400" fill="#111" />
      <circle cx="320" cy="200" r="22" fill="#111" stroke="#fff" strokeWidth="3" />
      <path d="m314 193-7 7 7 7m12-14 7 7-7 7" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const board = [["New", "Oak desk", "Bookshelf"], ["Packing", "Side table"], ["Sent", "Armchair"]];

/** An order board, with the paperwork done by itself. */
function Orders() {
  return (
    <svg viewBox="0 0 640 400" className="tile-drawing" aria-hidden="true">
      <rect width="608" height="356" rx="20" fill="var(--color-white)" />
      <path d="M20 0h42v356H20a20 20 0 0 1-20-20V20A20 20 0 0 1 20 0Z" fill="var(--color-demo-tint)" />
      <rect x="16" y="18" width="30" height="30" rx="9" fill="var(--color-primary)" />
      {[76, 114, 152].map((y, row) => <rect key={y} x="20" y={y} width="22" height="22" rx="6" fill={row ? "#c5cad8" : "var(--color-secondary)"} />)}
      <g fill="var(--color-demo-ink)">
        {text(84, 44, 25, "Orders", { fontWeight: 700 })}
        {text(420, 42, 18, "1 of 4 sent", { fill: "var(--color-demo-soft)" })}
        <rect x="518" y="32" width="70" height="9" rx="4.5" fill="var(--color-demo-line)" /><rect x="518" y="32" width="22" height="9" rx="4.5" fill="var(--color-primary)" />
        <path d="M62 66h546" stroke="var(--color-demo-line)" strokeWidth="2" />
        {board.map(([stage, ...orders], column) => (
          <g key={stage} transform={`translate(${82 + column * 174} 82)`}>
            <rect width="162" height="256" rx="14" fill="var(--color-demo-tint)" />
            {text(14, 29, 18, stage, { fontWeight: 650 })}
            {orders.map((order, row) => (
              <g key={order} transform={`translate(8 ${44 + row * 70})`}>
                <rect width="146" height="60" rx="11" fill="var(--color-white)" stroke="var(--color-demo-line)" strokeWidth="2" />
                {text(12, 27, 18, order, { fontWeight: 650 })}
                <rect x="12" y="38" width="62" height="8" rx="4" fill="#c5cad8" />
                <circle cx="126" cy="42" r="7" fill={column === 2 ? "#3c9862" : "var(--color-secondary)"} />
              </g>
            ))}
          </g>
        ))}
      </g>
      <rect x="314" y="232" width="325" height="167" rx="18" fill="var(--color-card)" stroke="var(--color-picture-line)" strokeWidth="2" />
      <g fill="var(--color-text)">
        {text(338, 270, 21, "Done for you", { fontWeight: 700 })}
        {["Stock updated for 1042", "Invoice sent for 1041", "Stock updated for 1041"].map((line, row) => (
          <g key={line} transform={`translate(338 ${304 + row * 32})`}>
            <path d="m1-6 5 6L17-12" fill="none" stroke="var(--color-primary-bright)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            {text(30, 0, 20, line)}
          </g>
        ))}
      </g>
    </svg>
  );
}

const cakes = ["velvet", "pistachio", "floral", "chocolate"];

/** One app on two phones. */
function Phones() {
  return (
    <svg viewBox="0 0 330 400" className="tile-drawing" aria-hidden="true">
      <defs>
        <clipPath id="tile-android"><rect x="7" y="45" width="152" height="318" rx="22" /></clipPath>
        <clipPath id="tile-iphone"><rect x="143" y="8" width="180" height="384" rx="32" /></clipPath>
        {cakes.map((cake, place) => <clipPath key={cake} id={`tile-${cake}`}><rect x={18 + (place % 2) * 68} y={122 + Math.floor(place / 2) * 100} width="62" height="74" rx="11" /></clipPath>)}
      </defs>
      <rect y="38" width="166" height="332" rx="28" fill="#4a4e5e" />
      <g clipPath="url(#tile-android)">
        <rect x="7" y="45" width="152" height="318" fill="var(--color-white)" />
        <circle cx="83" cy="58" r="5" fill="#23252e" />
        <g fill="var(--color-demo-ink)">
          {text(18, 104, 19, "Fresh today", { fontWeight: 700 })}
          {cakes.map((cake, place) => <image key={cake} href={`/demo/cake-${cake}.webp`} x={18 + (place % 2) * 68} y={122 + Math.floor(place / 2) * 100} width="62" height="74" preserveAspectRatio="xMidYMid slice" clipPath={`url(#tile-${cake})`} />)}
          {["Red velvet", "Pistachio", "Rose", "Chocolate"].map((name, place) => <text key={name} x={18 + (place % 2) * 68} y={210 + Math.floor(place / 2) * 100} fontSize="11" fontWeight="600">{name}</text>)}
        </g>
      </g>
      <rect x="135" width="195" height="400" rx="40" fill="#4a4e5e" /><rect x="137" y="2" width="191" height="396" rx="38" fill="#0c0d12" />
      <g clipPath="url(#tile-iphone)">
        <rect x="143" y="8" width="180" height="384" fill="var(--color-white)" />
        <image href="/demo/cake-chocolate.webp" x="143" y="8" width="180" height="196" preserveAspectRatio="xMidYMid slice" />
        <rect x="143" y="182" width="180" height="230" rx="24" fill="var(--color-white)" />
        <g fill="var(--color-demo-ink)">
          {text(158, 216, 20, "Chocolate cake", { fontWeight: 700 })}
          {text(158, 236, 13, "Pick up today", { fill: "var(--color-demo-soft)" })}
          {["10:00", "11:30", "14:00", "16:30"].map((time, place) => (
            <g key={time} transform={`translate(${158 + (place % 2) * 78} ${250 + Math.floor(place / 2) * 40})`}>
              <rect width="72" height="33" rx="10" fill={place === 1 ? "var(--color-primary-button)" : "var(--color-demo-tint)"} />
              {text(36, 22, 14, time, { textAnchor: "middle", fontWeight: 650, fill: place === 1 ? "var(--color-white)" : undefined })}
            </g>
          ))}
        </g>
        <rect x="158" y="336" width="150" height="38" rx="12" fill="var(--color-demo-ink)" />
        {text(233, 360, 14, "Book 11:30", { fill: "var(--color-white)", textAnchor: "middle", fontWeight: 650 })}
      </g>
      <rect x="205" y="18" width="56" height="17" rx="8.5" fill="#0c0d12" />
    </svg>
  );
}

export const serviceDrawings: Partial<Record<ServiceSlug, ReactNode>> = {
  redesigns: <Redesign />,
  "custom-software": <Orders />,
  "mobile-applications": <Phones />,
};
