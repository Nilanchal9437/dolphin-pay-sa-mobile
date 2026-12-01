const BASE_URL = process.env.PAYAT_BASE_URL!;
const TOKEN_URL = process.env.PAYAT_TOKEN_URL!;
const webhookUrl = new URL(process.env.PAYAT_WEBHOOK_URL!);

export async function getPayAtAccessToken(): Promise<string> {
  const clientId = process.env.PAYAT_CLIENT_ID!;
  const clientSecret = process.env.PAYAT_CLIENT_SECRET!;
  const scope = process.env.PAYAT_SCOPE!;

  const basicAuth = Buffer.from(`${clientId}:${clientSecret}`).toString(
    "base64",
  );

  const params = new URLSearchParams({
    grant_type: "client_credentials",
    scope,
  });

  const response = await fetch(`${TOKEN_URL}?${params.toString()}`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${basicAuth}`,
      Accept: "application/json",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Pay@ authentication failed: ${response.status}`);
  }

  const data = await response.json();

  if (!data.access_token) {
    throw new Error("Pay@ access token missing");
  }

  return data.access_token;
}

export async function createPayAtPaymentLink(
  payload: {
    amount: number;
    merchantReference: string;
    description: string;
    customer?: {
      customerId: string;
    };
    failedReturnUrl: string;
    successReturnUrl: string;
  },
  webhookParams?: Record<string, string>,
) {
  const token = await getPayAtAccessToken();

  const url = new URL(payload.successReturnUrl);
  
  if (webhookParams) {
    Object.entries(webhookParams).forEach(([key, value]) => {
      url.searchParams.set(key, value);
    });
  }

  const response = await fetch(`${BASE_URL}/epay-api/payment-links`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "X-API-Version": process.env.PAYAT_API_VERSION || "1.0.0",
      "Idempotency-Key": crypto.randomUUID(),
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      ...payload,
      successReturnUrl: url.toString(),
    }),
    cache: "no-store",
  });

  const data = await response.json();

  console.log("Pay@ create payment response:", data);

  if (!response.ok) {
    throw new Error(data.message || "Unable to create Pay@ payment link");
  }

  return data;
}
