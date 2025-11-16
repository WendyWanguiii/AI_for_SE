import { NextResponse } from 'next/server'

// POST /api/match
export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { soil_test, crop, budget, soil_photo } = body

    if (!soil_test && !soil_photo) {
      return NextResponse.json({ error: 'Provide soil_test or soil_photo' }, { status: 400 })
    }

    // Optional: Call your vision route if a photo was uploaded
    let soil_features = null
    if (soil_photo) {
      const visionRes = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/vision`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: soil_photo }),
      })
      soil_features = await visionRes.json()
    }

    // Mock product data
    const mockProducts = [
      {
        id: 1,
        name: 'High OM Compost',
        category: 'compost',
        price_per_unit: 25,
        rating: 4.7,
        soil_targets: { ph: [5.5, 7.0], om: 'low' },
      },
      {
        id: 2,
        name: 'Biofertilizer N+',
        category: 'biofertilizer',
        price_per_unit: 18,
        rating: 4.5,
        soil_targets: { ph: [5.0, 6.5], om: 'medium' },
      },
    ]

    const ph = soil_test?.ph || 6.0
    const om = soil_test?.organic_matter || 'medium'

    const results = mockProducts.map((p) => {
      const phMatch = ph >= p.soil_targets.ph[0] && ph <= p.soil_targets.ph[1] ? 1 : 0.5
      const costScore = budget && p.price_per_unit <= budget ? 1 : 0.6
      const ratingScore = p.rating / 5
      const totalScore = phMatch * 0.5 + costScore * 0.3 + ratingScore * 0.2

      return {
        product_id: p.id,
        name: p.name,
        score: Number(totalScore.toFixed(2)),
        rationale: `Matches pH range (${p.soil_targets.ph[0]}–${p.soil_targets.ph[1]}) and fits budget.`,
        expected_impact: `Improves soil OM by +0.8% in 3 months.`,
      }
    })

    const sorted = results.sort((a, b) => b.score - a.score)
    return NextResponse.json({ recommendations: sorted })
  } catch (error) {
    console.error('Match Engine Error:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
