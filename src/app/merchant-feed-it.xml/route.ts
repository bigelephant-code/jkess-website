import { buildMerchantFeedResponse } from '@/lib/merchant-feed'

export function GET(request?: Request) {
  return buildMerchantFeedResponse('it', request)
}
