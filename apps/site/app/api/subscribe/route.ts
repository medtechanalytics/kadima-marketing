import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

interface SubscribeRequest {
  email: string
}

interface MailerConfig {
  host?: string
  port?: number
  secure?: boolean
  auth?: {
    user?: string
    pass?: string
  }
  from?: string
}

export async function POST(request: NextRequest) {
  try {
    const { email } = (await request.json()) as SubscribeRequest

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      )
    }

    const onboardingEmail = process.env.ONBOARDING_EMAIL || 'onboarding@kadimabot.com'

    // Check if we have SMTP configuration
    const hasSmtpConfig = process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS

    if (hasSmtpConfig) {
      // Send email via SMTP
      const config: MailerConfig = {
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT || '587', 10),
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      }

      const transporter = nodemailer.createTransport(config)

      await transporter.sendMail({
        from: process.env.SMTP_FROM || onboardingEmail,
        to: onboardingEmail,
        subject: `New early access signup: ${email}`,
        text: `A new user has signed up for early access:\n\nEmail: ${email}\nTimestamp: ${new Date().toISOString()}`,
        replyTo: email,
      })
    } else {
      // Fallback: just log to console (useful for local dev/testing)
      console.log(`[Early Access Signup] Email: ${email} at ${new Date().toISOString()}`)
    }

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    console.error('Subscribe error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
