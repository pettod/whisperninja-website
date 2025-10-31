import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function POST(request: NextRequest) {
  try {
    const { license_key } = await request.json()

    if (!license_key) {
      return NextResponse.json(
        { valid: false, error: 'License key is required' },
        { status: 400 }
      )
    }

    // Option 1: Verify via Supabase (if storing locally)
    const { data, error } = await supabase
      .from('licenses')
      .select('*')
      .eq('license_key', license_key)
      .single()

    if (error || !data) {
      // Option 2: Verify via Superwhisper API
      try {
        const response = await fetch(
          `https://api.superwhisper.com/v1/licenses/verify`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${process.env.SUPERWHISPER_API_KEY}`,
            },
            body: JSON.stringify({ license_key }),
          }
        )

        if (response.ok) {
          const verificationData = await response.json()
          return NextResponse.json({
            valid: true,
            data: verificationData,
          })
        }
      } catch (apiError) {
        console.error('Superwhisper verification error:', apiError)
      }

      return NextResponse.json(
        { valid: false, error: 'Invalid license key' },
        { status: 200 }
      )
    }

    // License found in database
    return NextResponse.json({
      valid: true,
      data: {
        email: data.customer_email,
        product_id: data.product_id,
        created_at: data.created_at,
      },
    })
  } catch (error) {
    console.error('Verification error:', error)
    return NextResponse.json(
      { valid: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}

