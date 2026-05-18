import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  revalidatePath("/dashboard", "layout");
  return NextResponse.json({ revalidated: true });
}
