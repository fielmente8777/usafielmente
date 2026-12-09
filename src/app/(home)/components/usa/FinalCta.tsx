import { FiArrowUpRight, FiMail } from "react-icons/fi";

// Closing call to action: back to the hero form, or email.
export default function FinalCta() {
  return (
    <section className="bg-blue-dark py-16 text-white md:py-20">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-8 px-5 md:px-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="max-w-[20ch] text-3xl font-bold tracking-tight md:text-[2.6rem]/[1.12]">
            See where your bookings are leaking, for free
          </h2>
          <p className="mt-4 max-w-[52ch] text-base leading-7 text-white/80">
            Send your details and we will review your website, Google profile, ads and OTA listings.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href="#enquire"
            className="inline-flex h-[52px] items-center gap-2 rounded-full bg-orange-primary px-7 font-semibold text-white transition-colors hover:bg-[#e2551f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Get my free audit <FiArrowUpRight aria-hidden="true" size={18} />
          </a>
          <a
            href="mailto:sachin@fielmente.com"
            className="inline-flex h-[52px] items-center gap-2 rounded-full border border-white/40 px-7 font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <FiMail aria-hidden="true" size={18} /> sachin@fielmente.com
          </a>
        </div>
      </div>
    </section>
  );
}
