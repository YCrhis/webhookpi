import connectDB from "@/lib/mongodb";
import Project from "@/models/Project";
import { NextRequest, NextResponse } from "next/server";
import { CallsEndpoint } from "@/models/CallsEndpoint";
import ProjectEndpoint from "@/models/Project";
import { verifyToken } from "@/lib/auth";
import { cookies } from "next/headers";
import { CustomProvider, GithubProvider } from "@/helpers/webhookProviders";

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
    // 2. Read the raw body
    const rawBody = await req.text();
    // 3. Validate and process with GitHub

    let result: any;

    switch (endpoint.provider) {
      case "custom":
        result = CustomProvider(req, endpoint, rawBody);
        break;
      case "github":
        result = GithubProvider(req, endpoint, rawBody);
        break;
      default:
        console.log("Not allowed");
    }

     console.log(result, " result");
    if (!result.success) {
      return result.response;
    }

   

    const { headers, query, body, contentType, event, deliveryId } =
      result.data;

    // 4. Save the request
    const newCall = await CallsEndpoint.create({
      idUser: endpoint.idUser,
      idProjectEndpoint: endpoint._id,
      method: req.method,
      path: req.nextUrl.pathname,
      headers,
      query,
      contentType,
      body,
      event,
      deliveryId,
      responseStatus: 200,
      responseTime: Date.now() - startTime,
    });

    // 5. Return success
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
    })
      .sort({ createdAt: -1 })
      .select("path createdAt method idProjectEndpoint");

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
