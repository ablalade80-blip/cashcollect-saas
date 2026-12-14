"use client";
import { useState, useMemo } from "react";
import Link from "next/link";

const sample = [
  { id: "INV-1001", customer: "Müller GmbH", email: "buchhaltung@mueller.de", amount: 2400, due: "2026-05-20", status: "overdue" },
  { id: "INV-1002", customer: "Nordic Foods ApS", email: "ap@nordicfoods.dk", amount: 890, due: "2026-06-10", status: "due" },
  { id: "INV-1003", customer: "Alpine Bau AG", email: "finance@alpinebau.ch", amount: 5200, due: "2026-05-01", status: "overdue" },
  { id: "INV-1004", customer: "FreshLogistics BV", email: "admin@freshlogistics.nl", amount: 1200, due: "2026-05-28", status: "paid" }
];

function parseCSV(text) {
  const [head, ...rows] = text.trim().split(/\r?\n/);
  const cols = head.split(",").map(s => s.trim().toLowerCase());
  return rows.filter(Boolean).map((r, i) => {
    const v = r.split(","); const o = {}; cols.forEach((c, idx) => o[c] = (v[idx] || "").trim());
    return { id: o.id || o.invoice || `INV-${i + 1}`, customer: o.customer || o.name || "Customer", email: o.email || "", amount: Number(o.amount || 0), due: o.due || o.due_date || "", status: (o.status || "due").toLowerCase() };
  });
}
function mailto(inv) {
  const subject = `Reminder: Invoice ${inv.id} (€${inv.amount}) overdue`;
  const body = `Hello ${inv.customer},\n\nThis is a friendly reminder that invoice ${inv.id} for €${inv.amount} (due ${inv.due}) is still outstanding.\n\nIf already paid, please ignore this message. Otherwise, please confirm the expected payment date by replying to this email.\n\nThank you,`;
  return `mailto:${inv.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function Dashboard() {
  const [rows, setRows] = useState(sample);
  const [log, setLog] = useState([]);
  const [from, setFrom] = useState("");
  const stats = useMemo(() => ({
    overdue: rows.filter(r => r.status === "overdue").reduce((s, r) => s + r.amount, 0),
    due: rows.filter(r => r.status === "due").reduce((s, r) => s + r.amount, 0),
    count: rows.filter(r => r.status !== "paid").length
  }), [rows]);

  async function onUpload(e) {
    const f = e.target.files?.[0]; if (!f) return;
    const text = await f.text(); setRows(parseCSV(text));
  }
  async function sendReminders() {
    const targets = rows.filter(r => r.status === "overdue" && r.email);
    const res = await fetch("/api/send-reminders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ invoices: targets, from }) });
    const data = await res.json();
    setLog(data.results || [{ to: "(none)", status: data.error || "no overdue invoices" }]);
  }
  function markPaid(id) { setRows(rows.map(r => r.id === id ? { ...r, status: "paid" } : r)); }
  return (
    <main className="wrap">
      <div className="nav"><Link href="/"><strong>CashCollect</strong></Link><span className="muted">Demo dashboard</span></div>
      <h1 style={{ fontSize: 34, margin: "16px 0" }}>Overdue invoices</h1>
      <div className="grid">
        <div className="card"><div className="muted">Overdue amount</div><div className="stat">€ {stats.overdue.toLocaleString()}</div></div>
        <div className="card"><div className="muted">Due soon</div><div className="stat">€ {stats.due.toLocaleString()}</div></div>
        <div className="card"><div className="muted">Open invoices</div><div className="stat">{stats.count}</div></div>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div className="row">
          <div>
            <label>Import invoices CSV (id,customer,email,amount,due,status)</label>
            <input type="file" accept=".csv" onChange={onUpload} />
          </div>
          <div>
            <label>Your name/company (for signature)</label>
            <input value={from} onChange={e => setFrom(e.target.value)} placeholder="Acme GmbH" />
          </div>
        </div>
        <div style={{ marginTop: 12, display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button className="btn" onClick={sendReminders}>Log/send reminders (API)</button>
          <span className="muted" style={{ alignSelf: "center", fontSize: 13 }}>0€ mode: use the per-row “Email now” link to send from your own Gmail/Outlook.</span>
        </div>
      </div>

      <div className="card" style={{ overflowX: "auto" }}>
        <table>
          <thead><tr><th>Invoice</th><th>Customer</th><th>Email</th><th>Amount</th><th>Due</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.id}><td>{r.id}</td><td>{r.customer}</td><td>{r.email}</td><td>€ {r.amount}</td><td>{r.due}</td>
                <td><span className={"pill " + (r.status === "overdue" ? "over" : r.status === "paid" ? "paid" : "due")}>{r.status}</span></td>
                <td style={{ whiteSpace: "nowrap" }}>
                  {r.status !== "paid" && r.email && <a className="muted" style={{ marginRight: 10, textDecoration: "underline" }} href={mailto(r)}>Email now</a>}
                  {r.status !== "paid" && <button onClick={() => markPaid(r.id)} style={{ background: "none", border: 0, color: "#6ee7a8", cursor: "pointer", padding: 0 }}>Mark paid</button>}
                </td></tr>
            ))}
          </tbody>
        </table>
      </div>

      {log.length > 0 && <div className="card" style={{ marginTop: 16 }}>
        <h2>Reminder log</h2>
        <ul>{log.map((l, i) => <li key={i} className="muted">{l.to} — {l.status}</li>)}</ul>
      </div>}
    </main>
  );
}
