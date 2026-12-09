"use client";

import FormShield from "@/components/FormShield";
import { markLeadSubmitted } from "@/lib/leadPrompt";
import { emailError, nameError, phoneError } from "@/lib/leadGuard";
import { postLead } from "@/lib/postLead";
import { countries } from "@/utils/countryCode";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { FiArrowUpRight, FiMail, FiPhone, FiUser } from "react-icons/fi";
import { MdOutlineHotel } from "react-icons/md";

type Field = "name" | "phone" | "email";

const fieldBox =
  "flex items-center gap-3 rounded-xl border border-white/25 bg-[#0b0828]/55 px-3.5 h-[52px] text-white transition-colors focus-within:border-white focus-within:bg-[#0b0828]/75";
const inputClass = "w-full min-w-0 bg-transparent text-[15px] text-white placeholder:text-white/65 focus:outline-none";

// The enquiry form in the hero: a vertical card. Goes through /api/lead (bot checks) to the Eazotel CRM.
export default function HeroForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [countryCode, setCountryCode] = useState("+1");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [property, setProperty] = useState("");
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sending, setSending] = useState(false);
  const [formError, setFormError] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const next: Partial<Record<Field, string>> = {};
    const n = nameError(name);
    const p = phoneError(countryCode, phone);
    const m = emailError(email);
    if (n) next.name = n;
    if (p) next.phone = p;
    if (m) next.email = m;
    setErrors(next);
    setFormError("");
    if (Object.keys(next).length) return;

    setSending(true);
    const description = property.trim() ? `Property: ${property.trim()}` : "";
    const { data } = await postLead(
      "crm",
      {
        Name: name.trim(),
        email: email.trim(),
        Contact: `${countryCode}${phone}`,
        Description: description,
        source_url: window.location.href,
      },
      form,
      { name, email, countryCode, phone, message: description },
    );
    setSending(false);
    if (data.Status) {
      markLeadSubmitted();
      router.push(`/thank-you/?name=${encodeURIComponent(name.trim())}`);
    } else {
      setFormError(data.message || "Your details didn't send. Check them and try again, or email sachin@fielmente.com.");
    }
  }

  const err = (f: Field) =>
    errors[f] ? (
      <p id={`usa-${f}-error`} className="mt-1.5 text-[13px] text-[#ffb59a]">
        {errors[f]}
      </p>
    ) : null;

  return (
    <form
      id="enquire"
      onSubmit={submit}
      noValidate
      aria-labelledby="usa-form-title"
      className="relative flex scroll-mt-28 flex-col gap-3 rounded-[22px] border border-white/20 bg-white/10 p-5 shadow-[0_24px_60px_rgba(5,3,25,0.5)] backdrop-blur-md sm:p-6"
    >
      <FormShield />
      <div className="mb-1 text-white">
        <h2 id="usa-form-title" className="text-xl font-semibold">
          Get a free marketing audit
        </h2>
        <p className="mt-1 text-sm text-white/80">We review your website, Google profile and OTA listings, then send you what to fix first.</p>
      </div>

      <div>
        <label className={fieldBox}>
          <span className="sr-only">Full name</span>
          <FiUser aria-hidden="true" className="shrink-0 text-white/80" size={18} />
          <input
            name="name"
            autoComplete="name"
            placeholder="Full name*"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "usa-name-error" : undefined}
            className={inputClass}
          />
        </label>
        {err("name")}
      </div>

      <div>
        <div className={fieldBox}>
          <FiPhone aria-hidden="true" className="shrink-0 text-white/80" size={18} />
          <select
            aria-label="Country code"
            value={countryCode}
            onChange={(e) => setCountryCode(e.target.value)}
            className="shrink-0 bg-transparent text-[15px] text-white focus:outline-none"
            style={{ inlineSize: `${countryCode.length + 2.5}ch` }}
          >
            {countries.map((c) => (
              <option key={`${c.name}${c.code}`} value={c.code} className="text-black">
                {c.code}
              </option>
            ))}
          </select>
          <span aria-hidden="true" className="h-6 w-px shrink-0 bg-white/30" />
          <input
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="Phone number*"
            aria-label="Phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 15))}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "usa-phone-error" : undefined}
            className={inputClass}
          />
        </div>
        {err("phone")}
      </div>

      <div>
        <label className={fieldBox}>
          <span className="sr-only">Email</span>
          <FiMail aria-hidden="true" className="shrink-0 text-white/80" size={18} />
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Work email*"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "usa-email-error" : undefined}
            className={inputClass}
          />
        </label>
        {err("email")}
      </div>

      <label className={fieldBox}>
        <span className="sr-only">Hotel or restaurant name (optional)</span>
        <MdOutlineHotel aria-hidden="true" className="shrink-0 text-white/80" size={19} />
        <input
          name="property"
          autoComplete="organization"
          placeholder="Hotel or restaurant name"
          value={property}
          onChange={(e) => setProperty(e.target.value)}
          className={inputClass}
        />
      </label>

      {formError && (
        <p role="alert" className="text-sm text-[#ffb59a]">
          {formError}
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className="mt-1 flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-orange-primary px-6 font-semibold text-white transition-colors hover:bg-[#e2551f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-60"
      >
        {sending ? "Sending…" : "Get my free audit"}
        {!sending && <FiArrowUpRight aria-hidden="true" size={18} />}
      </button>
      <p className="text-center text-xs text-white/60">No cost and no obligation.</p>
    </form>
  );
}
