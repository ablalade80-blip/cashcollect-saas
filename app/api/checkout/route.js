import Stripe from "stripe";

export async function GET(req) {
  const plan = new URL(req.url).searchParams.get("plan") || "starter";
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    return new Response("Set STRIPE_SECRET_KEY and STRIPE_PRICE_STARTER/STRIPE_PRICE_PRO in env to enable checkout.", { status: 501 });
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
