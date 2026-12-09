const STEPS = [
  { title: "Free audit", text: "We review your website, Google Business Profile, ads and OTA listings, and show you where bookings are leaking." },
  { title: "Plan", text: "You get a plan for each channel, with budgets and the results to aim for." },
  { title: "Launch", text: "We fix the basics, set up tracking and start the campaigns." },
  { title: "Report", text: "Every month you get a report and a call: what ran, what it brought in, what changes next." },
];

// How an engagement starts: a real sequence, so it is numbered.
export default function Steps() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto w-full max-w-[1240px] px-5 md:px-8">
        <h2 className="max-w-[22ch] text-3xl font-bold tracking-tight text-blue-dark md:text-[2.6rem]/[1.12]">
          How we start with a new property
        </h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {STEPS.map((s, i) => (
            <li key={s.title} className="border-t-2 border-blue-dark pt-5">
              <span className="text-sm font-semibold text-orange-primary">Step {i + 1}</span>
              <h3 className="mt-2 text-xl font-semibold text-blue-dark">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-7 text-[#4A4862]">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
