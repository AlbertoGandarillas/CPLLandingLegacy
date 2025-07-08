import { NextResponse } from "next/server";
import { db } from "../../../../prisma/db";


export async function POST(request: Request) {
    try {
      const body = await request.json();

      // Create log record
      const appliationLog = await db.mAPApplicationLog.create({
        data: {
          ...body,
          Date: new Date(),
        }
      });


      return NextResponse.json(appliationLog);
    } catch (error) {
      console.error("Failed to create log:", error);
      return NextResponse.json(
        {
          error: "Failed to create log",
          details: error instanceof Error ? error.message : String(error),
        },
        { status: 500 }
      );
    }
  }