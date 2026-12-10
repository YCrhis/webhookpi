import { generateRandomText } from "@/helpers/random";
import { verifyToken } from "@/lib/auth";
import connectDB from "@/lib/mongodb";
import ProjectEndpoint from "@/models/Project";
import { ProjectRegister } from "@/types/Project";
import { randomBytes } from "crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    let body: ProjectRegister;

    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid JSON body",
        },
        { status: 400 },
      );
    }

    const { idUser, isActive, name, provider } = body;

    if (!name || typeof name !== "string" || !name.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "Project name is required",
        },
        { status: 400 },
      );
    }

    if (!idUser || typeof idUser !== "string") {
      return NextResponse.json(
        {
          success: false,
          message: "A valid user ID is required",
        },
        { status: 400 },
      );
    }

    await connectDB();

    const randomID = generateRandomText();

    const webhookSecret = randomBytes(32).toString("hex");

    const project = await ProjectEndpoint.create({
      name: name.trim(),
      idUser,
      isActive,
      endpointId: randomID,
      webhookSecret,
      provider
    });

    return NextResponse.json(
      {
        success: true,
        message: "Project created successfully",
        data: { ...project, endpointId: project.endpointId },
      },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "An unexpected error occurred while creating the project",
      },
      { status: 500 },
    );
  }
}

export async function GET() {
    const cookieStore = await cookies();

    const token = cookieStore.get("auth_token")?.value;
    const payload = await verifyToken(token!);
    
    const existProjects = await  ProjectEndpoint.find({idUser: payload?.userId}).select("+webhookSecret")

    if (!token) {
        return NextResponse.json(
            { message: "Unauthorized" },
            { status: 401 }
        );
    }

    return NextResponse.json({
      sucess: true,
      data: existProjects,
      message: "List of projects"
    });
}
