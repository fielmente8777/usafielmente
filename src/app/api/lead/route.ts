// Website lead intake. Every form on this site posts here; this route filters out bots and only
// then sends the lead on to where that form always sent it (the Eazotel CRM, or Privyr).
//
// Before, forms posted straight from the browser, so any bot could send junk leads
// ("Yvvwcg Nhjix", +91 30… numbers, random-letter messages).
//
// Filters, cheapest first:
//   1. Hidden honeypot field filled in            -> dropped (bot)
//   2. Form sent in under 3 seconds                -> dropped (bot)
//   3. Same phone number again within 10 minutes  -> dropped (duplicate / double click)
//   4. More than 5 leads from one IP in 10 minutes -> dropped (flood)
//   5. Random-letter name or message, impossible phone, bad email -> refused with a message a person can fix
//   6. Cloudflare Turnstile, when NEXT_PUBLIC_TURNSTILE_SITE_KEY and TURNSTILE_SECRET_KEY are both set
// Dropped leads get the same "success" answer as real ones, so bots get no signal to adapt to.
// 3 and 4 live in this server instance's memory (capped): they catch bursts, not slow repeat attacks.
import { emailError, looksRandomMessage, MIN_FILL_MS, nameError, phoneError } from "@/lib/leadGuard";

// The only places this route will forward to. The browser picks one by name, never by URL.
const TARGETS = {
  crm: "https://nexon.eazotel.com/eazotel/addcontacts",
  privyr: "https://www.privyr.com/api/v1/incoming-leads/0vZfjMQw/7lHAUjtz",
} as const;
type Target = keyof typeof TARGETS;

// Fields each destination accepts; anything else in the browser's payload is dropped.
const ALLOWED: Record<Target, string[]> = {
  crm: ["Name", "email", "Contact", "Description", "Subject", "source_url", "created_from"],
  privyr: ["name", "email", "phone", "message", "display_name", "notes"],
};

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_IP = 5;
const MAX_TRACKED = 5000;
const recentPhones = new Map<string, number>();
const recentByIp = new Map<string, number[]>();

function prune(now: number) {
  // forEach rather than for..of: these sites compile to ES5, where Maps cannot be iterated.
  recentPhones.forEach((t, k) => {
    if (now - t > WINDOW_MS) recentPhones.delete(k);
  });
  recentByIp.forEach((ts, k) => {
    const keep = ts.filter((t) => now - t <= WINDOW_MS);
    if (keep.length) recentByIp.set(k, keep);
    else recentByIp.delete(k);
  });
  // Memory cap: drop the oldest entries if a flood fills the tables.
  while (recentPhones.size > MAX_TRACKED) recentPhones.delete(recentPhones.keys().next().value as string);
  while (recentByIp.size > MAX_TRACKED) recentByIp.delete(recentByIp.keys().next().value as string);
}

const json = (body: unknown, status = 200) => Response.json(body, { status });
const ok = () => json({ Status: true, success: true });
const refuse = (message: string) => json({ Status: false, success: false, message }, 400);
const mask = (phone: string) => phone.replace(/\d(?=\d{3})/g, "•");

function dropped(reason: string, phone: string) {
  console.warn(`[lead] dropped (${reason}) ${mask(phone)}`);
  return ok();
}

async function turnstilePasses(token: string | undefined, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  // Only enforced when both keys are set, so a half-done setup never blocks every lead.
  if (!secret || !process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY) return true;
  if (!token) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
      signal: AbortSignal.timeout(5000),
    });
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch (e) {
    // Cloudflare unreachable: let the lead through rather than lose it.
    console.error("[lead] turnstile check failed", e);
    return true;
  }
}

interface LeadRequest {
  target?: string;
  payload?: Record<string, unknown>;
  check?: { name?: string; email?: string; countryCode?: string; phone?: string; message?: string };
  hp?: string;
  elapsedMs?: number;
  turnstileToken?: string;
}

export async function POST(request: Request) {
  let body: LeadRequest;
  try {
    body = (await request.json()) as LeadRequest;
  } catch {
    return refuse("Invalid request");
  }

  const target = body.target as Target;
  if (!(target in TARGETS)) return refuse("Invalid request");

  const check = body.check ?? {};
  const name = String(check.name ?? "").trim();
  const email = String(check.email ?? "").trim();
  const countryCode = String(check.countryCode ?? "+91").trim();
  const phone = String(check.phone ?? "").replace(/\D/g, "");
  const message = String(check.message ?? "");
  const fullPhone = `${countryCode}${phone}`;
  const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  const now = Date.now();
  prune(now);

  if (body.hp) return dropped("honeypot", fullPhone);
  if (typeof body.elapsedMs !== "number" || body.elapsedMs < MIN_FILL_MS) return dropped("too fast", fullPhone);
  if (looksRandomMessage(message)) return dropped("random message", fullPhone);

  const problem = nameError(name) || phoneError(countryCode, phone) || (email ? emailError(email) : null);
  if (problem) {
    console.warn(`[lead] refused (${problem}) ${mask(fullPhone)}`);
    return refuse(problem);
  }

  if (recentPhones.has(fullPhone)) return dropped("duplicate", fullPhone);
  const ipTimes = recentByIp.get(ip) ?? [];
  if (ipTimes.length >= MAX_PER_IP) return dropped("too many from one IP", fullPhone);

  if (!(await turnstilePasses(body.turnstileToken, ip))) {
    console.warn(`[lead] refused (turnstile) ${mask(fullPhone)}`);
    return refuse("Please complete the security check and try again.");
  }

  recentPhones.set(fullPhone, now);
  recentByIp.set(ip, [...ipTimes, now]);

  // Forward only the fields this destination accepts, as short strings.
  const out: Record<string, string> = {};
  for (const key of ALLOWED[target]) {
    const v = body.payload?.[key];
    if (v !== undefined && v !== null) out[key] = String(v).slice(0, 2000);
  }
  if (target === "crm") {
    out.Domain = "fielmente";
    out.created_from = out.created_from || "webform";
  }

  try {
    const res = await fetch(TARGETS[target], {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(out),
      signal: AbortSignal.timeout(10_000),
    });
    const data = (await res.json().catch(() => ({}))) as { Status?: unknown; success?: unknown; message?: unknown };
    const saved = res.ok && (target === "crm" ? Boolean(data?.Status) : data?.success !== false);
    if (!saved) {
      recentPhones.delete(fullPhone);
      console.error("[lead] destination did not save lead", target, res.status);
      return json({ Status: false, success: false, message: "Something went wrong. Please try again." }, 502);
    }
    return ok();
  } catch (e) {
    recentPhones.delete(fullPhone);
    console.error("[lead] destination request failed", target, e);
    return json({ Status: false, success: false, message: "Something went wrong. Please try again." }, 502);
  }
}
