import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";

// Figures are copied from Fielmente's published case studies and the /our-work/ page on fielmente.com,
// which take them from each client's own ad accounts and reports. Keep them in sync with those pages.
const SITE = "https://fielmente.com";

const FEATURED = {
  client: "Hotel & Thalasso Villa Antilla",
  location: "Orio, Spain",
  headline: "4.6× reported return on ad spend over Black Friday",
  text: "Google Performance Max and Meta campaigns in Spanish and French, with purchase tracking fixed before launch.",
  metrics: [
    { value: "€5,805", label: "ad-attributed sales on €1,273 media spend" },
    { value: "+51%", label: "online shop sales, year on year" },
    { value: "8.8×", label: "return on Spain's Google Performance Max" },
  ],
  img: "/images/usa/work/villa-antilla.jpg",
  alt: "Hotel & Thalasso Villa Antilla, a white curved building, seen across the beach at Orio, Spain",
  href: `${SITE}/case-study/villa-antilla-black-friday-2026/`,
  period: "Black Friday 2026, reported by the client",
};

const STUDIES = [
  {
    client: "Naturoville Wellness Resort",
    location: "Uttarakhand, India",
    headline: "9.5× more enquiries on almost the same budget",
    metrics: [
      { value: "149 → 1,416", label: "enquiries a month" },
      { value: "−89%", label: "cost per enquiry" },
    ],
    img: "/images/usa/work/naturoville-site.webp",
    alt: "Naturoville Wellness Resort website",
    href: `${SITE}/case-study/naturoville-google-ads/`,
  },
  {
    client: "The Rudraksh, A Himalayan Retreat",
    location: "Uttarakhand, India",
    headline: "From 4 to 447 enquiries a month",
    metrics: [
      { value: "4,467", label: "enquiries in 10 months" },
      { value: "−97%", label: "cost per enquiry" },
    ],
    img: "/images/usa/work/rudraksh-site.webp",
    alt: "The Rudraksh retreat website",
    href: `${SITE}/case-study/the-rudraksh-google-ads/`,
  },
  {
    client: "Syah Udaipur",
    location: "Rajasthan, India",
    headline: "From #9 to #5 of 961 restaurants on Tripadvisor",
    metrics: [
      { value: "< 2 months", label: "to reach the top 5" },
      { value: "5.0", label: "rating from 327 reviews" },
    ],
    img: "/images/usa/work/syah-site.webp",
    alt: "Syah Udaipur reservation website",
    href: `${SITE}/case-study/syah-udaipur-tripadvisor-ads/`,
  },
];

const linkClass =
  "inline-flex items-center gap-1.5 font-semibold text-blue-dark underline decoration-orange-primary decoration-2 underline-offset-4 hover:text-orange-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-primary";

export default function OurWork() {
  return (
    <section id="our-work" className="bg-white py-16 md:py-24">
      <div className="mx-auto w-full max-w-[1240px] px-5 md:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="max-w-[20ch] text-3xl font-bold tracking-tight text-blue-dark md:text-[2.6rem]/[1.12]">
              Our work, measured in bookings and enquiries
            </h2>
            <p className="mt-4 max-w-[58ch] text-base leading-7 text-[#4A4862]">
              Across 23 hospitality Google Ads accounts we track 54,916 guest enquiries from calls, WhatsApp, forms and
              Book Now buttons, and cut the cost per enquiry by 70% from 2024 to 2026.
            </p>
          </div>
          <a href={`${SITE}/our-work/`} className={`${linkClass} shrink-0`}>
            See all our work <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>

        {/* Featured study: the European property, closest to a US audience. */}
        <article className="mt-12 grid overflow-hidden rounded-[24px] bg-blue-dark text-white lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[440px]">
            <Image src={FEATURED.img} alt={FEATURED.alt} fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col p-6 sm:p-9 lg:p-12">
            <p className="text-sm font-semibold text-[#FFB594]">
              {FEATURED.client}, {FEATURED.location}
            </p>
            <h3 className="mt-3 max-w-[22ch] text-2xl font-bold leading-tight sm:text-[2rem]">{FEATURED.headline}</h3>
            <p className="mt-4 max-w-[52ch] text-[15px] leading-7 text-white/80">{FEATURED.text}</p>
            <dl className="mt-8 grid gap-6 border-t border-white/15 pt-6 sm:grid-cols-3">
              {FEATURED.metrics.map((m) => (
                <div key={m.label} className="flex flex-col gap-1">
                  <dt className="order-2 text-sm leading-6 text-white/75">{m.label}</dt>
                  <dd className="order-1 text-3xl font-bold tracking-tight">{m.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
              <p className="text-xs text-white/55">{FEATURED.period}</p>
              <a
                href={FEATURED.href}
                className="inline-flex items-center gap-1.5 font-semibold text-white underline decoration-orange-primary decoration-2 underline-offset-4 hover:text-[#FFB594] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Read the case study <FiArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>

        <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {STUDIES.map((s) => (
            <article key={s.client} className="flex flex-col">
              <a
                href={s.href}
                tabIndex={-1}
                aria-hidden="true"
                className="relative block aspect-[16/10] overflow-hidden rounded-2xl border border-[#E6E5EE] bg-[#F5F5F9]"
              >
                <Image src={s.img} alt="" fill sizes="(min-width: 768px) 380px, 100vw" className="object-cover object-top" />
              </a>
              <p className="mt-5 text-sm text-[#5E5C74]">
                {s.client}, {s.location}
              </p>
              <h3 className="mt-1.5 text-xl font-semibold leading-snug text-blue-dark">{s.headline}</h3>
              <dl className="mt-4 grid grid-cols-2 gap-4 border-t border-[#E6E5EE] pt-4">
                {s.metrics.map((m) => (
                  <div key={m.label} className="flex flex-col gap-0.5">
                    <dt className="order-2 text-sm text-[#5E5C74]">{m.label}</dt>
                    <dd className="order-1 text-2xl font-bold tracking-tight text-blue-dark">{m.value}</dd>
                  </div>
                ))}
              </dl>
              <a href={s.href} className={`${linkClass} mt-5 self-start`}>
                Read the case study <FiArrowUpRight aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>

        <p className="mt-10 max-w-[80ch] text-xs leading-5 text-[#7A7890]">
          Figures come from each client&apos;s own ad accounts and reports, as published in the full case studies on
          fielmente.com. Results vary by property, market and budget.
        </p>
      </div>
    </section>
  );
}
