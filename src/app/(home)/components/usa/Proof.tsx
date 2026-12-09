const FACTS = [
  { value: "500+", label: "hotels and resorts marketed" },
  { value: "50+", label: "restaurants marketed" },
  { value: "10+", label: "countries worked in" },
  { value: "15+", label: "years in hospitality" },
];

// Plain row of Fielmente's track record, straight under the hero.
export default function Proof() {
  return (
    <section aria-label="Fielmente in numbers" className="border-b border-[#E6E5EE] bg-white">
      <dl className="mx-auto grid w-full max-w-[1240px] grid-cols-2 px-5 md:grid-cols-4 md:px-8">
        {FACTS.map((f, i) => (
          <div
            key={f.label}
            className={`flex flex-col gap-1 py-7 md:py-9 ${i % 2 === 1 ? "pl-5 md:pl-8" : ""} ${
              i > 0 ? "md:border-l md:border-[#E6E5EE] md:pl-8" : ""
            } ${i >= 2 ? "border-t border-[#E6E5EE] md:border-t-0" : ""}`}
          >
            <dt className="order-2 text-sm text-[#5E5C74]">{f.label}</dt>
            <dd className="order-1 text-3xl font-bold tracking-tight text-blue-dark md:text-4xl">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
