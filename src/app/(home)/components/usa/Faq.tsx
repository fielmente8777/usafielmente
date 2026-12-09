const QUESTIONS = [
  {
    q: "Do you work with hotels in the United States?",
    a: "Yes. Fielmente works with hotels, resorts and restaurants in more than 10 countries. Campaigns, listings and reports are set up for your market, currency and guests.",
  },
  {
    q: "What do you need from us to start?",
    a: "Access to your Google Ads, Google Business Profile, website analytics and OTA extranets, or an invite as a manager. After the audit we tell you exactly what is needed.",
  },
  {
    q: "What does the free audit cover?",
    a: "Your website and booking path, Google Business Profile, current ads and tracking, and your OTA listings. You get a short list of what to fix first, whether or not you work with us.",
  },
  {
    q: "Can you manage only one channel, like Google Ads?",
    a: "Yes. Many properties start with one channel and add others once it is working.",
  },
  {
    q: "How will we know it is working?",
    a: "Tracking is set up before campaigns start, and every month you get a report on enquiries, bookings and spend, plus a call to go through it.",
  },
];

// Native <details> so it works without JavaScript and is keyboard accessible.
export default function Faq() {
  return (
    <section className="bg-[#F5F5F9] py-16 md:py-24">
      <div className="mx-auto grid w-full max-w-[1240px] gap-10 px-5 md:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <h2 className="max-w-[16ch] text-3xl font-bold tracking-tight text-blue-dark md:text-[2.6rem]/[1.12]">
          Questions US properties ask us
        </h2>
        <div className="divide-y divide-[#DCDBE6] border-y border-[#DCDBE6]">
          {QUESTIONS.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-blue-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-primary [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden="true"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-blue-dark/30 text-xl leading-none transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-[62ch] text-[15px] leading-7 text-[#4A4862]">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
