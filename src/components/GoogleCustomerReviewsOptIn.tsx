'use client'

import { useEffect, useRef } from 'react'
import { triggerGoogleCustomerReviewsOptIn } from '@/lib/google-customer-reviews'

export default function GoogleCustomerReviewsOptIn({
  orderId,
  email,
  deliveryCountry,
}: {
  orderId: string
  email: string
  deliveryCountry: string
}) {
  const triggeredRef = useRef(false)

  useEffect(() => {
    if (triggeredRef.current) return
    if (triggerGoogleCustomerReviewsOptIn({ orderId, email, deliveryCountry })) {
      triggeredRef.current = true
    }
  }, [orderId, email, deliveryCountry])

  return null
}
