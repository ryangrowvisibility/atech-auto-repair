import Link from "next/link";

const PHONE = "(415) 337-5425";
const PHONE_TEL = "tel:+14153375425";
const ADDRESS = "5975 Mission St, Daly City, CA 94014";
const MAP_EMBED = "https://maps.google.com/maps?q=5975+Mission+St+Daly+City+CA&output=embed";

const services = [
  {
    n: "01",
    title: "Foreign & Domestic Repair",
    body: "Full diagnostics and repair on every major make. We work on what we know — and we tell you when something is outside our wheelhouse instead of guessing on your dollar.",
  },
  {
    n: "02",
    title: "Classic Vehicle Service",
    body: "One of the few Daly City shops that takes classics seriously. Carbureted engines, points ignitions, vintage transmissions. Repeat customers bring their cars back for decades.",
  },
  {
    n: "03",
    title: "Engine & Transmission",
    body: "From valve cover gaskets to full rebuilds. We diagnose with a scope and a story — what's making the noise, why it started, and what it'll cost to fix it now versus later.",
  },
  {
    n: "04",
    title: "Brakes & Suspension",
    body: "Pads, rotors, lines, calipers. Struts, control arms, ball joints. Daly City hills wear brakes harder than flat-city driving — we measure, we don't eyeball.",
  },
  {
    n: "05",
    title: "Diagnostics & Electrical",
    body: "Check engine lights, intermittent shorts, parasitic battery drain. Modern diagnostic tools paired with twenty-five years of recognizing the patterns the scanner can't read.",
  },
  {
    n: "06",
    title: "Oil, Tune-ups & Service",
    body: "Standard maintenance done right — the right oil for your engine, the right interval for your driving, the right plugs for your model. No package upsells.",
  },
];

const process = [
  {
    n: "1",
    title: "You drive in or call ahead",
    body: "Mission Street, between Junipero Serra and Niantic. Walk-ins welcome. If you call ahead we'll have a bay open and Alex ready to look.",
  },
  {
    n: "2",
    title: "We listen first, then look",
    body: "Tell us what the car is doing — when, where, how often. Most diagnoses start with a clear story. Then we put it on the lift and confirm what we suspected.",
  },
  {
    n: "3",
    title: "We explain what we found",
    body: "Before we fix anything, we walk you through it. What's wrong, what's worn, what's fine. What needs attention now versus what can wait six months.",
  },
  {
    n: "4",
    title: "You decide what to do",
    body: "We quote each item separately so you can choose. No bundles, no required add-ons. If you want only the brakes done today and not the suspension, that's the answer.",
  },
  {
    n: "5",
    title: "We do the work and call you when it's ready",
    body: "Most jobs go same-day or next-day. If a part is on order we tell you when it lands. The car comes back washed of grease and runs the way you remembered.",
  },
];

const testimonials = [
  {
    context: "Honda owner · transparent diagnosis",
    body: "Alex took the time to walk me through everything wrong with my car and what could wait. He was honest about which repairs were urgent and which weren't.",
  },
  {
    context: "Classic car owner · Daly City",
    body: "One of the few shops in Daly City that handles classic cars properly. Alex is genuinely knowledgeable. He doesn't guess.",
  },
  {
    context: "Repeat customer · four cars over the years",
    body: "Brought four different cars here over the years. Always honest, always fair pricing, always quality work. I send everyone I know.",
  },
  {
    context: "Multi-decade customer",
    body: "Twenty years of bringing my vehicles to Atech. Alex tells me when something is fine and I don't need to spend money. That's why we trust him.",
  },
];

