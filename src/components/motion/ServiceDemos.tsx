"use client";

import { Check } from "lucide-react";
import { useState, type ReactNode } from "react";
import type { ServiceSlug } from "@/types";

/** One page twice, old and new. Drag to compare. */
function Compare() {
  const [split, setSplit] = useState(50);
  return (
    <div className="demo-compare" style={{ "--split": `${split}%` } as React.CSSProperties}>
      <div className="demo-old" aria-hidden="true">
        <p>Welcome to our website!!!</p>
        <div>Home | About | About Us | Products | Products 2 | Links | Contact</div>
        <section><i /><span>Click here for prices. Click here for opening times. Click here to email us. Scroll down for more information about our company and our products.</span><i /></section>
        <section><span>NEW!! Special offers are listed at the bottom of this page. Please call to confirm.</span><i /><span>Best viewed on a desktop computer.</span></section>
      </div>
      <div className="demo-new" aria-hidden="true">
        <div><b>Your business</b><span>Services</span><span>Prices</span><span>Contact</span></div>
        <p>Everything people need, right where they look.</p>
        <em>Book a visit</em>
        <section><i /><i /><i /></section>
      </div>
      <span className="demo-tag" aria-hidden="true">Before</span><span className="demo-tag" aria-hidden="true">After</span>
      <input type="range" min={4} max={96} value={split} onChange={(event) => setSplit(Number(event.target.value))} aria-label="Compare the page before and after a redesign" />
    </div>
  );
}

const stages = ["New", "Packing", "Sent"];

/** A small order board. Pressing an order moves it on and the totals follow. */
function Orders() {
  const [orders, setOrders] = useState([0, 1, 0, 2]);
  return (
    <div className="demo-orders">
      <dl>{stages.map((stage, index) => {
        const total = orders.filter((order) => order === index).length;
        return <div key={stage}><dt>{stage}</dt><dd>{total}</dd><i aria-hidden="true" style={{ scale: `${total / orders.length} 1` }} /></div>;
      })}</dl>
      <ul>{orders.map((order, index) => (
        <li key={index}><button type="button" onClick={() => setOrders(orders.map((value, at) => at === index ? (value + 1) % stages.length : value))}>
          <span>Order {index + 1}</span><b data-stage={order}>{stages[order]}</b>
        </button></li>
      ))}</ul>
    </div>
  );
}

const times = ["10:00", "11:30", "14:00", "16:30"];

/** A phone app with one job: choose a time, book it. */
function Booking() {
  const [time, setTime] = useState(times[1]);
  const [booked, setBooked] = useState(false);
  return (
    <div className="demo-phone">
      <p>Book a visit</p>
      <div className="demo-times" role="group" aria-label="Choose a time">
        {times.map((value) => <button key={value} type="button" aria-pressed={value === time} onClick={() => { setTime(value); setBooked(false); }}>{value}</button>)}
      </div>
      <button type="button" className="demo-book" data-booked={booked || undefined} onClick={() => setBooked(!booked)}>{booked ? <><Check size={18} aria-hidden="true" />Booked for {time}</> : `Book ${time}`}</button>
      <small aria-live="polite">{booked ? "Press again to cancel." : "Nothing is really booked."}</small>
    </div>
  );
}

/** Shown for services that have no project yet, and labelled as demos. */
export const serviceDemos: Partial<Record<ServiceSlug, { hint: string; demo: ReactNode }>> = {
  redesigns: { hint: "Demo: drag to compare", demo: <Compare /> },
  "custom-software": { hint: "Demo: press an order to move it on", demo: <Orders /> },
  "mobile-applications": { hint: "Demo: choose a time and book it", demo: <Booking /> },
};
