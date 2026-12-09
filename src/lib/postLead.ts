// Sends a website form to /api/lead, which filters bots and forwards real leads to the
// destination named here ("crm" = Eazotel CRM, "privyr" = Privyr). Returns { data } so it can
// replace `axios.post(...)` without changing the code that reads the answer.
import { HONEYPOT_FIELD, STARTED_FIELD } from "./leadGuard";

export type LeadTarget = "crm" | "privyr";

export interface LeadCheck {
  name: string;
  email: string;
  countryCode: string;
  phone: string;
  message?: string;
}

export interface LeadAnswer {
  Status: boolean;
  success: boolean;
  message?: string;
}

export async function postLead(
  target: LeadTarget,
  payload: Record<string, unknown>,
  form: HTMLFormElement | null,
  check: LeadCheck,
): Promise<{ data: LeadAnswer }> {
  const field = (name: string) =>
    (form?.querySelector(`[name="${name}"]`) as HTMLInputElement | null)?.value ?? "";
  const startedAt = Number(field(STARTED_FIELD)) || 0;

  try {
    // Trailing slash: these sites use trailingSlash, so /api/lead would redirect first.
    const res = await fetch("/api/lead/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        target,
        payload,
        check,
        hp: field(HONEYPOT_FIELD),
        elapsedMs: startedAt ? Date.now() - startedAt : -1,
        turnstileToken: field("cf-turnstile-response") || undefined,
      }),
    });
    const data = (await res.json().catch(() => ({}))) as Partial<LeadAnswer>;
    window.turnstile?.reset();
    return {
      data: {
        Status: Boolean(data.Status),
        success: Boolean(data.Status),
        message: data.message || (data.Status ? undefined : "Something went wrong. Please try again."),
      },
    };
  } catch {
    return { data: { Status: false, success: false, message: "Something went wrong. Please try again." } };
  }
}