const faqs = [
  {
    q: "Do I need an appointment, or can I walk in?",
    a: "Both work. Walk-ins are welcome — if a bay is open we'll get you on the lift. For larger jobs or if you want a specific time slot, call ahead at (415) 337-5425 and we'll book you. Mornings tend to be quieter than afternoons.",
  },
  {
    q: "Do you work on classic cars?",
    a: "Yes — and not many shops in Daly City do. We've worked on carbureted engines, points ignitions, and vintage transmissions for decades. If your car was built before electronic fuel injection, we know what to do with it.",
  },
  {
    q: "Will you tell me what's wrong before you start the work?",
    a: "Always. We diagnose first, then we call you with what we found and what each item costs. You decide what to do before we put a wrench on it. We don't bundle items together — every line is itemized.",
  },
  {
    q: "What areas do you serve?",
    a: "Daly City, San Francisco, Colma, South San Francisco, and Brisbane. We're on Mission Street so we see customers from all over the Peninsula and the City.",
  },
  {
    q: "Do you guarantee your work?",
    a: "Yes. Parts and labor carry a written warranty — we'll go over the specifics for the work you're having done before you commit. Twenty-five years on the same block means we don't run from our work.",
  },
  {
    q: "What kind of vehicles can you service?",
    a: "Foreign and domestic, gas and diesel, classics and modern. From late-model Hondas and Toyotas to vintage American iron. If we don't service something, we'll tell you up front and point you to a shop that does.",
  },
  {
    q: "Are you open Sundays?",
    a: "We're closed Sundays. Open Monday through Saturday, 9:00 AM to 6:00 PM. If you have an emergency on a Sunday, leave a voicemail and we'll get back to you first thing Monday.",
  },
];

const ratings = [
  { stars: "4.9", count: "468", platform: "Google" },
  { stars: "4.6", count: "411", platform: "Yelp" },
  { stars: "4.8", count: "397", platform: "Yahoo Local" },
  { stars: "4.9", count: "179", platform: "Birdeye" },
];

