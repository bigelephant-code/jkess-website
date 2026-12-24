import { ArrowUpRight } from 'lucide-react'

export const BBK_DIY_CROSSLINK_PATHS: ReadonlySet<string> = new Set([
  'battery-box-manual',
  'battery-enclosures',
])

export interface DiyResourceLink {
  readonly href: string
  readonly badge: string
  readonly label: string
  readonly description: string
}

export const BBK_DIY_RESOURCE_LINKS: readonly DiyResourceLink[] = [
  {
    href: 'https://www.batteryboxkit.com/tools/battery-box-finder',
    badge: 'Compatibility Tool',
    label: 'Interactive 48V 16S Cell & Inverter Enclosure Compatibility Finder',
    description:
      'Match 280Ah–320Ah LiFePO4 cells, JKBMS inverter BMS boards, and Victron, Deye, SMA, or Growatt CAN/RS485 protocols before assembling your 16S enclosure.',
  },
  {
    href: 'https://www.batteryboxkit.com/shop/battery-kits',
    badge: 'DIY Hardware Storefront',
    label:
      'BatteryBoxKit DIY 48V/51.2V 16S Enclosure & JKBMS Hardware Storefront (Cells Not Included · Free EU Shipping)',
    description:
      'Compare 48V/51.2V 16S DIY battery box enclosures, active-balance JKBMS hardware pairings, and EU-shipped kit configurations on our sibling DIY platform.',
  },
] as const

export function shouldShowDiyCompatibilityCallout(pagePath: string): boolean {
  return BBK_DIY_CROSSLINK_PATHS.has(pagePath)
}

export default function DiyCompatibilityCallout() {
  return (
    <section
      aria-label="DIY 16S Compatibility & JKBMS Kit Storefront"
      className="border-t border-gray-200 bg-white py-16"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-700">
            DIY 16S Compatibility &amp; JKBMS Kit Storefront
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-gray-950 sm:text-3xl">
            Verify 48V / 51.2V 16S cell &amp; inverter fitment before you build
          </h2>
          <p className="mt-3 text-sm leading-6 text-gray-600">
            Building a DIY 16S LiFePO4 storage bank? Use our sibling DIY resource at
            BatteryBoxKit.com to check 280Ah–320Ah cell dimensions, JKBMS board pairings, and
            inverter communication compatibility.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {BBK_DIY_RESOURCE_LINKS.map((link) => (
            <div
              key={link.href}
              className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-gray-50 p-6 transition hover:border-green-500 hover:bg-white hover:shadow-sm"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-green-700">
                  {link.badge}
                </p>
                <h3 className="mt-2 text-base font-bold leading-snug text-gray-950">
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener"
                    className="group inline-flex items-start gap-1.5 text-gray-950 transition hover:text-green-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight
                      size={17}
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-green-600 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </h3>
                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {link.description}
                </p>
              </div>
              <p className="mt-4 text-xs font-medium text-gray-500">
                batteryboxkit.com · Official sibling DIY resource
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
