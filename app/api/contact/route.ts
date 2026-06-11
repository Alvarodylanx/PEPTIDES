import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { name, email, subject, message } = await req.json()

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Name, email, and message are required.' }, { status: 400 })
    }

    if (!email.includes('@')) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 })
    }

    // When DATABASE_URL is configured and an email service is set up,
    // save to DB and trigger a notification email here.
    // const { prisma } = await import('@/lib/db')
    // await prisma.contactSubmission.create({ data: { name, email, subject, message } })

    console.log('[CONTACT]', { name, email, subject, message: message.slice(0, 80) })

    return NextResponse.json({
      message: `Thanks, ${name}! We've received your message and will respond within 24 hours.`,
    })
  } catch {
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
}