const stats = [
  { n: "25+", label: "Years on Mission Street" },
  { n: "468", label: "Google reviews" },
  { n: "4.9", label: "Average star rating" },
  { n: "5", label: "Cities served on the Peninsula" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: "Atech Auto Repair",
  image: [],
  telephone: "+1-415-337-5425",
  address: {
    "@type": "PostalAddress",
    streetAddress: "5975 Mission St",
    addressLocality: "Daly City",
    addressRegion: "CA",
    postalCode: "94014",
    addressCountry: "US",
  },
  url: "https://atechautorepair.example",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "468",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  areaServed: ["Daly City", "San Francisco", "Colma", "South San Francisco", "Brisbane"],
  priceRange: "$$",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Header */}
      <header className="border-b border-line/60 bg-bg/90 sticky top-0 z-40 backdrop-blur">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-12 h-16 flex items-center justify-between">
          <Link href="#top" className="flex items-baseline gap-2">
            <span className="font-display text-[1.4rem] font-bold tracking-tight text-ink">
              Atech
            </span>
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-amber">
              Auto Repair · est. 1999
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-7 text-sm text-ink-dim">
            <a href="#standards" className="hover:text-amber transition-colors">Standards</a>
            <a href="#services" className="hover:text-amber transition-colors">Services</a>
            <a href="#process" className="hover:text-amber transition-colors">How we work</a>
            <a href="#reviews" className="hover:text-amber transition-colors">Reviews</a>
            <a href="#faq" className="hover:text-amber transition-colors">FAQ</a>
          </nav>
          <a
            href={PHONE_TEL}
            className="font-mono text-[0.78rem] tracking-tight bg-amber text-bg px-4 py-2 rounded-sm hover:bg-amber-deep transition-colors"
          >
            {PHONE}
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero — editorial split */}
        <section className="relative overflow-hidden">
          <div className="mx-auto max-w-[88rem] px-6 lg:px-12 pt-20 lg:pt-28 pb-20 lg:pb-32">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-end">
              <div className="lg:col-span-8">
                <div className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-amber mb-8">
                  <span>Daly City · Mission Street</span>
                  <span className="mx-3 text-line">/</span>
                  <span className="text-ink-mute">Bay Area / Peninsula</span>
                </div>
                <h1 className="font-display font-bold leading-[0.92] tracking-[-0.02em] text-[clamp(2.6rem,8.5vw,7rem)]">
                  Bring it to <span className="italic text-amber">Alex.</span>
                  <br />
                  He'll tell you<br />
                  what's actually<br />
                  wrong.
                </h1>
                <p className="mt-10 max-w-[42ch] text-lg lg:text-xl text-ink-dim leading-relaxed">
                  Twenty-five years on Mission Street fixing foreign, domestic,
                  and classic cars. Honest diagnoses, fair quotes, and the highest review
                  count of any independent shop in Daly City.
                </p>
                <div className="mt-10 flex flex-wrap items-center gap-3">
                  <a
                    href={PHONE_TEL}
                    className="inline-flex items-center gap-3 bg-amber text-bg font-display font-semibold text-lg px-7 py-4 rounded-sm hover:bg-amber-deep transition-colors"
                  >
                    Call {PHONE}
                    <ArrowRight />
                  </a>
                  <a
                    href="#process"
                    className="inline-flex items-center gap-2 text-ink-dim hover:text-ink font-display text-lg px-2 py-4"
                  >
                    See how we work
                  </a>
                </div>
              </div>

              <aside className="lg:col-span-4">
                <div className="bevel rounded-md p-6 space-y-5">
                  <div>
                    <div className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-ink-mute">
                      The shop
                    </div>
                    <div className="mt-2 font-display text-2xl text-ink leading-tight">
                      5975 Mission St
                    </div>
                    <div className="text-ink-dim">Daly City, CA 94014</div>
                  </div>
                  <div className="h-px bg-line/60" />
                  <div>
                    <div className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-ink-mute">
                      Hours
                    </div>
                    <div className="mt-2 font-mono text-sm text-ink-dim leading-relaxed">
                      <div className="flex justify-between"><span>Mon – Sat</span><span className="text-ink">9 – 6</span></div>
                      <div className="flex justify-between"><span>Sunday</span><span className="text-ink-mute">Closed</span></div>
                    </div>
                  </div>
                  <div className="h-px bg-line/60" />
                  <div>
                    <div className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-ink-mute">
                      Owner
                    </div>
                    <div className="mt-2 font-display text-xl text-ink">Alex</div>
                    <div className="text-ink-dim text-sm">On the floor every day, every car.</div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Star-Rating Strip */}
        <section className="border-y border-line/60 bg-bg-elev/50">
          <div className="mx-auto max-w-[88rem] px-6 lg:px-12 py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-8 items-center">
              {ratings.map((r) => (
                <div key={r.platform} className="flex items-baseline gap-3">
                  <Stars />
                  <div className="font-mono text-sm text-ink">
                    <span className="text-amber font-bold">{r.stars}</span>
                    <span className="mx-1.5 text-ink-mute">·</span>
                    <span className="text-ink-dim">{r.count} {r.platform}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Long-form Standards Statement */}
        <section id="standards" className="bg-bg-elev/30">
          <div className="mx-auto max-w-[88rem] px-6 lg:px-12 py-24 lg:py-36">
            <div className="grid lg:grid-cols-12 gap-12">
              <div className="lg:col-span-3">
                <div className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-amber sticky top-24">
                  § 01 / Standards
                </div>
              </div>
              <div className="lg:col-span-9 space-y-7">
                <p className="font-display text-3xl lg:text-[2.5rem] leading-[1.18] tracking-[-0.01em] text-ink">
                  When you bring your car in, the first thing we do is listen.
                  Most diagnoses start with the customer's story — when the noise
                  started, what it sounds like, what changed before it began.
                </p>
                <div className="grid md:grid-cols-2 gap-x-12 gap-y-5 text-ink-dim text-lg leading-[1.65] max-w-none">
                  <p>
                    Then the car goes on the lift. We confirm what we suspected,
                    rule out what we didn't, and write down what we found. Before
                    we touch a wrench to fix anything, we call you. We tell you
                    what's wrong, what's wearing, what's fine. We tell you what
                    needs attention now and what can reasonably wait six months.
                  </p>
                  <p>
                    We itemize each repair separately. If the brakes need to be
                    done and the suspension is getting close, those are two
                    separate quotes. You decide which to do today and which to
                    schedule for later. We don't bundle, and we don't push. We've
                    been on the same block on Mission Street since 1999, and
                    we plan to be here in 2049.
                  </p>
                </div>
                <div className="pt-4 flex items-center gap-4">
                  <div className="h-px flex-1 rule-amber" />
                  <span className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-amber">
                    A. — Owner
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services">
          <div className="mx-auto max-w-[88rem] px-6 lg:px-12 py-24 lg:py-32">
            <div className="flex items-end justify-between mb-14 flex-wrap gap-4">
              <div>
                <div className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-amber mb-3">
                  § 02 / Services
                </div>
                <h2 className="font-display text-[clamp(2.4rem,5.5vw,4.2rem)] font-bold leading-[0.95] tracking-[-0.015em] text-ink max-w-[18ch]">
                  Foreign, domestic, classic.
                </h2>
              </div>
              <p className="text-ink-mute font-mono text-sm max-w-[34ch]">
                We work on what we know, and we say so when something is outside
                our wheelhouse.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-line/40 border border-line/40">
              {services.map((s) => (
                <article
                  key={s.n}
                  className="bg-bg p-8 lg:p-10 group hover:bg-bg-elev/60 transition-colors"
                >
                  <div className="flex items-baseline justify-between mb-6">
                    <span className="font-mono text-[0.7rem] tracking-[0.2em] text-amber">
                      {s.n}
                    </span>
                    <span className="text-ink-mute group-hover:text-amber transition-colors">
                      <ArrowRight />
                    </span>
                  </div>
                  <h3 className="font-display text-2xl text-ink leading-tight mb-3">
                    {s.title}
                  </h3>
                  <p className="text-ink-dim leading-[1.65]">{s.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Strip */}
        <section className="bg-bg-elev/40 border-y border-line/60">
          <div className="mx-auto max-w-[88rem] px-6 lg:px-12 py-16 lg:py-24">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10">
              {stats.map((s) => (
                <div key={s.label} className="animate-up">
                  <div className="font-display font-bold text-amber text-[clamp(3rem,7vw,5.5rem)] leading-none tracking-[-0.02em]">
                    {s.n}
                  </div>
                  <div className="mt-3 font-mono text-xs uppercase tracking-[0.18em] text-ink-dim max-w-[22ch]">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Hero pull-quote */}
        <section className="relative">
          <div className="mx-auto max-w-[88rem] px-6 lg:px-12 py-24 lg:py-36">
            <div className="grid lg:grid-cols-12 gap-8">
              <div className="hidden lg:block lg:col-span-1 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-amber">
                § 03
              </div>
              <blockquote className="lg:col-span-10">
                <p className="font-display italic text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.18] tracking-[-0.01em] text-ink">
                  &ldquo;Twenty years of bringing my vehicles to Atech. Alex tells
                  me when something is fine and I don&rsquo;t need to spend money.
                  That&rsquo;s why we trust him.&rdquo;
                </p>
                <footer className="mt-10 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-amber">
                  Multi-decade customer · Daly City
                </footer>
              </blockquote>
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="bg-bg-elev/30 border-y border-line/60">
          <div className="mx-auto max-w-[88rem] px-6 lg:px-12 py-24 lg:py-36">
            <div className="grid lg:grid-cols-12 gap-12 mb-16">
              <div className="lg:col-span-3">
                <div className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-amber mb-3">
                  § 04 / How we work
                </div>
              </div>
              <h2 className="lg:col-span-9 font-display text-[clamp(2.4rem,5.5vw,4.2rem)] font-bold leading-[0.95] tracking-[-0.015em] text-ink">
                A walk-through. Then the work.
              </h2>
            </div>
            <ol className="grid md:grid-cols-2 lg:grid-cols-5 gap-px bg-line/40 border border-line/40">
              {process.map((p) => (
                <li key={p.n} className="bg-bg p-7 lg:p-8 flex flex-col">
                  <span className="font-display font-bold text-[3rem] leading-none text-amber mb-5">
                    {p.n}
                  </span>
                  <h3 className="font-display text-xl text-ink leading-tight mb-3">
                    {p.title}
                  </h3>
                  <p className="text-ink-dim text-sm leading-[1.65]">{p.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Testimonial Cards */}
        <section id="reviews">
          <div className="mx-auto max-w-[88rem] px-6 lg:px-12 py-24 lg:py-32">
            <div className="grid lg:grid-cols-12 gap-12 mb-14">
              <div className="lg:col-span-3">
                <div className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-amber mb-3">
                  § 05 / Reviews
                </div>
              </div>
              <div className="lg:col-span-9">
                <h2 className="font-display text-[clamp(2.4rem,5.5vw,4.2rem)] font-bold leading-[0.95] tracking-[-0.015em] text-ink">
                  468 Google reviews. <span className="text-amber">4.9 stars.</span>
                </h2>
                <p className="mt-5 text-ink-dim text-lg max-w-[55ch] leading-[1.65]">
                  The most-reviewed independent auto shop in Daly City. Customers
                  describe Alex the same way every time: honest, transparent,
                  and unwilling to start work without explaining what he found
                  first.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-px bg-line/40 border border-line/40">
              {testimonials.map((t, i) => (
                <article key={i} className="bg-bg p-8 lg:p-10">
                  <Stars className="text-amber mb-5" />
                  <p className="font-display text-xl lg:text-[1.4rem] leading-[1.4] text-ink mb-6">
                    &ldquo;{t.body}&rdquo;
                  </p>
                  <div className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-ink-mute">
                    {t.context}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Owner Portrait Section (typeset, no photo) */}
        <section className="bg-bg-elev/40 border-y border-line/60">
          <div className="mx-auto max-w-[88rem] px-6 lg:px-12 py-24 lg:py-36">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5">
                <div className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-amber mb-5">
                  § 06 / Owner
                </div>
                <div className="font-display font-bold text-[clamp(5rem,18vw,12rem)] leading-[0.85] tracking-[-0.04em] text-ink">
                  Alex.
                </div>
                <div className="mt-2 font-mono text-sm text-ink-mute">
                  On the floor every day. Every car.
                </div>
              </div>
              <div className="lg:col-span-7 space-y-5 text-lg text-ink-dim leading-[1.7]">
                <p>
                  Alex has owned and operated Atech Auto Repair since 1999.
                  Twenty-five years on the same block on Mission Street, working
                  on foreign, domestic, and classic vehicles for customers from
                  Daly City to San Francisco to Brisbane. The kind of mechanic
                  whose customers bring four different cars to him over twenty
                  years and recommend him to everyone they know.
                </p>
                <p>
                  His standard is the same on every job: listen first, look
                  carefully, then explain. No upsell, no bundling, no pressure.
                  Customers who knew nothing about cars walked into the shop
                  twenty years ago and now bring their kids&rsquo; cars in for
                  service. That kind of repeat business doesn&rsquo;t happen by
                  accident.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq">
          <div className="mx-auto max-w-[88rem] px-6 lg:px-12 py-24 lg:py-36">
            <div className="grid lg:grid-cols-12 gap-12">
              <div className="lg:col-span-4">
                <div className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-amber mb-3 sticky top-24">
                  § 07 / Questions
                </div>
                <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-bold leading-[1.0] tracking-[-0.015em] text-ink mt-6 lg:mt-3">
                  Before you call.
                </h2>
                <p className="mt-5 text-ink-dim leading-[1.65] max-w-[28ch]">
                  Answers to what most customers ask before bringing the car in.
                </p>
              </div>
              <div className="lg:col-span-8">
                <ul className="border-t border-line/60">
                  {faqs.map((f, i) => (
                    <li key={i} className="border-b border-line/60">
                      <details className="group">
                        <summary className="cursor-pointer list-none py-6 flex items-start justify-between gap-6">
                          <h3 className="font-display text-xl lg:text-2xl text-ink leading-tight">
                            {f.q}
                          </h3>
                          <span className="text-amber text-2xl mt-1 transition-transform group-open:rotate-45">
                            +
                          </span>
                        </summary>
                        <p className="pb-7 text-ink-dim leading-[1.7] max-w-[68ch]">
                          {f.a}
                        </p>
                      </details>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Contact / Split */}
        <section id="contact" className="bg-bg-elev/30 border-t border-line/60">
          <div className="mx-auto max-w-[88rem] px-6 lg:px-12 py-24 lg:py-36">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
              <div>
                <div className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-amber mb-5">
                  § 08 / Visit
                </div>
                <h2 className="font-display font-bold text-[clamp(2.4rem,5.5vw,4.2rem)] leading-[0.95] tracking-[-0.015em] text-ink">
                  Drive in or call ahead.
                </h2>
                <a
                  href={PHONE_TEL}
                  className="mt-10 block font-display font-bold text-[clamp(2.5rem,6vw,4.5rem)] leading-none text-amber hover:text-amber-deep transition-colors tracking-[-0.02em]"
                >
                  {PHONE}
                </a>
                <dl className="mt-12 space-y-6 text-ink-dim">
                  <div>
                    <dt className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-ink-mute">
                      Address
                    </dt>
                    <dd className="mt-1.5 font-display text-xl text-ink">
                      {ADDRESS}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-ink-mute">
                      Hours
                    </dt>
                    <dd className="mt-1.5 font-mono text-sm space-y-1 text-ink-dim">
                      <div className="flex justify-between max-w-[20rem]"><span>Monday – Saturday</span><span className="text-ink">9:00 – 18:00</span></div>
                      <div className="flex justify-between max-w-[20rem]"><span>Sunday</span><span className="text-ink-mute">Closed</span></div>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-ink-mute">
                      Service Area
                    </dt>
                    <dd className="mt-1.5 text-ink">
                      Daly City · San Francisco · Colma · South San Francisco · Brisbane
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="bevel rounded-md overflow-hidden min-h-[26rem]">
                <iframe
                  src={MAP_EMBED}
                  className="w-full h-full min-h-[26rem]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Atech Auto Repair on Mission Street"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-bg border-t border-line/60">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-12 py-14">
          <div className="grid md:grid-cols-3 gap-10 items-end">
            <div>
              <div className="font-display text-3xl font-bold text-ink leading-none">
                Atech
              </div>
              <div className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-amber">
                Auto Repair · Daly City · est. 1999
              </div>
            </div>
            <div className="text-sm text-ink-dim">
              <a href={PHONE_TEL} className="block text-ink hover:text-amber transition-colors font-display text-lg">{PHONE}</a>
              <span className="block">{ADDRESS}</span>
              <span className="block mt-1 font-mono text-[0.7rem] text-ink-mute">Mon – Sat · 9 – 6</span>
            </div>
            <div className="text-xs text-ink-mute font-mono md:text-right">
              © {new Date().getFullYear()} Atech Auto Repair.<br />
              Foreign · Domestic · Classic.
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

function ArrowRight() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="square"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}

function Stars({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center gap-0.5 text-amber ${className}`}
      aria-label="5 stars"
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2l2.9 6.9L22 10l-5.5 4.8L18.2 22 12 18.4 5.8 22l1.7-7.2L2 10l7.1-1.1L12 2z" />
        </svg>
      ))}
    </div>
  );
}
