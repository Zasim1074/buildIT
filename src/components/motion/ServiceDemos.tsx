"use client";

import { ArrowRight, BatteryFull, Check, ClipboardList, House, Package, Search, ShoppingBag, Signal, Truck, User, Users, Wifi, Zap } from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import Image from "next/image";
import { useState, type ReactNode } from "react";
import type { ServiceSlug } from "@/types";
import { motionTokens } from "./tokens";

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
const items = [{ id: 1044, name: "Oak desk" }, { id: 1043, name: "Bookshelf" }, { id: 1042, name: "Side table" }, { id: 1041, name: "Armchair" }];
// What the system does by itself when an order reaches each stage.
const chores = ["Reopened", "Stock updated for", "Invoice sent for"];

/** An order board. Pressing an order moves it on, and the paperwork does itself. */
function Orders() {
  const [orders, setOrders] = useState([0, 0, 1, 2]);
  const [done, setDone] = useState(["Stock updated for 1042", "Invoice sent for 1041", "Stock updated for 1041"]);
  const count = (column: number) => orders.filter((stage) => stage === column).length;
  const sent = count(2);

  const move = (index: number) => {
    const next = (orders[index] + 1) % stages.length;
    setOrders(orders.map((stage, at) => at === index ? next : stage));
    setDone([`${chores[next]} ${items[index].id}`, ...done].slice(0, 3));
  };

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.5, ease: motionTokens.ease }}>
      <div className="demo-orders">
        <div className="demo-app">
          <div className="demo-rail" aria-hidden="true"><b /><ClipboardList /><Package /><Truck /><Users /></div>
          <div className="demo-bar"><b>Orders</b><span>{sent} of {orders.length} sent</span><i aria-hidden="true" style={{ "--sent": sent / orders.length } as React.CSSProperties} /></div>
          <div className="demo-board" style={{ "--rows": Math.max(3, count(0), count(1), sent) } as React.CSSProperties}>
            {stages.map((stage, column) => <p key={stage} style={{ gridColumn: column + 1 }}>{stage}<span>{count(column)}</span></p>)}
            {/* One grid for all columns: a card that changes column stays the same element, so it can glide and keeps keyboard focus. */}
            {orders.map((stage, index) => (
              <motion.button key={items[index].id} type="button" layout="position" onClick={() => move(index)} style={{ gridColumn: stage + 1, gridRow: 2 + orders.slice(0, index).filter((order) => order === stage).length }}>
                <b>{items[index].name}</b> <span>Order {items[index].id}<span className="sr-only">, {stages[stage]}</span></span>
                {stage === 2 ? <Check aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
              </motion.button>
            ))}
          </div>
          <div className="demo-week" aria-hidden="true"><span>Sent this week</span>{[46, 70, 54, 88, 62].map((height) => <i key={height} style={{ height: `${height}%` }} />)}<i style={{ height: `${16 + sent * 21}%` }} /></div>
        </div>
        <div className="demo-log">
          <p><Zap aria-hidden="true" />Done for you</p>
          <ul aria-live="polite">{done.map((line) => <motion.li key={line} layout="position" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}><Check aria-hidden="true" />{line}</motion.li>)}</ul>
        </div>
      </div>
    </MotionConfig>
  );
}

const times = ["10:00", "11:30", "14:00", "16:30"];
const cakes = [["velvet", "Red velvet"], ["pistachio", "Pistachio"], ["floral", "Rose garden"], ["chocolate", "Chocolate"]];

function StatusBar() {
  return <div className="demo-status" aria-hidden="true"><b>9:41</b><Signal /><Wifi /><BatteryFull /></div>;
}

/** One app on two phones. A cake is booked on the iPhone in front and the Android behind it hears about it. */
function Booking() {
  const [time, setTime] = useState(times[1]);
  const [booked, setBooked] = useState(false);
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.5, ease: motionTokens.ease }}>
      <div className="demo-phones">
        <div className="demo-phone demo-android" aria-hidden="true">
          <StatusBar />
          {booked && <motion.div className="demo-note" initial={{ opacity: 0, y: -28 }} animate={{ opacity: 1, y: 0 }}><Check />Cake at {time}</motion.div>}
          <strong>Fresh today</strong>
          <div className="demo-list">{cakes.map(([file, name]) => <div key={file}><span><Image src={`/demo/cake-${file}.webp`} alt="" fill sizes="120px" /></span>{name}</div>)}</div>
          <div className="demo-tabs"><House /><Search /><ShoppingBag /><User /></div>
        </div>
        <div className="demo-phone demo-iphone">
          <div className="demo-photo"><Image src="/demo/cake-chocolate.webp" alt="" fill sizes="300px" /></div>
          <StatusBar />
          <div className="demo-sheet">
            <p>Chocolate cake</p>
            <span>Pick up today</span>
            <div className="demo-times" role="group" aria-label="Choose a time">
              {times.map((value) => <button key={value} type="button" aria-pressed={value === time} onClick={() => { setTime(value); setBooked(false); }}>{value}</button>)}
            </div>
            <button type="button" className="demo-book" data-booked={booked || undefined} onClick={() => setBooked(!booked)}>{booked ? <><Check size={18} aria-hidden="true" />Booked for {time}</> : `Book ${time}`}</button>
            <small aria-live="polite">{booked ? "Press again to cancel." : "This is only a demo."}</small>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}

/** Shown for services that have no project yet, and labelled as demos. */
export const serviceDemos: Partial<Record<ServiceSlug, { hint: string; demo: ReactNode }>> = {
  redesigns: { hint: "Demo: drag to compare", demo: <Compare /> },
  "custom-software": { hint: "Demo: press an order to move it on", demo: <Orders /> },
  "mobile-applications": { hint: "Demo: choose a time and book it", demo: <Booking /> },
};
