import Image, { getImageProps } from "next/image";
import HeroForm from "./HeroForm";

const ALT = "Hotel concierge with a guest's suitcase at the reception desk";

// Photo-led hero: headline on the left, the enquiry form as a vertical card on the right.
// Stacks on phones and tablets; the section grows with its content.
export default function Hero() {
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({ src: "/images/usa/hero-desktop.webp", alt: ALT, fill: true, sizes: "100vw", priority: true });
  const { props: mobileImg } = getImageProps({ src: "/images/usa/hero-mobile.webp", alt: ALT, fill: true, sizes: "100vw", priority: true });

  return (
    <section className="relative isolate overflow-hidden bg-blue-dark">
      <picture>
        <source media="(min-width: 1024px)" srcSet={desktopSrcSet} sizes="100vw" />
        <img {...mobileImg} alt={ALT} className="-z-20 object-cover object-[50%_20%]" />
      </picture>
      {/* Navy wash: solid behind the text, lighter over the concierge, solid again behind the form on phones. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-blue-dark/80 via-blue-dark/75 to-blue-dark lg:bg-gradient-to-r lg:from-blue-dark lg:via-blue-dark/55 lg:to-blue-dark/70"
      />

      <div className="mx-auto grid w-full max-w-[1240px] items-center gap-10 px-5 pb-12 pt-10 md:px-8 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-16 lg:py-24">
        <div className="min-w-0 text-white">
          <p className="text-sm font-semibold text-[#FFB594]">Fielmente for US hotels, resorts and restaurants</p>
          <h1 className="mt-4 max-w-[17ch] text-[2.1rem]/[1.1] font-bold tracking-tight sm:text-5xl/[1.08] lg:text-[3.6rem]/[1.04]">
            More direct bookings, fewer OTA commissions.
          </h1>
          <p className="mt-5 max-w-[52ch] text-base leading-7 text-white/85 sm:text-lg sm:leading-8">
            We run Google Ads, SEO, your Google Business Profile, social media and OTA listings for hospitality
            businesses, so more guests find you and book with you directly.
          </p>
          <ul className="mt-7 grid max-w-xl gap-2.5 text-[15px] text-white/90 sm:grid-cols-2">
            {["Hospitality marketing only", "One team for ads, SEO and OTAs", "Monthly report and review call", "Free audit before you commit"].map(
              (t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-orange-primary" />
                  {t}
                </li>
              ),
            )}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="rounded-xl bg-white px-3 py-2">
              <Image src="/images/usa/google-partner.png" alt="Google Partner" width={104} height={40} className="h-8 w-auto" />
            </span>
            <span className="rounded-xl bg-white px-3 py-2">
              <Image src="/images/usa/meta-business-partner.png" alt="Meta Business Partner" width={104} height={40} className="h-8 w-auto" />
            </span>
          </div>
        </div>

        <div className="mx-auto w-full max-w-md lg:max-w-none">
          <HeroForm />
        </div>
      </div>
    </section>
  );
}
