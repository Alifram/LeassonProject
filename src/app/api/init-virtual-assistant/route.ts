import { ensureVirtualAssistantCategory } from "@/lib/faq-category"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const result = await ensureVirtualAssistantCategory()

    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error initializing virtual assistant:", error)
    return NextResponse.json({ error: "Failed to initialize virtual assistant" }, { status: 500 })
  }
}
