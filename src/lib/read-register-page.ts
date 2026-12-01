// Project each page from the original indices without creating keys in the order database.
type ReadCommand = <T>(command: [operation: 'ZRANGE' | 'MGET' | 'HMGET', ...args: (string | number)[]]) => Promise<T>
type IndexedOrder = { number: string; paid: string | null; draft: string | null; refund: string | null }

export async function readRegisterPage(read: ReadCommand, offset: number, count: number): Promise<IndexedOrder[]> {
  const end = offset + count - 1
  if (!Number.isSafeInteger(offset) || offset < 0 || !Number.isSafeInteger(end) || count < 1 || count > 100)
    throw Error('Invalid register page')
  const scores = new Map<string, number>()
  const historical = new Map<string, string>()
  function include(number: string, score: number) {
    if (!number || !Number.isFinite(score)) throw Error('Invalid order index')
    scores.set(number, Math.min(scores.get(number) ?? Infinity, score))
  }
  for (const index of ['jkess:orders:paid', 'jkess:register:drafts']) {
    const entries = await read<string[]>(['ZRANGE', index, 0, end, 'WITHSCORES'])
    if (entries.length % 2) throw Error('Incomplete order index')
    for (let i = 0; i < entries.length; i += 2) include(entries[i], Number(entries[i + 1]))
  }
  // Refunded orders were moved out of the paid index during the October reconciliation.
  const legacyRefunds = new Set<string>()
  const refunded = await read<string[]>(['ZRANGE', 'jkess:orders:refunded:verified:20261018', 0, -1, 'WITHSCORES'])
  if (refunded.length % 2) throw Error('Incomplete refund index')
  for (let i = 0; i < refunded.length; i += 2) {
    include(refunded[i], Number(refunded[i + 1]))
    legacyRefunds.add(refunded[i])
  }
  for (let start = 0; ; start += 100) {
    const ids = await read<string[]>(['ZRANGE', 'jkess:hub:pending', start, start + 99])
    if (!ids.length) break
    const drafts = await read<(string | null)[]>(['MGET', ...ids.map(id => 'jkess:hub:' + id)])
    if (drafts.length !== ids.length) throw Error('Incomplete draft response')
    for (const raw of drafts) {
      if (raw === null) continue
      const draft = JSON.parse(raw)
      if (!draft.customer || !Array.isArray(draft.items) || typeof draft.orderNumber !== 'string')
        throw Error('Incomplete historical checkout draft')
      include(draft.orderNumber, Date.parse(draft.createdAt))
      if (!historical.has(draft.orderNumber)) historical.set(draft.orderNumber, raw)
    }
    if (ids.length < 100) break
  }
  const numbers = [...scores.keys()].sort((a, b) => scores.get(a)! - scores.get(b)! || (a < b ? -1 : a > b ? 1 : 0)).slice(offset, end + 1)
  if (!numbers.length) return []
  const records = await read<(string | null)[]>(['MGET', ...numbers.map(n => 'jkess:order:' + n), ...numbers.map(n => 'jkess:register:draft:' + n)])
  const refunds = await read<(string | null)[]>(['HMGET', 'jkess:register:refunds', ...numbers])
  if (records.length !== numbers.length * 2 || refunds.length !== numbers.length) throw Error('Incomplete order response')
  return numbers.map((number, i) => {
    const paid = records[i], draft = records[numbers.length + i] ?? historical.get(number) ?? null
    if (!paid && !draft) throw Error('Missing indexed order')
    return { number, paid, draft, refund: refunds[i] ?? (legacyRefunds.has(number) ? 'REFUNDED' : null) }
  })
}
