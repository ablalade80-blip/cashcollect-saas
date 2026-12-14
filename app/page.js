import Link from "next/link";

export default function Home() {
  return (
    <main className="wrap">
      <div className="nav">
        <strong>CashCollect</strong>
        <Link href="/dashboard" className="muted">Open demo dashboard →</Link>
      </div>
      <section className="hero">
        <span className="badge">Built for B2B SMEs (DE/EU)</span>
        <h1>Get paid faster. Stop chasing overdue invoices.</h1>
        <p style={{fontSize:20,maxWidth:720}}>CashCollect imports your invoices and sends polite, timed payment reminders automatically—so you recover cash without awkward follow-ups.</p>
        <div style={{marginTop:24}}>
          <a className="btn" href="#pricing">Start for 99 €/month</a>
          <Link className="btn alt" href="/dashboard">See the dashboard</Link>
        </div>
        <p className="muted" style={{marginTop:14,fontSize:13}}>No calls. Set up by email. Cancel anytime.</p>
      </section>

      <section className="grid">
        <div className="card"><h2>1. Import</h2><p>Upload a CSV of invoices (or connect your accounting tool later). See what’s due and overdue instantly.</p></div>
        <div className="card"><h2>2. Remind</h2><p>Automatic, customizable reminder sequences before and after due date. Polite in German/English.</p></div>
        <div className="card"><h2>3. Get paid</h2><p>Track who was reminded, who paid, and how much cash you recovered.</p></div>
      </section>

      <section className="grid">
        <div className="card"><div className="stat">52%</div><p>of EU businesses report problems from late payments (EU Payment Observatory, 2024).</p></div>
        <div className="card"><div className="stat">60–70 days</div><p>average B2B/G2B payment time in the EU.</p></div>
        <div className="card"><div className="stat">~10 h/week</div><p>spent chasing overdue invoices. Automate it.</p></div>
      </section>

      <section id="pricing" className="grid">
        <div className="card">
          <h2>Starter</h2>
          <div className="price">99 €<span className="muted" style={{fontSize:16}}>/mo</span></div>
          <p>Up to 100 overdue reminders/mo, CSV import, 1 user, email support.</p>
          <a className="btn" href="https://buy.stripe.com/test_bJe4gs7aP3Pd3K1cHO9Zm01">Choose Starter</a>
        </div>
        <div className="card" style={{borderColor:'#2f6f5a'}}>
          <h2>Pro</h2>
          <div className="price">299 €<span className="muted" style={{fontSize:16}}>/mo</span></div>
          <p>Unlimited reminders, multi-user, custom templates, priority support.</p>
          <a className="btn" href="https://buy.stripe.com/test_bJe4gs7aP3Pd3K1cHO9Zm01">Choose Pro</a>
        </div>
      </section>

      <section className="card" style={{margin:"24px 0 48px"}}>
        <h2>Zero-capital launch plan (do this yourself)</h2>
        <p>1) Create free accounts: GitHub, Vercel, Stripe, Resend. 2) Put keys in Vercel env vars. 3) Deploy. 4) Send 50 cold emails/day to German B2B SMEs with the email below. 5) Book demos by email and close with the Stripe link.</p>
      </section>
      <footer className="muted" style={{padding:"0 0 40px",fontSize:13}}>© {new Date().getFullYear()} CashCollect. Not legal or tax advice.</footer>
    </main>
  );
}

