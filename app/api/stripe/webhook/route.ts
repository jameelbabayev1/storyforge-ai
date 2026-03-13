import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe/client";
import Stripe from "stripe";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature");

  if (!sig) {
    return NextResponse.json({ error: "No signature" }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const storyId = session.metadata?.story_id;
    const userId = session.client_reference_id;

    if (storyId) {
      // TODO: Create purchase record in Supabase
      // await supabase.from("purchases").insert({
      //   user_id: userId,
      //   story_id: storyId,
      //   amount: session.amount_total,
      //   currency: session.currency,
      //   stripe_payment_intent_id: session.payment_intent,
      //   status: "completed",
      // });
      console.log(`Purchase completed: story ${storyId} by user ${userId}`);
    }
  }

  return NextResponse.json({ received: true });
}
