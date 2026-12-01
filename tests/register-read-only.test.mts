import test from 'node:test'
import assert from 'node:assert/strict'
// @ts-expect-error Node executes TypeScript source directly in this test.
import { readRegisterPage } from '../src/lib/read-register-page.ts'

test('pages a deduplicated register from a read-only database and preserves refunds and legacy drafts', async () => {
  const historical = JSON.stringify({orderNumber:'B',createdAt:'1970-01-01T00:00:00.002Z',customer:{},items:[]})
  const keys:Record<string,string>={'jkess:hub:old':historical,'jkess:order:A':'paid A','jkess:order:C':'paid C','jkess:order:D':'archived paid D','jkess:register:draft:A':'draft A'}
  const read = async <T,>([op, key, ...args]:(string|number)[]):Promise<T> => {
    if(op==='ZRANGE'){
      if(key==='jkess:hub:pending') return ['old'] as T
      if(key==='jkess:orders:refunded:verified:20261018') return ['D','4'] as T
      const pairs=key==='jkess:orders:paid'?['A','1','C','3']:['A','1']
      return pairs.slice(Number(args[0])*2,(Number(args[1])+1)*2) as T
    }
    if(op==='MGET')return [key,...args].map(k=>keys[k]??null) as T
    if(op==='HMGET')return args.map(k=>k==='A'?'REFUNDED':null) as T
    throw Error('Unexpected Redis command')
  }
  const first=await readRegisterPage(read,0,2)
  assert.deepEqual(first,[{number:'A',paid:'paid A',draft:'draft A',refund:'REFUNDED'},{number:'B',paid:null,draft:historical,refund:null}])
  assert.deepEqual(await readRegisterPage(read,2,2),[{number:'C',paid:'paid C',draft:null,refund:null},{number:'D',paid:'archived paid D',draft:null,refund:'REFUNDED'}])
  assert.deepEqual(await readRegisterPage(read,4,2),[])
  await assert.rejects(readRegisterPage(read,-1,2),/Invalid register page/)
})
