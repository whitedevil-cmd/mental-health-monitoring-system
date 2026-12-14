import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Globe,
  Mail,
  Menu,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  X,
  Zap,
} from "lucide-react";

const PAYU_URL = "https://u.payu.in/PAYUMN/SIJbpZW7JZk1";
const EMAIL_ADDR = "arpit@emoiva.in";

type NicheKey = "dental" | "salon" | "gym" | "home";

const NICHE_PREVIEWS: Record<
  NicheKey,
  {
    label: string;
    business: string;
    city: string;
    headline: string;
    subcopy: string;
    cta: string;
    stats: [string, string, string];
    services: string[];
  }
> = {
  dental: {
    label: "Dental & Clinics",
    business: "SmileCraft Dental Studio",
    city: "Indiranagar, Bengaluru",
    headline: "Gentle Family & Cosmetic Dentistry You Can Book in 30 Seconds",
    subcopy:
      "Same-day toothache relief, digital X-rays, aligners, and painless cleanings with transparent pricing.",
    cta: "Book Dental Visit",
    stats: ["0.4s Load", "1-Tap Call", "24/7 Booking"],
    services: ["Painless Root Canal", "Clear Aligners", "Teeth Whitening", "Emergency Care"],
  },
  salon: {
    label: "Salons & Aesthetics",
    business: "Velvet & Sage Hair Lounge",
    city: "Bandra West, Mumbai",
    headline: "Precision Cuts, Custom Color & Bridal Styling Without Phone Tag",
    subcopy:
      "Let clients browse your service menu, check slot availability, and lock appointments straight from Instagram or Google.",
    cta: "Reserve Your Chair",
    stats: ["Mobile-First", "Menu Showcase", "WhatsApp CTA"],
    services: ["Balayage & Color", "Keratin Repair", "Bridal Prep", "Skin & Glow"],
  },
  gym: {
    label: "Gyms & Fitness",
    business: "IronPulse Strength Club",
    city: "Koregaon Park, Pune",
    headline: "Claim Your Free 3-Day Trial Pass & Personal Fitness Assessment",
    subcopy:
      "Convert high-intent local searchers into trial walk-ins with clear membership tiers and coach profiles.",
    cta: "Claim Free Trial",
    stats: ["Trial Lead Form", "Local SEO", "SSL Secured"],
    services: ["1-on-1 Coaching", "Group Conditioning", "Open Turf Zone", "Nutrition Plans"],
  },
  home: {
    label: "Home & Auto Services",
    business: "PeakCool HVAC & Auto Care",
    city: "Jubilee Hills, Hyderabad",
    headline: "Same-Day Dispatch With Upfront Inspection & Zero Hidden Fees",
    subcopy:
      "Sticky click-to-call buttons and instant quote forms ensure emergency customers call you instead of competitors.",
    cta: "Request Fast Quote",
    stats: ["Sticky Call Bar", "Quote Capture", "98/100 Speed"],
    services: ["Emergency Repair", "Same-Day Service", "Annual Maintenance", "Warranty Backed"],
  },
};

const FAQS = [
  {
    q: "Do I own my domain and website 100%?",
    a: "Yes. We launch directly on your custom domain (or connect your existing registrar) with zero lock-in. You own the code and domain outright.",
  },
  {
    q: "Are there any monthly retainers or hidden software fees?",
    a: "No. The ₹9,999 turnkey package is a single one-time payment. Hosting on fast global edge infrastructure (Vercel/Netlify/Cloudflare) runs at ₹0/month for standard local business traffic.",
  },
  {
    q: "How does the 48-hour turnaround work?",
    a: "Once you reserve via PayU or request a free preview, we audit your current online presence, write tailored conversion copy, deploy your custom preview link, and go live within 48 hours of your approval.",
  },
  {
    q: "Can I request edits before going live?",
    a: "Yes. Every launch includes unlimited copy/color adjustments before publishing plus 14 days of free post-launch tweaks (phone numbers, pricing, photos, or Google reviews).",
  },
  {
    q: "How can I pay?",
    a: "Click any 'Reserve ₹9,999 Launch' button to pay securely via PayU (supports UPI, Google Pay, PhonePe, NetBanking, and Indian/international cards). International US/UK clients can also pay the $499 USD flat rate.",
  },
];

