import type { NextResponse } from "next/server";

export type WebhookEndpoint = {
  webhookSecret: string;
};

export type WebhookRequestData = {
  headers: Record<string, string>;
  query: Record<string, string>;
  body: unknown;
  contentType: string;
  event?: string;
  deliveryId?: string;
};

export type WebhookProviderResult =
  | {
      success: true;
      data: WebhookRequestData;
    }
  | {
      success: false;
      response: NextResponse;
    };