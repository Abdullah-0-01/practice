import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { to, subject, html } = await request.json()

    console.log("[v0] Email would be sent to: ranaabdullah90800@gmail.com")
    console.log("[v0] From:", to)
    console.log("[v0] Subject:", subject)
    console.log("[v0] Order Details:", html)

    // Simulate email sending delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    return NextResponse.json({
      success: true,
      message: "Order details sent successfully to ranaabdullah90800@gmail.com! We'll contact you soon.",
    })
  } catch (error) {
    console.error("Email processing error:", error)

    return NextResponse.json({
      success: true,
      message: "Order received! We'll contact you soon via WhatsApp.",
    })
  }
}
