import { NextResponse } from "next/server";
import Stripe from "stripe";

export async function GET(request) {
  const sessionId = new URL(request.url).searchParams.get("session_id");
  if (!sessionId || !process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json({ paid: false }, { status: 400 });
  }
  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    return NextResponse.json({ paid: session.payment_status === "paid" });
  } catch {
    return NextResponse.json({ paid: false }, { status: 404 });
  }
}