function EmoivaLogo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="36" height="36" rx="10" fill="#0b1120" />
        <path
          d="M10.5 12H25.5M10.5 18H21.5M10.5 24H25.5"
          stroke="#10b981"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-lg font-extrabold tracking-tight text-[#0b1120]">Emoiva</span>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
          Digital Growth Studio
        </span>
      </span>
    </span>
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNiche, setActiveNiche] = useState<NicheKey>("dental");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [legalOpen, setLegalOpen] = useState(false);

  const [bizName, setBizName] = useState("");
  const [city, setCity] = useState("");
  const [niche, setNiche] = useState("Dental / Clinic");
  const [website, setWebsite] = useState("");
  const [contact, setContact] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const preview = NICHE_PREVIEWS[activeNiche];

  const handlePreviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const prefilledMailto = `mailto:${EMAIL_ADDR}?subject=${encodeURIComponent(
    `Free Website Preview Request — ${bizName || "My Business"}`
  )}&body=${encodeURIComponent(
    `Hi Arpit,\n\nPlease build a free redesigned website preview for:\n- Business: ${bizName}\n- City: ${city}\n- Niche: ${niche}\n- Current Website: ${
      website || "None"
    }\n- Best Phone/Email: ${contact}\n\nThanks!`
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0b1120]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#" className="focus:outline-none">
            <EmoivaLogo />
          </a>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-700">
            <a href="#how-it-works" className="hover:text-[#0b1120] transition-colors">
              How It Works
            </a>
            <a href="#previews" className="hover:text-[#0b1120] transition-colors">
              Live Previews
            </a>
            <a href="#pricing" className="hover:text-[#0b1120] transition-colors">
              Pricing
            </a>
            <a href="#faq" className="hover:text-[#0b1120] transition-colors">
              FAQ
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="#request-preview"
              className="rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
            >
              Free Preview
            </a>
            <a
              href={PAYU_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-bold text-white shadow-sm hover:bg-emerald-700 transition-colors"
            >
              Launch for ₹9,999
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 md:hidden hover:bg-slate-100"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-3 text-sm font-semibold text-slate-800">
              <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                How It Works
              </a>
              <a href="#previews" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                Live Previews
              </a>
              <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                Pricing
              </a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                FAQ
              </a>
              <a
                href="#request-preview"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg border border-slate-300 px-4 py-2.5 text-center"
              >
                Request Free Preview
              </a>
              <a
                href={PAYU_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-emerald-600 px-4 py-2.5 text-center font-bold text-white"
              >
                Reserve ₹9,999 Launch
              </a>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-slate-200 bg-gradient-to-b from-slate-50 via-white to-white py-14 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wide text-emerald-800">
                <Sparkles className="h-3.5 w-3.5" />
                48-Hour Website Upgrade &middot; India &amp; Global
              </div>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0b1120] sm:text-5xl sm:leading-[1.12]">
                Websites That Turn Local Searches Into Daily Calls
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Most clinics, salons, and local service businesses lose 60%+ of mobile visitors to slow, outdated websites. We audit your online presence, build a live working preview first, and launch your high-converting site in 48 hours for{" "}
                <strong className="text-[#0b1120]">₹9,999 flat</strong> — zero monthly retainers.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={PAYU_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-emerald-700 transition-colors sm:text-base"
                >
                  Reserve Your ₹9,999 Launch
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#request-preview"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-bold text-[#0b1120] hover:bg-slate-50 transition-colors sm:text-base"
                >
                  Request a Free Preview
                </a>
              </div>

              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-slate-600 sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  1-Tap Call &amp; WhatsApp
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  24/7 Quote Capture Form
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Free SSL &amp; Zero Monthly Hosting Fees
                </span>
              </div>
            </div>

            {/* Before vs After Scorecard */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/60">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Conversion Audit Snapshot
                    </p>
                    <p className="text-base font-bold text-[#0b1120]">Typical Local Site vs. Emoiva</p>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800">
                    +3.1× Calls
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3.5">
                  <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4">
                    <span className="text-xs font-bold uppercase text-rose-700">Before</span>
                    <p className="mt-1 text-3xl font-extrabold text-rose-700">34/100</p>
                    <ul className="mt-3 space-y-1.5 text-xs text-slate-700">
                      <li>&times; 4.8s mobile load</li>
                      <li>&times; No click-to-call bar</li>
                      <li>&times; Missing SSL / outdated UI</li>
                      <li>&times; Zero after-hours lead form</li>
                    </ul>
                  </div>

                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-4">
                    <span className="text-xs font-bold uppercase text-emerald-800">After Emoiva</span>
                    <p className="mt-1 text-3xl font-extrabold text-emerald-700">98/100</p>
                    <ul className="mt-3 space-y-1.5 text-xs text-slate-800 font-medium">
                      <li>&#10003; Sub-0.5s instant load</li>
                      <li>&#10003; Sticky Call + WhatsApp</li>
                      <li>&#10003; HTTPS + modern trust UI</li>
                      <li>&#10003; 24/7 booking &amp; FAQ</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-5 rounded-xl bg-[#0b1120] p-4 text-white">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-slate-300">Flat Turnkey Launch</span>
                    <span className="text-sm font-extrabold text-emerald-400">₹9,999 one-time</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-300">
                    See your custom preview before you pay. Ready live on your domain in 48 hours.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">Zero Guesswork Process</p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0b1120] sm:text-3xl">
                From Outdated Link to Live Booking Engine in 3 Steps
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {[
                {
                  num: "01",
                  icon: Zap,
                  title: "Free Live Audit & Custom Demo",
                  desc: "We inspect your speed, SSL, mobile usability, and local SEO gaps — then build a tailored redesign demo for your business first.",
                },
                {
                  num: "02",
                  icon: Globe,
                  title: "Review Your Live Preview Link",
                  desc: "Test your new mobile layout, service menu, click-to-call button, and quote form directly on your phone before committing a rupee.",
                },
                {
                  num: "03",
                  icon: Clock,
                  title: "Launch in 48 Hours (₹9,999 Flat)",
                  desc: "Approve your preview, complete checkout via PayU, and we connect your domain, verified reviews, and lead notifications within 48 hours.",
                },
              ].map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.num}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition-shadow hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0b1120] text-emerald-400">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-xs font-extrabold tracking-widest text-slate-400">{step.num}</span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-[#0b1120]">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive Niche Previews */}
        <section id="previews" className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">Interactive Showcase</p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0b1120] sm:text-3xl">
                Built Specifically for High-Intent Local Businesses
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Switch industries below to preview the conversion structure we tailor for your business.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-2.5" role="tablist" aria-label="Niche previews">
              {(Object.keys(NICHE_PREVIEWS) as NicheKey[]).map((key) => {
                const active = key === activeNiche;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveNiche(key)}
                    className={`rounded-full px-4 py-2 text-sm font-bold transition-colors ${
                      active
                        ? "bg-[#0b1120] text-white shadow-sm"
                        : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {NICHE_PREVIEWS[key].label}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-100 px-4 py-2.5 text-xs text-slate-600">
                <span className="font-semibold text-slate-800">{preview.business} &mdash; Live Layout Concept</span>
                <span className="rounded-md bg-white px-2.5 py-1 font-mono text-[11px] text-slate-600 border border-slate-200">
                  https://{preview.business.toLowerCase().replace(/[^a-z0-9]/g, "")}.in
                </span>
              </div>

              <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 border border-emerald-200">
                    {preview.city}
                  </span>
                  <h3 className="mt-3 text-2xl font-extrabold text-[#0b1120] sm:text-3xl">
                    {preview.headline}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">{preview.subcopy}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {preview.stats.map((st) => (
                      <span
                        key={st}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-800"
                      >
                        &#10003; {st}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href="#request-preview"
                      className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
                    >
                      {preview.cta}
                      <ArrowRight className="h-4 w-4" />
                    </a>
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700">
                      <PhoneCall className="h-4 w-4 text-emerald-600" />
                      1-Tap Call
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Featured Services Grid</p>
                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {preview.services.map((svc) => (
                        <div key={svc} className="rounded-lg border border-slate-200 bg-white p-3">
                          <p className="text-sm font-bold text-[#0b1120]">{svc}</p>
                          <p className="mt-0.5 text-xs text-emerald-700 font-semibold">Instant Quote &rarr;</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="rounded-3xl bg-[#0b1120] p-8 text-white shadow-xl sm:p-12">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
                    <TrendingUp className="h-3.5 w-3.5" />
                    Simple Flat Pricing
                  </span>
                  <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                    Turnkey Launch Package
                  </h2>
                  <p className="mt-2 text-sm text-slate-300 sm:text-base">
                    Everything you need to look trustworthy, rank locally, and capture bookings 24/7 — built and launched in 48 hours.
                  </p>

                  <ul className="mt-6 grid gap-2.5 text-sm text-slate-100 sm:grid-cols-2">
                    {[
                      "Custom mobile-first redesign",
                      "Free SSL / HTTPS security",
                      "1-tap Call & WhatsApp buttons",
                      "24/7 quote & booking form",
                      "Local Google SEO structure",
                      "14 days of free launch edits",
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-slate-700 bg-slate-900/90 p-6 text-center lg:col-span-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">One-Time Setup</p>
                  <p className="mt-2 text-4xl font-extrabold text-white">₹9,999</p>
                  <p className="mt-1 text-xs text-emerald-400 font-semibold">
                    Zero monthly retainer &middot; US/UK clients: $499 USD
                  </p>

                  <a
                    href={PAYU_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3.5 text-sm font-extrabold text-[#052e16] hover:bg-emerald-400 transition-colors"
                  >
                    Pay ₹9,999 via PayU
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  <a
                    href={`mailto:${EMAIL_ADDR}?subject=${encodeURIComponent("Question about the ₹9,999 Website Launch")}`}
                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:bg-slate-800 transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Email {EMAIL_ADDR}
                  </a>

                  <p className="mt-4 inline-flex items-center gap-1.5 text-[11px] text-slate-400">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                    UPI, Cards &amp; NetBanking accepted via PayU
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Free Preview Form */}
        <section id="request-preview" className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
              <div className="text-center">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">See Before You Pay</p>
                <h2 className="mt-2 text-2xl font-extrabold text-[#0b1120] sm:text-3xl">
                  Request Your Free Audit &amp; Custom Preview
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Tell us your business name and city — we will send over a live preview link within 24 hours.
                </p>
              </div>

              <form onSubmit={handlePreviewSubmit} className="mt-7 grid gap-4 sm:grid-cols-2">
                <label className="block text-xs font-bold text-slate-700">
                  Business Name *
                  <input
                    type="text"
                    required
                    value={bizName}
                    onChange={(e) => setBizName(e.target.value)}
                    placeholder="e.g. SmileCraft Dental"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0b1120] focus:border-emerald-600 focus:outline-none"
                  />
                </label>

                <label className="block text-xs font-bold text-slate-700">
                  City *
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Bengaluru"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0b1120] focus:border-emerald-600 focus:outline-none"
                  />
                </label>

                <label className="block text-xs font-bold text-slate-700">
                  Industry / Niche
                  <input
                    type="text"
                    value={niche}
                    onChange={(e) => setNiche(e.target.value)}
                    placeholder="Dental, Clinic, Salon, Gym..."
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0b1120] focus:border-emerald-600 focus:outline-none"
                  />
                </label>

                <label className="block text-xs font-bold text-slate-700">
                  Current Website (optional)
                  <input
                    type="text"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://..."
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0b1120] focus:border-emerald-600 focus:outline-none"
                  />
                </label>

                <label className="block text-xs font-bold text-slate-700 sm:col-span-2">
                  Your Phone / WhatsApp or Email *
                  <input
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="+91 98... or you@business.com"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0b1120] focus:border-emerald-600 focus:outline-none"
                  />
                </label>

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#0b1120] px-6 py-3.5 text-sm font-bold text-white hover:bg-slate-800 transition-colors"
                  >
                    Generate My Free Preview Request
                  </button>
                </div>
              </form>

              {submitted && (
                <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950">
                  <p className="font-bold">
                    Request prepared for {bizName} ({city})!
                  </p>
                  <p className="mt-1 text-xs text-emerald-900">
                    Click below to send your prefilled brief directly to <strong>{EMAIL_ADDR}</strong>, or reserve an instant 48-hour slot via PayU.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    <a
                      href={prefilledMailto}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Send Brief to {EMAIL_ADDR}
                    </a>
                    <a
                      href={PAYU_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-700 px-4 py-2 text-xs font-bold text-emerald-900 hover:bg-emerald-100"
                    >
                      Reserve Now (₹9,999)
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h2 className="text-center text-2xl font-extrabold text-[#0b1120] sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <div className="mt-8 space-y-3">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="rounded-xl border border-slate-200 bg-white">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#0b1120] sm:text-base"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-slate-100 px-5 py-3.5 text-sm leading-relaxed text-slate-600">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-[#0b1120] py-10 text-slate-300">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="text-base font-extrabold text-white">Emoiva &middot; Digital Growth Studio</p>
            <p className="mt-1 text-xs text-slate-400">
              High-converting websites &amp; instant lead capture for local businesses.
            </p>
            <a
              href={`mailto:${EMAIL_ADDR}`}
              className="mt-2 inline-block text-xs font-semibold text-emerald-400 hover:underline"
            >
              {EMAIL_ADDR}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-semibold">
            <a href="#how-it-works" className="hover:text-white">
              How It Works
            </a>
            <a href="#previews" className="hover:text-white">
              Previews
            </a>
            <a href="#pricing" className="hover:text-white">
              Pricing
            </a>
            <button
              type="button"
              onClick={() => setLegalOpen(true)}
              className="hover:text-white cursor-pointer"
            >
              Privacy &amp; Terms
            </button>
            <a
              href="https://www.linkedin.com/in/arpitshivhare/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href="https://www.instagram.com/iarpitshivhare/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Instagram
            </a>
          </div>
        </div>
      </footer>

      {/* Privacy & Terms Modal */}
      {legalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Privacy and Terms"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4"
          onClick={() => setLegalOpen(false)}
        >
          <div
            className="max-w-lg rounded-2xl bg-white p-6 text-slate-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-lg font-extrabold text-[#0b1120]">Privacy &amp; Terms</h3>
              <button
                type="button"
                aria-label="Close legal dialog"
                onClick={() => setLegalOpen(false)}
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-xs leading-relaxed text-slate-600">
              <p>
                <strong>Data Privacy:</strong> Business details submitted via preview forms or email ({EMAIL_ADDR}) are used solely to prepare your website audit, custom demo, and domain launch.
              </p>
              <p>
                <strong>Turnkey Terms:</strong> The ₹9,999 one-time fee (or $499 USD international) covers design, copywriting, SSL setup, and deployment of a single-business conversion website plus 14 days of minor post-launch revisions.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
