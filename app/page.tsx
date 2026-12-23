"use client";

import { Fraunces, Manrope } from "next/font/google";
import {
  ArrowRight,
  ShieldCheck,
  HeartPulse,
  Stethoscope,
  MapPin,
  Clock,
  Phone,
  Store,
  CheckCircle2,
  Pill,
  Syringe,
  Droplets,
  Leaf,
  Baby,
  Menu,
  X,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display" });
const sans = Manrope({ subsets: ["latin"], variable: "--font-sans-body" });

// Update these with your real shop details.
const STORE = {
  address: "Main Road, Kathmandu",
  hours: [
    ["Sun – Fri", "8:00 AM – 9:00 PM"],
    ["Saturday", "9:00 AM – 6:00 PM"],
  ],
  phone: "+977 1-0000000",
};

const values = [
  { icon: ShieldCheck, title: "Genuine medicines", text: "Sourced from licensed suppliers and stored with care." },
  { icon: Stethoscope, title: "Pharmacist advice", text: "Ask us about doses, side effects or interactions." },
  { icon: HeartPulse, title: "Personal care", text: "We know our neighbours, and we take time with each one." },
];

const inStore = [
  { icon: Pill, title: "Prescription medicines" },
  { icon: Syringe, title: "Injectables & first aid" },
  { icon: Droplets, title: "Syrups & suspensions" },
  { icon: Leaf, title: "Vitamins & wellness" },
  { icon: Baby, title: "Mother & baby care" },
];

const navLinks = [
  ["About", "#about"],
  ["In store", "#in-store"],
  ["Visit us", "#visit"],
];

export default function CenturyPharmaPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const openContact = () => {
    setMenuOpen(false);
    setContactOpen(true);
  };

  return (
    <main
      className={`${display.variable} ${sans.variable} ${sans.className} min-h-screen bg-[#f7f5f0] text-stone-800 antialiased`}
    >
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-stone-200/70 bg-[#f7f5f0]/85 backdrop-blur-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#home" className="flex items-center gap-2.5" aria-label="Century Pharma home">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-teal-800 text-white">
              <span className="text-lg font-bold leading-none">+</span>
            </span>
            <span className={`${display.className} text-xl font-semibold tracking-tight text-stone-900`}>
              Century Pharma
            </span>
          </a>

          <nav className="hidden items-center gap-9 md:flex">
            {navLinks.map(([label, href]) => (
              <a key={label} href={href} className="text-sm font-medium text-stone-600 transition hover:text-teal-800">
                {label}
              </a>
            ))}
            <button
              onClick={openContact}
              className="rounded-full bg-teal-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-900"
            >
              Get in touch
            </button>
          </nav>

          <button
            className="rounded-lg p-2 text-stone-700 md:hidden"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="grid gap-1 border-t border-stone-200 px-6 py-4 md:hidden">
            {navLinks.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 font-medium text-stone-700 hover:bg-stone-100"
              >
                {label}
              </a>
            ))}
            <button onClick={openContact} className="mt-2 rounded-full bg-teal-800 px-4 py-3 font-semibold text-white">
              Get in touch
            </button>
          </nav>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:py-24 lg:grid-cols-[1.1fr_.9fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-teal-800/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-teal-800">
            <Store size={14} /> Visit us in store · We don&apos;t sell online
          </p>
          <h1
            className={`${display.className} mt-6 text-5xl font-medium leading-[1.05] tracking-tight text-stone-900 sm:text-6xl`}
          >
            Your neighbourhood <em className="font-normal text-teal-800">pharmacy</em>, here when you need us.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-stone-600">
            Trusted medicines and honest advice from people who know you. Drop by the shop. Our pharmacists are
            happy to help in person.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#visit"
              className="inline-flex items-center gap-2 rounded-full bg-teal-800 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-teal-900"
            >
              Find our shop <ArrowRight size={16} />
            </a>
            <button
              onClick={openContact}
              className="rounded-full px-6 py-3.5 text-sm font-semibold text-teal-800 ring-1 ring-teal-800/25 transition hover:bg-white"
            >
              Get in touch
            </button>
          </div>
        </div>

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=1200&q=85"
            alt="Medicine capsules"
            className="h-[380px] w-full rounded-3xl object-cover sm:h-[460px]"
          />
          <div className="absolute -bottom-6 left-6 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-lg shadow-stone-900/5">
            <Clock className="text-teal-800" size={22} />
            <div>
              <p className="text-sm font-semibold text-stone-900">Open today</p>
              <p className="text-xs text-stone-500">{STORE.hours[0][1]}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section id="about" className="border-y border-stone-200/80 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-800">About us</p>
            <h2 className={`${display.className} mt-3 text-4xl font-medium tracking-tight text-stone-900`}>
              Care that starts with a conversation.
            </h2>
            <p className="mt-4 leading-7 text-stone-600">
              Century Pharma is a local pharmacy built on trust. We don&apos;t run an online store. We&apos;d rather
              see you, hear what you need, and make sure you leave with the right medicine and the right advice.
            </p>
          </div>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {values.map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <Icon className="text-teal-800" size={26} strokeWidth={1.75} />
                <h3 className="mt-4 text-lg font-semibold text-stone-900">{title}</h3>
                <p className="mt-2 leading-7 text-stone-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* In store */}
      <section id="in-store" className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-800">In store</p>
            <h2 className={`${display.className} mt-3 text-4xl font-medium tracking-tight text-stone-900`}>
              What you&apos;ll find on our shelves.
            </h2>
            <p className="mt-4 leading-7 text-stone-600">
              Everything is available at the counter. Not sure we stock something? Call ahead and we&apos;ll check.
            </p>
          </div>
          <ul className="divide-y divide-stone-200 border-y border-stone-200">
            {inStore.map(({ icon: Icon, title }) => (
              <li key={title} className="flex items-center gap-4 py-5">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-teal-800/[0.07] text-teal-800">
                  <Icon size={19} />
                </span>
                <span className="text-lg font-medium text-stone-800">{title}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Visit */}
      <section id="visit" className="px-6 pb-20">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-teal-900 text-teal-50">
          <div className="grid gap-12 p-8 sm:p-12 lg:grid-cols-2 lg:p-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-300">Visit our shop</p>
              <h2 className={`${display.className} mt-3 text-4xl font-medium tracking-tight text-white sm:text-5xl`}>
                We don&apos;t sell online. Come say hello.
              </h2>
              <p className="mt-5 max-w-md leading-7 text-teal-100/80">
                All purchases happen in person at our local shop, so a pharmacist can check every order and answer
                your questions.
              </p>
              <button
                onClick={openContact}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-teal-900 transition hover:bg-teal-50"
              >
                Get in touch <ArrowRight size={16} />
              </button>
            </div>

            <div className="grid gap-8 self-center sm:grid-cols-2">
              <div>
                <MapPin className="text-teal-300" size={22} />
                <p className="mt-3 font-semibold text-white">Address</p>
                <p className="mt-1 text-teal-100/80">{STORE.address}</p>
              </div>
              <div>
                <Phone className="text-teal-300" size={22} />
                <p className="mt-3 font-semibold text-white">Phone</p>
                <a href={`tel:${STORE.phone.replace(/[^\d+]/g, "")}`} className="mt-1 block text-teal-100/80 hover:text-white">
                  {STORE.phone}
                </a>
              </div>
              <div className="sm:col-span-2">
                <Clock className="text-teal-300" size={22} />
                <p className="mt-3 font-semibold text-white">Opening hours</p>
                <dl className="mt-2 space-y-1.5">
                  {STORE.hours.map(([day, time]) => (
                    <div key={day} className="flex max-w-xs justify-between gap-6 text-teal-100/80">
                      <dt>{day}</dt>
                      <dd>{time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-stone-200">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 text-sm text-stone-500 sm:flex-row sm:items-center sm:justify-between">
          <span className={`${display.className} text-base font-semibold text-stone-800`}>Century Pharma</span>
          <p>© 2026 Century Pharma. In-store purchases only.</p>
        </div>
      </footer>

      {contactOpen && <ContactModal onClose={() => setContactOpen(false)} displayClass={display.className} />}
    </main>
  );
}

function ContactModal({ onClose, displayClass }: { onClose: () => void; displayClass: string }) {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setName(String(data.get("name") ?? "").split(" ")[0]);
    setSent(true);
  };

  const field =
    "mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-teal-700 focus:ring-4 focus:ring-teal-700/10";

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-stone-900/40 p-4 backdrop-blur-sm sm:items-center"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-title"
        className="relative w-full max-w-lg rounded-3xl bg-[#f7f5f0] p-7 shadow-2xl sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 rounded-full p-2 text-stone-500 transition hover:bg-stone-200/60 hover:text-stone-800"
        >
          <X size={20} />
        </button>

        {sent ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="mx-auto text-teal-700" size={44} strokeWidth={1.5} />
            <h2 id="contact-title" className={`${displayClass} mt-5 text-3xl font-medium text-stone-900`}>
              Thank you{name ? `, ${name}` : ""}.
            </h2>
            <p className="mx-auto mt-3 max-w-sm leading-7 text-stone-600">
              We&apos;ve received your message and will get back to you soon. You&apos;re always welcome to visit us
              in store.
            </p>
            <button
              onClick={onClose}
              className="mt-7 rounded-full bg-teal-800 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-900"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <h2 id="contact-title" className={`${displayClass} text-3xl font-medium text-stone-900`}>
              Get in touch
            </h2>
            <p className="mt-2 text-stone-600">Leave your details and we&apos;ll reach out to you.</p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              <label className="block text-sm font-medium text-stone-700">
                Full name
                <input name="name" required autoFocus placeholder="Your name" className={field} />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium text-stone-700">
                  Phone
                  <input name="phone" type="tel" required placeholder="98XXXXXXXX" className={field} />
                </label>
                <label className="block text-sm font-medium text-stone-700">
                  Email <span className="font-normal text-stone-400">(optional)</span>
                  <input name="email" type="email" placeholder="you@example.com" className={field} />
                </label>
              </div>
              <label className="block text-sm font-medium text-stone-700">
                Message
                <textarea
                  name="message"
                  rows={4}
                  required
                  placeholder="How can we help?"
                  className={`${field} resize-none`}
                />
              </label>
              <button
                type="submit"
                className="w-full rounded-full bg-teal-800 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-teal-900"
              >
                Send message
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
