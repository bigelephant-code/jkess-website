import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { products } from '../src/lib/products'
import { buildProductSchemaGraph } from '../src/lib/product-structured-data'
import {
  FLAT_RATE_SHIPPING_USD,
  euCountries,
  flatRateCountries,
} from '../src/lib/shipping-zones'
import {
  brandId,
  jkessBrand,
  jkessMerchantReturnPolicy,
  jkessOfferShippingDetailRefs,
  jkessOfferShippingDetails,
  jkessOrganization,
  merchantReturnPolicyId,
  merchantShippingEuFreeId,
  merchantShippingFlat150Id,
  organizationId,
  websiteId,
} from '../src/lib/structured-data'
import { siteUrl } from '../src/lib/site'

type JsonRecord = Record<string, unknown>

type MergedNode = {
  id: string
  definitionCount: number
  definitionPaths: string[]
  properties: Map<string, unknown[]>
}

type GraphAudit = {
  nodes: Map<string, MergedNode>
  references: Array<{ id: string; path: string }>
}

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isIdRefOnly(value: JsonRecord): boolean {
  const keys = Object.keys(value).filter((k) => value[k] !== undefined)
  return keys.length === 1 && keys[0] === '@id' && typeof value['@id'] === 'string'
}

/**
 * Simulates JSON-LD / RDF graph merging across all JSON-LD blocks on a page:
 * - Objects sharing an `@id` merge into one graph node.
 * - Nested anonymous objects (without `@id`) are distinct RDF blank nodes, so
 *   re-declaring a full node with the same `@id` duplicates its blank-node
 *   properties (e.g. `shippingRate`, `deliveryTime`, `shippingDestination`).
 * - Identical primitive triples and identical `@id` reference triples deduplicate
 *   just as in an RDF triple set.
 */
function mergeJsonLdGraphs(blocks: unknown[]): GraphAudit {
  const nodes = new Map<string, MergedNode>()
  const references: Array<{ id: string; path: string }> = []

  function addPropertyValue(node: MergedNode, prop: string, val: unknown) {
    if (val === undefined) return
    const items = Array.isArray(val) ? val : [val]
    const existing = node.properties.get(prop) ?? []

    for (const item of items) {
      if (item === undefined) continue
      if (isRecord(item)) {
        if (typeof item['@id'] === 'string') {
          const refKey = item['@id']
          const alreadyHasRef = existing.some(
            (e) => isRecord(e) && e['@id'] === refKey && Object.keys(e).length === 1
          )
          if (!alreadyHasRef) {
            existing.push({ '@id': refKey })
          }
        } else {
          // Anonymous object -> fresh RDF blank node (never deduplicates across definitions)
          existing.push(item)
        }
      } else if (!existing.includes(item)) {
        existing.push(item)
      }
    }

    node.properties.set(prop, existing)
  }

  function walk(value: unknown, currentPath: string) {
    if (Array.isArray(value)) {
      value.forEach((item, index) => walk(item, `${currentPath}[${index}]`))
      return
    }
    if (!isRecord(value)) return

    const id = typeof value['@id'] === 'string' ? value['@id'] : null
    if (id) {
      if (isIdRefOnly(value)) {
        references.push({ id, path: currentPath })
        return
      }

      const node = nodes.get(id) ?? {
        id,
        definitionCount: 0,
        definitionPaths: [],
        properties: new Map<string, unknown[]>(),
      }
      node.definitionCount += 1
      node.definitionPaths.push(currentPath)
      nodes.set(id, node)

      for (const [key, propVal] of Object.entries(value)) {
        if (key === '@id' || key === '@context') continue
        addPropertyValue(node, key, propVal)
        walk(propVal, `${currentPath}.${key}`)
      }
      return
    }

    for (const [key, propVal] of Object.entries(value)) {
      if (key === '@context') continue
      walk(propVal, `${currentPath}.${key}`)
    }
  }

  blocks.forEach((block, index) => walk(block, `block[${index}]`))
  return { nodes, references }
}

