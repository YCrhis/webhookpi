import { generateRandomText } from "@/helpers/random";
import connectDB from "@/lib/mongodb";
import ProjectEndpoint from "@/models/Project";
import { ProjectRegister } from "@/types/Project";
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

    const { idUser, isActive, name } = body;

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

    const project = await ProjectEndpoint.create({
      name: name.trim(),
      idUser,
      isActive,
      endpointId: randomID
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
    console.log(error, ' rreoroero')
    return NextResponse.json(
      {
        success: false,
        message: "An unexpected error occurred while creating the project",
      },
      { status: 500 },
    );
  }
}
