type Submission = {
  form_name?: string
  data?: Record<string, unknown>
}

type Notification = { subject: string; text: string; replyTo?: string }

const quoteFields: Array<[label: string, field: string]> = [
  ['Name', 'name'],
  ['Phone', 'phone'],
  ['Email', 'email'],
  ['ZIP code', 'zip-code'],
  ['Service', 'service'],
  ['Frequency', 'cleaning-frequency'],
  ['Details', 'details'],
]

function buildNotification(formName: string, data: Record<string, unknown>): Notification | null {
  const field = (key: string) => typeof data[key] === 'string' ? data[key].trim() : ''
  const name = field('name')
  const email = field('email')
  const phone = field('phone')
  if (!name || !email || !phone) return null

  if (formName === 'quote-request') {
    const details = quoteFields.map(([label, key]) => `${label}: ${field(key) || 'Not provided'}`).join('\n')
    return {
      subject: 'New quote request from the website',
      text: `Someone requested a cleaning quote.\n\n${details}\n\nReply to this email to reach the customer. The request is also saved in Netlify Forms.`,
      replyTo: email,
    }
  }

  return {
    subject: 'New $25 first-clean coupon claim',
    text: `Someone claimed the $25 off first-clean offer.\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nCoupon: WELCOME25\n\nTheir contact details are also saved in Netlify Forms. This is a coupon claim, not a confirmed booking or abandoned cart.`,
  }
}

// Netlify invokes this event function after accepting a form submission.
export default async function submissionCreated(request: Request) {
  let payload: Submission
  try {
    const body = await request.json() as { payload?: Submission }
    if (!body.payload) return new Response('Invalid submission event', { status: 400 })
    payload = body.payload
  } catch {
    return new Response('Invalid submission event', { status: 400 })
  }

  if (payload.form_name !== 'promo-claim' && payload.form_name !== 'quote-request') return new Response(null, { status: 204 })

  const notification = buildNotification(payload.form_name, payload.data ?? {})
  if (!notification) return new Response('Missing contact details', { status: 400 })

  const environment = (globalThis as typeof globalThis & {
    Netlify?: { env?: { get(name: string): string | undefined } }
  }).Netlify?.env
  const apiKey = environment?.get('RESEND_API_KEY')
  const from = environment?.get('PROMO_EMAIL_FROM')
  if (!apiKey || !from) {
    console.error('Form notification email delivery is not configured')
    return new Response('Email delivery is not configured', { status: 503 })
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: ['hello@solaracleaningfl.com'],
        subject: notification.subject,
        text: notification.text,
        ...(notification.replyTo ? { reply_to: notification.replyTo } : {}),
      }),
    })
    if (!response.ok) {
      console.error('Form notification email provider rejected the request', response.status)
      return new Response('Email delivery failed', { status: 502 })
    }
    return new Response(null, { status: 204 })
  } catch {
    console.error('Form notification email provider could not be reached')
    return new Response('Email delivery failed', { status: 502 })
  }
}
