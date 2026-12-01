
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  console.log("\n====================================");
  console.log("🚀 PAY@ WEBHOOK RECEIVED");
  console.log("====================================");

  try {
    // Request headers
    const headers = Object.fromEntries(
      request.headers.entries()
    );

    console.log("📌 HEADERS:");
    console.log(JSON.stringify(headers, null, 2));

    // Request body
    const rawBody = await request.text();

    console.log("\n📦 RAW BODY:");
    console.log(rawBody);

    // Parse JSON
    let body;

    try {
      body = JSON.parse(rawBody);
    } catch {
      console.log("⚠️ Body is not valid JSON");
    }

    console.log("\n📋 PARSED BODY:");
    console.log(JSON.stringify(body ?? null, null, 2));

    console.log("\n====================================");
    console.log("✅ WEBHOOK PROCESSED");
    console.log("====================================\n");

    return NextResponse.json({
      success: true,
      message: "Webhook received successfully",
    });

  } catch (error) {
    console.error("❌ WEBHOOK ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Webhook processing failed",
      },
      { status: 500 }
    );
  }
}

// Optional GET endpoint for checking whether the route is running
export async function GET() {
  return NextResponse.json({
    success: true,
    message: "Pay@ webhook endpoint is active",
  });
}
