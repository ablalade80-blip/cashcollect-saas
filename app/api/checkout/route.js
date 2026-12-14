import Stripe from "stripe";

export async function GET(req) {
  const plan = new URL(req.url).searchParams.get("plan") || "starter";
  const key = process.env.STRIPE_SECRET_KEY;
  const priceAmount = plan === "pro" ? "299" : "99";
  if (!key) {
    const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>Checkout setup</title><style>body{font-family:system-ui;background:#0b0f14;color:#e8edf2;display:grid;place-items:center;min-height:100vh;margin:0}
    .card{max-width:560px;background:#151b23;padding:28px;border-radius:14px;border:1px solid #1f2935;margin:16px}
    a{color:#6ee7a8}code{background:#0f141b;padding:2px 6px;border-radius:6px}li{margin:6px 0}</style></head>
    <body><div class="card"><h2>Pago manual (modo 0€)</h2>
    <p>Plan: <b>${plan}</b> — €${priceAmount}/mes. Stripe no está configurado aún.</p>
    <p><b>Para cobrar ahora mismo:</b> envía al cliente tu enlace de pago (Stripe Payment Link / PayPal / transferencia) por email.</p>
    <p><b>Para activar checkout automático:</b> en Vercel añade variables de entorno y redeploy:</p>
    <ul><li><code>STRIPE_SECRET_KEY</code></li><li><code>STRIPE_PRICE_STARTER</code></li><li><code>STRIPE_PRICE_PRO</code></li></ul>
    <p><a href="/#pricing">← Volver</a></p></div></body></html>`;
    return new Response(html, { status: 200, headers: { "Content-Type": "text/html; charset=utf-8" } });
  }
  const stripe = new Stripe(key);
  const price = plan === "pro" ? process.env.STRIPE_PRICE_PRO : process.env.STRIPE_PRICE_STARTER;
  if (!price) return new Response("Missing STRIPE_PRICE_STARTER/STRIPE_PRICE_PRO.", { status: 500 });
  const origin = new URL(req.url).origin;
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    line_items: [{ price, quantity: 1 }],
    success_url: origin + "/?success=1",
    cancel_url: origin + "/#pricing",
  });
  return Response.redirect(session.url, 303);
}
