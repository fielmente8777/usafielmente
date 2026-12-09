import Image from "next/image";

const SERVICES = [
  {
    title: "Google Ads and Meta Ads",
    text: "Search, Performance Max and social campaigns aimed at bookings and enquiries, with conversion tracking set up properly.",
  },
  {
    title: "Search engine optimization",
    text: "Room, location and experience pages that rank for what travelers search, plus technical fixes for speed and indexing.",
  },
  {
    title: "Google Business Profile",
    text: "Photos, posts, review replies and accurate details, so you show up in Maps and local results with a reason to call.",
  },
  {
    title: "OTA management",
    text: "Listings on Booking.com, Expedia and Airbnb kept accurate, competitive and in line with your direct rates.",
  },
  {
    title: "Social media",
    text: "A steady feed of rooms, food and stays that looks like your property, with paid boosts when you have offers.",
  },
  {
    title: "Websites that take bookings",
    text: "Fast, mobile-first sites with a clear path to your booking engine and enquiry forms that reach your inbox.",
  },
];

// What Fielmente runs, as a plain two-column list beside a photo (no card grid).
export default function Services() {
  return (
    <section id="services" className="bg-[#F5F5F9] py-16 md:py-24">
      <div className="mx-auto grid w-full max-w-[1240px] gap-12 px-5 md:px-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="max-w-[18ch] text-3xl font-bold tracking-tight text-blue-dark md:text-[2.6rem]/[1.12]">
            Everything that brings a guest to your front desk
          </h2>
          <p className="mt-5 max-w-[46ch] text-base leading-7 text-[#4A4862]">
            One team plans and runs your marketing across every channel guests use to find and book a stay, and
            reports on it in one place.
          </p>
          <div className="relative mt-8 aspect-[3/2] overflow-hidden rounded-2xl">
            <Image
              src="/images/young-women-planning-summer-vacation-trip-searching-information-booking-hotel-laptop-travel-concept-1536x1024.webp"
              alt="Traveler booking a hotel stay on a laptop"
              fill
              sizes="(min-width: 1024px) 520px, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <ul className="divide-y divide-[#DCDBE6] border-y border-[#DCDBE6]">
          {SERVICES.map((s) => (
            <li key={s.title} className="grid gap-2 py-6 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] sm:gap-8 md:py-7">
              <h3 className="text-lg font-semibold text-blue-dark">{s.title}</h3>
              <p className="text-[15px] leading-7 text-[#4A4862]">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