function buildSiteGraphFixture() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      jkessOrganization,
      jkessBrand,
      jkessMerchantReturnPolicy,
      {
        '@id': websiteId,
        '@type': 'WebSite',
        name: 'JKESS',
        url: siteUrl,
        publisher: { '@id': organizationId },
        about: { '@id': brandId },
      },
    ],
  }
}

test('negative control: repeating full OfferShippingDetails with shared @id across variants duplicates shippingRate and deliveryTime after graph merge', () => {
  const buggyGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProductGroup',
        '@id': `${siteUrl}/products/battery-kit#product-group`,
        hasVariant: [
          {
            '@type': 'Product',
            '@id': `${siteUrl}/products/battery-kit#variant-battery-kit-1`,
            offers: {
              '@type': 'Offer',
              shippingDetails: jkessOfferShippingDetails,
            },
          },
          {
            '@type': 'Product',
            '@id': `${siteUrl}/products/battery-kit#variant-battery-kit-2`,
            offers: {
              '@type': 'Offer',
              shippingDetails: jkessOfferShippingDetails,
            },
          },
        ],
      },
    ],
  }

  const audit = mergeJsonLdGraphs([buggyGraph])
  const euNode = audit.nodes.get(merchantShippingEuFreeId)
  const flatNode = audit.nodes.get(merchantShippingFlat150Id)
  assert.ok(euNode && flatNode)
  assert.equal(euNode.definitionCount, 2)
  assert.equal(euNode.properties.get('shippingRate')?.length, 2)
  assert.equal(euNode.properties.get('deliveryTime')?.length, 2)
  assert.equal(flatNode.definitionCount, 2)
  assert.equal(flatNode.properties.get('shippingRate')?.length, 2)
  assert.equal(flatNode.properties.get('deliveryTime')?.length, 2)
})

