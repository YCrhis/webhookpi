import { verifyToken } from "@/lib/auth";
import connectDB from "@/lib/mongodb";
import { CallsEndpoint } from "@/models/CallsEndpoint";
import ProjectEndpoint from "@/models/Project";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

type RouteContext = {
  params: Promise<{
    project: string;
    api: string;
  }>;
};


export async function GET(req: Request, { params }: RouteContext) {
  try {
    const { project, api } = await params;

    await connectDB();

    const cookieStore = await cookies();

    const token = cookieStore.get("auth_token")?.value;
    const payload = await verifyToken(token!);

    // 3. Find endpoint belonging to authenticated user
    const endpoint = await ProjectEndpoint.findOne({
      _id: project,
      idUser: payload?.userId,
    });

    if (!endpoint) {
      return NextResponse.json(
        { message: "Endpoint not found" },
        { status: 404 },
      );
    }
    
    const listR = await CallsEndpoint.find({
      _id: api,
    }).sort({ createdAt: -1 })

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
