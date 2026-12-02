import { connectionDB } from "@/Lib/db";
import { NextRequest, NextResponse } from "next/server";
import Prompt from "@/Models/prompt";

export async function GET(request: NextRequest) {
  try {
    console.log("1");
    
    await connectionDB();
        console.log("2");

    const search = request.nextUrl.searchParams.get("search") || "";
        console.log("3");

    const prompts = await Prompt.find({
        title: { $regex: search, $options: "i" } 
    });
        console.log("4");

    return NextResponse.json(
      { message: "search content success", prompts },
      { status: 200 },
    );
  } catch (err) {
    console.log(err);
    
    return NextResponse.json(
      { message: "failed to fetch prompt",
        error: err instanceof Error?err.message:String(err)
      },
      { status: 500 },
    );
  }
}
