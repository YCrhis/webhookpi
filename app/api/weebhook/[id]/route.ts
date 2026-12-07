import connectDB from "@/lib/mongodb";
import Project from "@/models/Project";
import { NextRequest, NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "crypto";
import { CallsEndpoint } from "@/models/CallsEndpoint";
import ProjectEndpoint from "@/models/Project";
import { verifyToken } from "@/lib/auth";
import { cookies } from "next/headers";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function POST(req: NextRequest, { params }: RouteContext) {
  const startTime = Date.now();

  try {
    await connectDB();

    const { id } = await params;

    // 1. Find the endpoint
    const endpoint = await Project.findOne({
      endpointId: id,
      isActive: true,
    }).select("+webhookSecret");

    if (!endpoint) {
      return NextResponse.json(
        { message: "Endpoint not found or inactive" },
        { status: 404 },
      );
    }

    const rawBody = await req.text();

    const signature = req.headers.get("x-hub-signature-256");

    if (!signature) {
      return NextResponse.json(
        { message: "GitHub signature header is missing" },
        { status: 401 },
      );
    }

    const expectedSignature =
      "sha256=" +
      createHmac("sha256", endpoint.webhookSecret)
        .update(rawBody)
        .digest("hex");

    const received = Buffer.from(signature, "utf8");
    const expected = Buffer.from(expectedSignature, "utf8");

    const isValid =
      received.length === expected.length &&
      timingSafeEqual(received, expected);

    if (!isValid) {
      return NextResponse.json(
        { message: "Invalid signature" },
        { status: 401 },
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

    const query = Object.fromEntries(req.nextUrl.searchParams.entries());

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
      { status: 500 },
    );
  }
}

export async function GET(req: Request, { params }: RouteContext) {
  try {
    const { id } = await params;

    await connectDB();

    const cookieStore = await cookies();

    const token = cookieStore.get("auth_token")?.value;
    const payload = await verifyToken(token!);

    // 3. Find endpoint belonging to authenticated user
    const endpoint = await ProjectEndpoint.findOne({
      _id: id,
      idUser: payload?.userId,
    });

    if (!endpoint) {
      return NextResponse.json(
        { message: "Endpoint not found" },
        { status: 404 },
      );
    }
    
    const listR = await CallsEndpoint.find({
      idProjectEndpoint: endpoint._id,
    }).sort({ createdAt: -1 }).select("path createdAt method idProjectEndpoint");

    return NextResponse.json({
      message: "Calls retrieved successfully",
      data: listR,
    });
  } catch (error) {
    console.error("Get endpoint calls error:", error);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
}
