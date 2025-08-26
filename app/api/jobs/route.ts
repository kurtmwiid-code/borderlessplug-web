import { NextResponse } from "next/server";

export async function GET() {
  try {
    const response = await fetch(
      "https://script.google.com/macros/s/AKfycbzYIJLsmA5rf1Fwdcv71_HTUSB9bjANuqYryXxkY2tEsi8vLcoJHeUSlbl8HeAJH-cLMQ/exec",
      { cache: "no-store" } // prevent caching issues
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: "Failed to fetch from Google Apps Script" },
        { status: 500 }
      );
    }

    const data = await response.json();

    // ✅ Return with CORS headers
    return NextResponse.json(data, {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Proxy error fetching jobs" },
      { status: 500 }
    );
  }
}
