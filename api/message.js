export default async function handler(req, res) {
  const fail = (code) => res.status(code).json({ ok: false })

  if (req.method !== 'POST') return fail(405)

  let data = {}
  try {
    data = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {}
  } catch {
    return fail(400)
  }

  const message = String(data.message || '').trim().slice(0, 1000)
  if (message.length < 2) return fail(400)

  const { TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID } = process.env
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) return fail(500)

  try {
    const r = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: `🌿 Planto: yangi xabar\n\n${message}`,
      }),
    })

    if (!r.ok) return fail(502)
    return res.status(200).json({ ok: true })
  } catch {
    return fail(502)
  }
}