import { registerOrders, getStoredOrder } from '@/lib/order-store'
import { getPayPalCapture } from '@/lib/paypal-server'
import { timingSafeEqual } from 'node:crypto'
export const dynamic = 'force-dynamic'
function authorized(req: Request) {
  const token = process.env.ORDER_REGISTER_READ_TOKEN || ''
  const expected = Buffer.from('Bearer ' + token),
    supplied = Buffer.from(req.headers.get('authorization') || '')
  return token.length >= 32 && supplied.length === expected.length && timingSafeEqual(supplied, expected)
}
const reply = (data: unknown, status = 200) =>
  Response.json(data, { status, headers: { 'cache-control': 'no-store' } })
export async function GET(req: Request) {
  if (!authorized(req)) return reply({ error: 'Unauthorized' }, 401)
  const offset = Number(new URL(req.url).searchParams.get('offset') || 0)
  if (!Number.isSafeInteger(offset) || offset < 0) return reply({ error: 'Invalid offset' }, 400)
  try {
    const rows = await registerOrders(offset, 50)
    return reply({ rows, next: rows.length === 50 ? offset + 50 : null })
  } catch {
    return reply({ error: 'Order source unavailable' }, 503)
  }
}
// A captured order can be refunded after it was indexed. Verify against the original merchant before dispatch.
export async function POST(req: Request) {
  if (!authorized(req)) return reply({ error: 'Unauthorized' }, 401)
  const { number } = await req.json()
  if (typeof number !== 'string' || !/^JKESS-[A-Z0-9-]{6,80}$/.test(number))
    return reply({ eligible: false }, 400)
  const order = await getStoredOrder(number)
  if (!order) return reply({ eligible: false })
  const capture = await getPayPalCapture(order.paypalCaptureId)
  return reply({
    eligible:
      capture.id === order.paypalCaptureId &&
      capture.status === 'COMPLETED' &&
      capture.supplementary_data?.related_ids?.order_id === order.paypalOrderId &&
      capture.amount?.currency_code === order.currency &&
      Number(capture.amount?.value) === Number(order.amount),
  })
}
