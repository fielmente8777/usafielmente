import { auditDescription, type AuditSubmission } from "./auditOffer";
import { postLead } from "./postLead";

// Goes through /api/lead, which drops bot submissions before they reach the destination.
export async function submitAudit(data: AuditSubmission): Promise<{ ok: boolean; message?: string }> {
  const { data: answer } = await postLead(
    "crm",
    { Name: data.name, email: data.email, Contact: data.countryCode + data.phone, Description: auditDescription(data), source_url: window.location.href },
    data.form,
    { name: data.name, email: data.email, countryCode: data.countryCode, phone: data.phone },
  );
  return { ok: answer.Status, message: answer.Status ? undefined : answer.message };
}
