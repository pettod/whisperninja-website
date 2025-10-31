import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

interface PolarWebhookPayload {
  type: string
  data: {
    id: string
    customer_email: string
    product_id: string
    amount: number
    currency: string
    status: string
    created_at: string
    // Add other Polar.sh webhook fields as needed
  }
}

async function generateLicenseKey(email: string, productId: string): Promise<string | null> {
  try {
    // Call Superwhisper.com API to generate license key
    const response = await fetch('https://api.superwhisper.com/v1/licenses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.SUPERWHISPER_API_KEY}`,
      },
      body: JSON.stringify({
        email,
        product_id: productId,
        // Add any other required parameters based on Superwhisper API docs
      }),
    })

    if (!response.ok) {
      console.error('Superwhisper API error:', await response.text())
      return null
    }

    const data = await response.json()
    return data.license_key || data.key || null
  } catch (error) {
    console.error('Error generating license key:', error)
    return null
  }
}

async function sendLicenseEmail(email: string, licenseKey: string, productName: string) {
  try {
    // Use your email service (Resend, SendGrid, etc.) or Polar.sh built-in email
    // Example using a generic email API
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM || 'noreply@yourdomain.com',
        to: email,
        subject: `Your ${productName} License Key`,
        html: `
          <h2>Thank you for your purchase!</h2>
          <p>Your license key for ${productName} is:</p>
          <p style="font-size: 24px; font-weight: bold; background: #f0f0f0; padding: 10px; border-radius: 5px; font-family: monospace;">
            ${licenseKey}
          </p>
          <p>Please save this license key in a safe place.</p>
        `,
      }),
    })

    return emailResponse.ok
  } catch (error) {
    console.error('Error sending email:', error)
    return false
  }
}

export async function POST(request: NextRequest) {
  try {
    // Verify webhook signature from Polar.sh (if they provide one)
    const signature = request.headers.get('x-polar-signature')
    // Add signature verification logic here if Polar.sh provides it

    const payload: PolarWebhookPayload = await request.json()

    // Only process successful payment webhooks
    if (payload.type !== 'payment.succeeded' || payload.data.status !== 'succeeded') {
      return NextResponse.json({ received: true }, { status: 200 })
    }

    const { customer_email, product_id, id: transaction_id, amount, currency } = payload.data

    // Generate license key using Superwhisper API
    const licenseKey = await generateLicenseKey(customer_email, product_id)

    if (!licenseKey) {
      console.error('Failed to generate license key for transaction:', transaction_id)
      return NextResponse.json(
        { error: 'Failed to generate license key' },
        { status: 500 }
      )
    }

    // Store transaction and license in Supabase
    const { error: dbError } = await supabase
      .from('licenses')
      .insert({
        transaction_id,
        customer_email,
        product_id,
        license_key: licenseKey,
        amount,
        currency,
        created_at: new Date().toISOString(),
      })

    if (dbError) {
      console.error('Database error:', dbError)
      // Continue even if DB insert fails, license key was generated
    }

    // Send license key via email
    const productName = product_id // You might want to map this to actual product names
    await sendLicenseEmail(customer_email, licenseKey, productName)

    return NextResponse.json({ success: true, license_key: licenseKey }, { status: 200 })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Handle GET requests (for webhook verification if needed)
export async function GET(request: NextRequest) {
  return NextResponse.json({ message: 'Polar.sh webhook endpoint' }, { status: 200 })
}

