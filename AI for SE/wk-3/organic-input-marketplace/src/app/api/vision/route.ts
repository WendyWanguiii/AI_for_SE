import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: Request) {
  try {
    const { image, userId } = await request.json()

    if (!image) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 })
    }

    // 1️⃣ Send image to Google Vision API
    const visionBody = {
      requests: [
        {
          image: { content: image },
          features: [{ type: 'LABEL_DETECTION', maxResults: 5 }],
        },
      ],
    }

    const response = await fetch(
      `https://vision.googleapis.com/v1/images:annotate?key=${process.env.GOOGLE_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(visionBody),
      }
    )

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json(
        { error: data.error?.message || 'Vision API error' },
        { status: 500 }
      )
    }

    // 2️⃣ Extract useful labels
    const labels = data.responses?.[0]?.labelAnnotations?.map((l: any) => l.description) || []

    // 3️⃣ Save result in Supabase
    const { error } = await supabase.from('soil_tests').insert([
      {
        farmer_id: userId,
        vision_labels: labels,
        test_date: new Date().toISOString(),
        created_at: new Date().toISOString(),
      },
    ])

    if (error) {
      console.error('Supabase insert error:', error)
      return NextResponse.json({ error: 'Failed to save results' }, { status: 500 })
    }

    // 4️⃣ Return the Vision result to frontend
    return NextResponse.json({ success: true, labels, raw: data })
  } catch (error) {
    console.error('Server error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
