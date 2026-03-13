import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe/client";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { storyId } = body;

  if (!storyId) {
    return NextResponse.json({ error: "Missing storyId" }, { status: 400 });
  }

  // In production: fetch story from Supabase to get actual price/title
  // For now using placeholder values
  const story = {
    id: storyId,
    title: "Story",
    price: 499, // cents
  };

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: story.title,
            description: "Unlock full story + immersive reading mode",
            metadata: { story_id: storyId },
          },
          unit_amount: story.price,
        },
        quantity: 1,
      },
    ],
    mode: "payment",
    success_url: `${appUrl}/reader/${storyId}?purchase=success`,
    cancel_url: `${appUrl}/marketplace`,
    metadata: {
      story_id: storyId,
    },
  });

  return NextResponse.json({ url: session.url });
}
