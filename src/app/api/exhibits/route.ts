import { NextResponse, NextRequest } from "next/server";
import { db } from "../../../../prisma/db";
import { Prisma } from "@prisma/client";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");

    if (id) {
      // Get specific exhibit by ID
      const exhibit = await db.aCEExhibit.findUnique({
        where: {
          ID: parseInt(id),
        },
        include: {
          Rubrics: true,
          Evidence: {
            include: {
              CompetencyType: true,
            },
          },
          CPLDocuments: true,
          CreditRecommendations: {
            include: {
              Course: true,
            },
          },
        },
      });

      if (!exhibit) {
        return NextResponse.json(
          { error: "Exhibit not found" },
          { status: 404 }
        );
      }

      return NextResponse.json(exhibit);
    }

    // Build the where clause for filtering
    const where: Prisma.ACEExhibitWhereInput = {};



    // Get total count and paginated results
    const [totalCount, exhibits] = await Promise.all([
      db.aCEExhibit.count({ where }),
      db.aCEExhibit.findMany({
        where,
        include: {
          Rubrics: true,
          Evidence: {
            include: {
              CompetencyType: true,
            },
          },
          CPLDocuments: true,
          CreditRecommendations: {
            include: {
              Course: true,
            },
          },
        },
        orderBy: {
          Title: "asc",
        },
        skip: (page - 1) * limit,
        take: limit,
      }),
    ]);

    if (exhibits.length === 0) {
      return NextResponse.json(
        { error: "No exhibits found" },
        { status: 404 }
      );
    }

    // Return paginated results with metadata
    return NextResponse.json({
      data: exhibits,
      metadata: {
        totalCount,
        currentPage: page,
        pageSize: limit,
        totalPages: Math.ceil(totalCount / limit),
        hasMore: page * limit < totalCount,
      },
    });
  } catch (error) {
    console.error("Error fetching exhibits:", error);
    return NextResponse.json(
      { error: "Failed to fetch exhibits" },
      { status: 500 }
    );
  }
} 