test('all shop product pages (EN + localized) have zero duplicate deliveryTime or shippingRate in offers.shippingDetails after @id node merging', () => {
  const siteGraph = buildSiteGraphFixture()
  const testLocales = ['en', 'de', 'fr', 'nl', 'es', 'pl']

  for (const product of products) {
    for (const lang of testLocales) {
      const productGraph = buildProductSchemaGraph(product, lang, 500)
      const serialized = JSON.parse(JSON.stringify(productGraph)) as JsonRecord
      const audit = mergeJsonLdGraphs([siteGraph, serialized])

      // 1. Every @id across site layout + product page must have at most 1 full definition
      for (const [id, node] of audit.nodes.entries()) {
        assert.equal(
          node.definitionCount,
          1,
          `Duplicate full @id definition for ${id} on ${lang}/products/${product.slug}: ${node.definitionPaths.join(', ')}`
        )
      }

      // 2. Every @id reference must resolve to a defined node in the combined page graph
      for (const ref of audit.references) {
        assert.ok(
          audit.nodes.has(ref.id),
          `Dangling @id reference ${ref.id} at ${ref.path} on ${lang}/products/${product.slug}`
        )
      }

      const graphNodes = serialized['@graph'] as JsonRecord[]
      const primary = graphNodes[0]

      if (product.type === 'shop') {
        assert.equal(primary['@type'], 'ProductGroup')
        const variants = primary.hasVariant as JsonRecord[]
        assert.ok(variants.length >= 3, `Expected multi-variant ProductGroup for ${product.slug}`)

        // Exactly two top-level OfferShippingDetails definitions in the product @graph
        const topLevelShippingNodes = graphNodes.filter(
          (node) => node['@type'] === 'OfferShippingDetails'
        )
        assert.equal(topLevelShippingNodes.length, 2)

        for (const variant of variants) {
          const offer = variant.offers as JsonRecord
          assert.deepEqual(
            offer.shippingDetails,
            jkessOfferShippingDetailRefs,
            `Variant ${String(variant.sku)} must reference shippingDetails by @id only`
          )
          assert.deepEqual(offer.hasMerchantReturnPolicy, { '@id': merchantReturnPolicyId })
          assert.deepEqual(offer.seller, { '@id': organizationId })

          const shippingRefs = offer.shippingDetails as Array<{ '@id': string }>
          assert.equal(shippingRefs.length, 2)

          for (const ref of shippingRefs) {
            const resolved = audit.nodes.get(ref['@id'])
            assert.ok(resolved, `Unresolved shippingDetails @id ${ref['@id']}`)
            assert.deepEqual(resolved.properties.get('@type'), ['OfferShippingDetails'])
            assert.equal(
              resolved.properties.get('shippingRate')?.length,
              1,
              `Duplicate shippingRate on ${ref['@id']} for ${lang}/products/${product.slug}`
            )
            assert.equal(
              resolved.properties.get('deliveryTime')?.length,
              1,
              `Duplicate deliveryTime on ${ref['@id']} for ${lang}/products/${product.slug}`
            )
            assert.equal(
              resolved.properties.get('shippingDestination')?.length,
              1,
              `Duplicate shippingDestination on ${ref['@id']} for ${lang}/products/${product.slug}`
            )
          }
        }

        // Verify truthful shipping rates, delivery times, and regions remain intact
        const euShipping = audit.nodes.get(merchantShippingEuFreeId)!
        const euRate = euShipping.properties.get('shippingRate')![0] as JsonRecord
        const euDelivery = euShipping.properties.get('deliveryTime')![0] as JsonRecord
        const euDest = euShipping.properties.get('shippingDestination')![0] as JsonRecord
        assert.deepEqual(euRate, {
          '@type': 'MonetaryAmount',
          value: 0,
          currency: 'USD',
        })
        assert.deepEqual(euDelivery, {
          '@type': 'ShippingDeliveryTime',
          handlingTime: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 3, unitCode: 'DAY' },
          transitTime: { '@type': 'QuantitativeValue', minValue: 7, maxValue: 35, unitCode: 'DAY' },
        })
        assert.deepEqual(euDest, {
          '@type': 'DefinedRegion',
          addressCountry: euCountries.map((c) => c.code),
        })

        const flatShipping = audit.nodes.get(merchantShippingFlat150Id)!
        const flatRate = flatShipping.properties.get('shippingRate')![0] as JsonRecord
        const flatDelivery = flatShipping.properties.get('deliveryTime')![0] as JsonRecord
        const flatDest = flatShipping.properties.get('shippingDestination')![0] as JsonRecord
        assert.deepEqual(flatRate, {
          '@type': 'MonetaryAmount',
          value: FLAT_RATE_SHIPPING_USD,
          currency: 'USD',
        })
        assert.deepEqual(flatDelivery, {
          '@type': 'ShippingDeliveryTime',
          handlingTime: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 3, unitCode: 'DAY' },
          transitTime: { '@type': 'QuantitativeValue', minValue: 7, maxValue: 35, unitCode: 'DAY' },
        })
        assert.deepEqual(flatDest, {
          '@type': 'DefinedRegion',
          addressCountry: flatRateCountries.map((c) => c.code),
        })
      } else {
        assert.equal(primary['@type'], 'Service')
        assert.equal(audit.nodes.has(merchantShippingEuFreeId), false)
        assert.equal(audit.nodes.has(merchantShippingFlat150Id), false)
      }
    }
  }
})

test('about and contact pages reference organizationId without re-defining jkessOrganization alongside layout.tsx', () => {
  for (const relPath of ['src/app/[lang]/about/page.tsx', 'src/app/[lang]/contact/page.tsx']) {
    const content = fs.readFileSync(path.join(process.cwd(), relPath), 'utf8')
    assert.equal(
      content.includes('jkessOrganization'),
      false,
      `${relPath} must not re-emit jkessOrganization because src/app/[lang]/layout.tsx already emits it`
    )
    assert.equal(
      content.includes('organizationId'),
      true,
      `${relPath} must still reference organizationId via @id`
    )
  }
})
