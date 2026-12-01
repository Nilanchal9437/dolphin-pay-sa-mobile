import { NextRequest, NextResponse } from "next/server";
import { createPayAtPaymentLink } from "@/src/libs/payat/client";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { orderId, customerId } = body;

    console.log("Received request body:", body);

    if (!orderId || !customerId) {
      return NextResponse.json(
        { message: "Order ID and customer ID are required" },
        { status: 400 },
      );
    }

    const payment = await createPayAtPaymentLink(
      {
        amount: (body.amount + 5) * 100, // Adding R5.00 to the amount for Pay@ processing fee
        merchantReference: `${body.orderId}`,
        description: `Payment for order ${body.orderId}`,
        customer: {
          customerId,
        },
        failedReturnUrl: body.failedReturnUrl,
        successReturnUrl: body.successReturnUrl,
      },
      body,
    );

    return NextResponse.json({
      success: true,
      paymentUrl: payment.paymentUrl,
      paymentKey: payment.paymentKey,
    });
  } catch (error) {
    console.error("Pay@ create payment error:", error);

    return NextResponse.json(
      { message: "Payment initialization failed" },
      { status: 500 },
    );
  }
}
