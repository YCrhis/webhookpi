import { WebhookEndpoint, WebhookProviderResult } from "@/types/Weebhook";
import { createHmac, timingSafeEqual } from "crypto";
import { NextRequest, NextResponse } from "next/server";

export function GithubProvider(
  req: NextRequest,
  endpoint: WebhookEndpoint,
  rawBody: string,
): WebhookProviderResult {
  const signature = req.headers.get("x-hub-signature-256");

  if (!signature || !endpoint.webhookSecret) {
    return {
      success: false,
      response: NextResponse.json(
        { message: "GitHub signature or secret is missing" },
        { status: 401 },
      ),
    };
  }

  // 1. Generate the expected signature
  const expectedSignature =
    "sha256=" +
    createHmac("sha256", endpoint.webhookSecret).update(rawBody).digest("hex");

  // 2. Compare signatures safely
  const received = Buffer.from(signature, "utf8");
  const expected = Buffer.from(expectedSignature, "utf8");

  const isValid =
    received.length === expected.length && timingSafeEqual(received, expected);

  if (!isValid) {
    return {
      success: false,
      response: NextResponse.json(
        { message: "Invalid GitHub signature" },
        { status: 401 },
      ),
    };
  }

  // 3. Parse body
  let body: unknown = rawBody;

  try {
    body = JSON.parse(rawBody);
  } catch {
    // Keep the original body if it isn't JSON
  }

  // 4. Extract headers and query parameters
  const headers: Record<string, string> = Object.fromEntries(
    req.headers.entries(),
  );

  // Don't store the signature
  delete headers["x-hub-signature-256"];

  const query: Record<string, string> = Object.fromEntries(
    req.nextUrl.searchParams.entries(),
  );

  // 5. Return standardized data
  return {
    success: true,
    data: {
      headers,
      query,
      body,
      contentType: req.headers.get("content-type") || "",
      event: req.headers.get("x-github-event") || undefined,
      deliveryId: req.headers.get("x-github-delivery") || undefined,
    },
  };
}
export function CustomProvider(
  req: NextRequest,
  endpoint: WebhookEndpoint,
  rawBody: string,
): WebhookProviderResult {
  // 1. Optional custom secret validation
  if (endpoint.webhookSecret) {
    const receivedSecret = req.headers.get("x-webhook-secret");

    if (!receivedSecret) {
      return {
        success: false,
        response: NextResponse.json(
          { message: "Webhook secret is missing" },
          { status: 401 },
        ),
      };
    }

    const received = Buffer.from(receivedSecret, "utf8");
    const expected = Buffer.from(endpoint.webhookSecret, "utf8");

    const isValid =
      received.length === expected.length &&
      require("crypto").timingSafeEqual(received, expected);

    if (!isValid) {
      return {
        success: false,
        response: NextResponse.json(
          { message: "Invalid webhook secret" },
          { status: 401 },
        ),
      };
    }
  }

  // 2. Parse body
  let body: unknown = rawBody;

  try {
    body = JSON.parse(rawBody);
  } catch {
    // Keep original body when it isn't JSON
  }

  // 3. Extract headers
  const headers: Record<string, string> = Object.fromEntries(
    req.headers.entries(),
  );

  // Remove sensitive headers
  delete headers["x-webhook-secret"];
  delete headers["authorization"];
  delete headers["cookie"];
  delete headers["x-api-key"];

  // 4. Extract query parameters
  const query: Record<string, string> = Object.fromEntries(
    req.nextUrl.searchParams.entries(),
  );

  // 5. Return standardized data
  return {
    success: true,
    data: {
      headers,
      query,
      body,
      contentType: req.headers.get("content-type") || "",
    },
  };
}
