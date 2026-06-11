import { NextRequest, NextResponse } from 'next/server'

const RECOMMENDATION_MAP: Record<string, string> = {
  'fat-loss':   'energy-plus',
  'muscle':     'recover',
  'energy':     'energy-plus',
  'anti-aging': 'longevity',
}

export async function POST(req: NextRequest) {
  try {
    const { goals, email } = await req.json()

    if (!goals || !Array.isArray(goals) || goals.length === 0) {
      return NextResponse.json({ error: 'Please select at least one goal.' }, { status: 400 })
    }

    // Score each slug
    const scores: Record<string, number> = {}
    goals.forEach((goal: string) => {
      const slug = RECOMMENDATION_MAP[goal]
      if (slug) scores[slug] = (scores[slug] || 0) + 1
    })

    const recommendedSlug = Object.entries(scores).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'recover'

    // When DATABASE_URL is configured, uncomment:
    // const { prisma } = await import('@/lib/db')
    // await prisma.quizSubmission.create({
    //   data: { goals, recommendedSlug, email: email || null },
    // })

    return NextResponse.json({ recommendedSlug })
  } catch {
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
}
