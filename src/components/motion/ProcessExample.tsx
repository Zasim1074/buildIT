import Image from "next/image";
import { Check, Lock, Minus, Plus } from "lucide-react";
import type { ReactNode } from "react";

// Photos: CC0, from StockSnap (shelf, hands) and rawpixel (wheel, glazing).
const classes = [
  { name: "Wheel throwing", note: "2 hours, for beginners", time: "Sat 10:00", photo: "wheel" },
  { name: "Glazing", note: "Bring a fired piece", time: "Sat 14:00", photo: "glazing" },
  { name: "Hand building", note: "2 hours, all levels", time: "Sun 11:00", photo: "hands" },
];
/** The last one books when the site goes live. */
const people = ["A", "R", "M", "S", "N"];

// The three problems of the example. Each one is a single element through all six steps:
// something said, something agreed, a drawing, a working part, a tested part.
const parts: { id: string; who: string; said: ReactNode; agreed: string; name: string; tested: string; made: (live: boolean) => ReactNode }[] = [
  {
    id: "timetable", who: "Customer", said: <>I never know <mark>when the classes are</mark>.</>, agreed: "A timetable anyone can see", name: "Timetable", tested: "Easy on a phone",
    made: (live) => classes.map(({ name, note, time, photo }, index) => (
      <div key={name}>
        <Image src={`/demo/pottery-${photo}.webp`} alt="" width={224} height={224} sizes="80px" loading="eager" />
        <p><b>{name}</b><span>{note}</span></p>
        <p><b>{time}</b><span>{[live ? "1 place left" : "2 places left", "4 places left", "Full"][index]}</span></p>
      </div>
    )),
  },
  {
    id: "booking", who: "Owner", said: <>Bookings come by phone and <mark>some get lost</mark>.</>, agreed: "Book a place without calling", name: "Booking", tested: "Works with a keyboard",
    made: () => <><p><b>Wheel throwing</b><span>Saturday, 10:00</span></p><p>Places <span><Minus />1<Plus /></span></p><em>Book a place</em></>,
  },
  {
    id: "coming", who: "Teacher", said: <>Nobody can tell me <mark>who is coming</mark>.</>, agreed: "One list of who is coming", name: "Who is coming", tested: "Stops when full",
    made: (live) => <><p><b>Who is coming</b><span>{live ? 5 : 4} of 6</span></p><p>{[...people, ""].map((initial, index) => <i key={index} data-taken={index < (live ? 5 : 4) || undefined}>{initial}</i>)}</p></>,
  },
];

/** A pottery studio's site, drawn by process.css for the step its parent is at. */
export function ProcessExample({ live }: { live: boolean }) {
  return (
    <div className="process-stage" aria-hidden="true">
      <div className="process-window">
        <div className="process-bar"><i /><i /><i /><span><Lock />Your site</span><b>Live</b></div>
        <div className="process-banner">
          <Image src="/demo/pottery-shelf.webp" alt="" fill sizes="(max-width: 1024px) 100vw, 60vw" loading="eager" />
          <p><b>Pottery classes</b><span>Small groups. Six places each.</span></p>
          <small>Photo</small>
        </div>
        <strong>What we agreed</strong>
        <small>Later: paying online</small>
      </div>
      {parts.map(({ id, who, said, agreed, name, tested, made }) => (
        <div key={id} className="process-part" data-part={id}>
          <p className="is-said"><b>{who}</b><span>{said}</span></p>
          <p className="is-agreed"><Check />{agreed}</p>
          <p className="is-drawn">{name}</p>
          <div className="is-made">{made(live)}</div>
          <p className="is-tested"><Check />{tested}</p>
        </div>
      ))}
      <p className="process-toast"><i>N</i><span><b>Nia booked a place</b><small>Wheel throwing, Sat 10:00</small></span></p>
    </div>
  );
}
