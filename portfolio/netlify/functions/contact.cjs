exports.handler = async (event) => {
  const headers = { 'Content-Type': 'application/json' }

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers, body: JSON.stringify({ ok: false }) }
  }

  let data
  try {
    data = JSON.parse(event.body || '{}')
  } catch {
    return { statusCode: 400, headers, body: JSON.stringify({ ok: false }) }
  }

  const name = String(data.name || '').trim().slice(0, 80)
  const email = String(data.email || '').trim().slice(0, 120)
  const message = String(data.message || '').trim().slice(0, 2000)

  if (!name || !email || !message || !/^\S+@\S+\.\S+$/.test(email)) {
    return { statusCode: 400, headers, body: JSON.stringify({ ok: false }) }
  }

  const {
    TELEGRAM_BOT_TOKEN,
    TELEGRAM_CHAT_ID,
    RESEND_API_KEY,
    CONTACT_TO_EMAIL,
  } = process.env

  const jobs = []

  /* Telegram */
  if (TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_ID) {
    const text = `📩 Yangi xabar (portfolio)\n\n👤 ${name}\n✉️ ${email}\n\n${message}`
    jobs.push(
      fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text }),
      }).then((r) => {
        if (!r.ok) throw new Error('telegram')
      })
    )
  }

  /* Email (faqat RESEND_API_KEY qo'shilgan bo'lsa) */
  if (RESEND_API_KEY && CONTACT_TO_EMAIL) {
    jobs.push(
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Portfolio <onboarding@resend.dev>',
          to: [CONTACT_TO_EMAIL],
          reply_to: email,
          subject: `Portfolio: ${name}`,
          text: `Ism: ${name}\nEmail: ${email}\n\n${message}`,
        }),
      }).then((r) => {
        if (!r.ok) throw new Error('email')
      })
    )
  }

  if (!jobs.length) {
    return { statusCode: 500, headers, body: JSON.stringify({ ok: false }) }
  }

  const results = await Promise.allSettled(jobs)
  const ok = results.some((r) => r.status === 'fulfilled')

  return {
    statusCode: ok ? 200 : 502,
    headers,
    body: JSON.stringify({ ok }),
  }
}
const validName = (v) => {
  const s = v.trim()
  if (!/^\p{L}[\p{L}\s'’.-]{1,59}$/u.test(s)) return false
  const letters = s.replace(/[^\p{L}]/gu, '')
  if (letters.length < 2) return false
  if (/^(.)\1+$/u.test(letters.toLowerCase())) return false
  return true
}

const validEmail = (v) =>
  /^[A-Za-z0-9._%+-]{3,64}@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/.test(v.trim())

const validMessage = (v) => {
  const s = v.trim()
  return s.length >= 20 && s.split(/\s+/).length >= 3
}

exports.handler = async (event) => {
  const headers = { 'Content-Type': 'application/json' }
  const fail = (statusCode) => ({ statusCode, headers, body: JSON.stringify({ ok: false }) })

  if (event.httpMethod !== 'POST') return fail(405)

  let data
  try {
    data = JSON.parse(event.body || '{}')
  } catch {
    return fail(400)
  }

  const name = String(data.name || '').trim().slice(0, 60)
  const email = String(data.email || '').trim().slice(0, 120)
  const message = String(data.message || '').trim().slice(0, 2000)

  if (!validName(name) || !validEmail(email) || !validMessage(message)) return fail(400)

  const { TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, RESEND_API_KEY, CONTACT_TO_EMAIL } = process.env

  const jobs = []

  if (TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_ID) {
    const text = `📩 Yangi xabar (portfolio)\n\n👤 ${name}\n✉️ ${email}\n\n${message}`
    jobs.push(
      fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text }),
      }).then((r) => {
        if (!r.ok) throw new Error('telegram')
      })
    )
  }

  if (RESEND_API_KEY && CONTACT_TO_EMAIL) {
    jobs.push(
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Portfolio <onboarding@resend.dev>',
          to: [CONTACT_TO_EMAIL],
          reply_to: email,
          subject: `Portfolio: ${name}`,
          text: `Ism: ${name}\nEmail: ${email}\n\n${message}`,
        }),
      }).then((r) => {
        if (!r.ok) throw new Error('email')
      })
    )
  }

  if (!jobs.length) return fail(500)

  const results = await Promise.allSettled(jobs)
  const ok = results.some((r) => r.status === 'fulfilled')

  return { statusCode: ok ? 200 : 502, headers, body: JSON.stringify({ ok }) }
}