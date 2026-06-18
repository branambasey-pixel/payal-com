import { NextRequest, NextResponse } from "next/server";

/**
 * Health check endpoint for monitoring
 * GET /api/health
 */
export async function GET(request: NextRequest) {
  try {
    // Check Strapi connection
    const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL;
    const strapiResponse = await fetch(`${strapiUrl}/api/health`, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    const strapiHealthy = strapiResponse.ok;

    return NextResponse.json(
      {
        status: strapiHealthy ? "healthy" : "degraded",
        timestamp: new Date().toISOString(),
        services: {
          api: "ok",
          strapi: strapiHealthy ? "ok" : "error",
        },
        version: "1.0.0",
      },
      {
        status: strapiHealthy ? 200 : 503,
      }
    );
  } catch (error) {
    console.error("Health check error:", error);

    return NextResponse.json(
      {
        status: "unhealthy",
        timestamp: new Date().toISOString(),
        services: {
          api: "ok",
          strapi: "error",
        },
        error:
          error instanceof Error ? error.message : "Unknown error occurred",
      },
      { status: 503 }
    );
  }
}
