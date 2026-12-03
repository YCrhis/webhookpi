
import connectDB from "@/lib/mongodb";
import Project from "@/models/Project";
import { NextRequest, NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "crypto";
import { CallsEndpoint } from "@/models/CallsEndpoint";

type RouteContext = {
  params: Promise<{ endpointId: string }>;
};

export async function POST(
  req: NextRequest,
  { params }: RouteContext
) {
  const startTime = Date.now();

  try {
    await connectDB();

    const { endpointId } = await params;

    // 1. Find the endpoint
    const endpoint = await Project.findOne({
      endpointId,
      isActive: true,
    });

    if (!endpoint) {
      return NextResponse.json(
        { message: "Endpoint not found or inactive" },
        { status: 404 }
      );
    }

    // 2. Read the original request body
    const rawBody = await req.text();

    // 3. Validate GitHub signature
    const signature = req.headers.get("x-hub-signature-256");

    if (!endpoint.endpointId || !signature) {
      return NextResponse.json(
        { message: "Missing webhook secret or signature" },
        { status: 401 }
      );
    }

    const expectedSignature =
      "sha256=" +
      createHmac("sha256", endpoint.endpointId)
        .update(rawBody)
        .digest("hex");

    const received = Buffer.from(signature);
    const expected = Buffer.from(expectedSignature);

    if (
      received.length !== expected.length ||
      !timingSafeEqual(received, expected)
    ) {
      return NextResponse.json(
        { message: "Invalid signature" },
        { status: 401 }
      );
    }

    // 4. Parse the body
    let body: unknown = rawBody;

    try {
      body = JSON.parse(rawBody);
    } catch {
      // Keep the original body if it isn't JSON
    }

    // 5. Extract headers and query parameters
    const headers = Object.fromEntries(req.headers.entries());

    // Avoid storing the signature itself
    delete headers["x-hub-signature-256"];

    const query = Object.fromEntries(
      req.nextUrl.searchParams.entries()
    );

    // 6. Save the request
    const newCall = await CallsEndpoint.create({
      idUser: endpoint.idUser,
      idProjectEndpoint: endpoint._id,
      method: req.method,
      path: req.nextUrl.pathname,
      headers,
      query,
      contentType: req.headers.get("content-type") || "",
      body,
      responseStatus: 200,
      responseTime: Date.now() - startTime,
    });

    // 7. Return success to GitHub
    return NextResponse.json({
      message: "Webhook received successfully",
      id: newCall._id,
    });
  } catch (error) {
    console.error("Webhook receiver error:", error);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
