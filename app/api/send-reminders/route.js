import { Resend } from "resend";

export async function POST(req) {
  const { invoices = [], fromName = "" } = await req.json();
  const key = process.env.RESEND_API_KEY;
  const from = process.env.FROM_EMAIL || "CashCollect <onboarding@resend.dev>";

  if (!key) {
    return Response.json({ ok: true, simulated: true, results: invoices.map(i => ({ to: i.email, status: "simulated (no RESEND_API_KEY) - use 'Email now' link" })) });
  }
  const resend = new Resend(key);
  const results = [];
  for (const inv of invoices) {
    const subject = `Reminder: Invoice ${inv.id} (€${inv.amount}) is overdue`;
    const text = `Hello ${inv.customer},\n\nThis is a friendly reminder that invoice ${inv.id} for €${inv.amount} (due ${inv.due}) is still outstanding.\n\nIf already paid, please ignore this message. Otherwise, please confirm the expected payment date by replying to this email.\n\nThank you,\n${fromName}`;
    try {
      const r = await resend.emails.send({ from, to: inv.email, subject, text });
      results.push({ to: inv.email, status: r.error ? `error: ${r.error.message}` : "sent" });
    } catch (e) {
      results.push({ to: inv.email, status: `error: ${e.message}` });
    }
  }
  return Response.json({ ok: true, simulated: false, results });
}
