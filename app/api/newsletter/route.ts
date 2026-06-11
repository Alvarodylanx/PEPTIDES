import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json()

    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 })
    }

    // When DATABASE_URL is configured, uncomment and use Prisma:
    // const { prisma } = await import('@/lib/db')
    // await prisma.newsletterSubscriber.upsert({
    //   where: { email },
    //   create: { email },
    //   update: {},
    // })

    return NextResponse.json({
      message: `You're subscribed! Your 15% discount code is: WELCOME15`,
    })
  } catch {
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
}
