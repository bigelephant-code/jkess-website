import { absoluteUrl } from '@/lib/site'
import { organizationId } from '@/lib/structured-data'

export interface OfficialVideo {
  id: string
  title: string
  description: string
  contentUrl: string
  thumbnailUrl: string
  duration: string
  durationLabel: string
  uploadDate: string
  caption: string
  models: string[]
  orientation: 'landscape' | 'portrait'
}

export const officialVideos: readonly OfficialVideo[] = [
  {
    id: 'hv-battery-pack-installation',
    title: 'JKESS High-Voltage 16S Battery Pack Assembly & Installation Guide',
    description:
      'Step-by-step factory installation video showing 8S × 2 prismatic LiFePO4 module assembly, epoxy insulation board placement, compression bars, CCS/busbar mounting, and BMU-H5-16 harness checks inside the JKESS HV-B6U high-voltage slave battery enclosure.',
    contentUrl: '/videos/jkess-hv-battery-pack-installation.mp4',
    thumbnailUrl: '/images/videos/jkess-hv-battery-pack-installation.webp',
    duration: 'PT5M4S',
    durationLabel: '5:04',
    uploadDate: '2026-12-25T00:00:00+00:00',
    caption:
      'Full mechanical and electrical assembly of a 16S LiFePO4 module inside the HV-B6U high-voltage slave enclosure with BMU-H5-16 active balancing.',
    models: ['HV-B6U', 'BMU-H5-16'],
    orientation: 'landscape',
  },
  {
    id: 'hv-bmu-slave-box-installation',
    title: 'JKESS HV-B6U Slave Control Box & BMU-H5-16 Installation Walkthrough',
    description:
      'Detailed installation walkthrough for mounting the front communication interface board, BMU-H5-16 active balancing slave board, cooling fan, high-voltage power terminals, and 8S module frames inside the JKESS HV-B6U slave control box.',
    contentUrl: '/videos/jkess-hv-bmu-slave-box-installation.mp4',
    thumbnailUrl: '/images/videos/jkess-hv-bmu-slave-box-installation.webp',
    duration: 'PT4M20S',
    durationLabel: '4:20',
    uploadDate: '2026-12-25T00:00:00+00:00',
    caption:
      'Step-by-step mounting of the BMU-H5-16 slave controller, front panel terminals, epoxy insulation sheets, and internal wiring.',
    models: ['HV-B6U', 'BMU-H5-16'],
    orientation: 'landscape',
  },
  {
    id: 'stackable-1000v-hv-ess-installation',
    title: 'JKESS Stackable 1000V High-Voltage ESS Cluster Interconnect & Commissioning',
    description:
      'Official JKESS demonstration of stacking HV-B6U slave battery modules beneath an HV-BC150 / HV-BC250 high-voltage master control box (BCU-B3), routing isoSPI daisy-chain communication, 24V auxiliary fan power, and high-voltage DC series interconnects.',
    contentUrl: '/videos/jkess-stackable-1000v-hv-ess-installation.mp4',
    thumbnailUrl: '/images/videos/jkess-stackable-1000v-hv-ess-installation.webp',
    duration: 'PT1M37S',
    durationLabel: '1:37',
    uploadDate: '2026-12-25T00:00:00+00:00',
    caption:
      'Stacking the master HV-BC150 / HV-BC250 control box with series-connected HV-B6U slave enclosures and routing daisy-chain harnesses.',
    models: ['HV-BC150', 'HV-BC250', 'HV-B6U', 'BCU-B3'],
    orientation: 'landscape',
  },
  {
    id: 'hv-slave-pack-unboxing',
    title: 'JKESS HV-B6U High-Voltage Slave Battery Box Kit Official Unboxing',
    description:
      'Factory unboxing of the JKESS HV-B6U high-voltage slave battery enclosure kit, showing the galvanized steel sheet housing, BMU-H5-16 active balancing unit, epoxy insulation boards, copper busbars, high-voltage connectors, and mounting hardware (cells not included).',
    contentUrl: '/videos/jkess-hv-slave-pack-unboxing.mp4',
    thumbnailUrl: '/images/videos/jkess-hv-slave-pack-unboxing.webp',
    duration: 'PT1M27S',
    durationLabel: '1:27',
    uploadDate: '2026-12-25T00:00:00+00:00',
    caption:
      'Complete unboxing of the HV-B6U slave enclosure kit components, BMU-H5-16 module, insulation boards, and connector accessories (cells not included).',
    models: ['HV-B6U', 'BMU-H5-16'],
    orientation: 'landscape',
  },
  {
    id: 'bms-app-log-export-guide',
    title: 'JK BMS App System Log Export & Commissioning Diagnostics Guide',
    description:
      'Quick 20-second guide showing how to open the system event log in the JK BMS mobile app and export protection, cell voltage, and inverter communication fault logs for JKESS technical support and commissioning review.',
    contentUrl: '/videos/jkess-bms-app-log-export-guide.mp4',
    thumbnailUrl: '/images/videos/jkess-bms-app-log-export-guide.webp',
    duration: 'PT20S',
    durationLabel: '0:20',
    uploadDate: '2026-12-25T00:00:00+00:00',
    caption:
      'How to export JK-PB V19 BMS event and protection logs from the JK BMS mobile app during inverter CAN/RS485 commissioning or troubleshooting.',
    models: ['JK-PB V19', 'JKLR010D', 'JKLU010D', 'JKLR020D', 'JKLU020D'],
    orientation: 'portrait',
  },
  {
    id: 'ci-ess-solution-overview',
    title: 'JKESS Commercial & Industrial (C&I) High-Voltage ESS Cabinet Solution Overview',
    description:
      'Visual engineering overview of the JKESS C&I outdoor IP55 high-voltage energy storage cabinet architecture covering configurable 64.3kWh to 261kWh air-cooled and liquid-cooled commercial battery systems.',
    contentUrl: '/videos/ci-solution.mp4',
    thumbnailUrl: '/images/videos/ci-solution.webp',
    duration: 'PT8S',
    durationLabel: '0:08',
    uploadDate: '2026-12-25T00:00:00+00:00',
    caption:
      'Overview of JKESS 64.3kWh–261kWh IP55 C&I high-voltage energy storage cabinet systems for commercial peak shaving and backup power.',
    models: ['C&I ESS Cabinet', '64.3kWh–261kWh'],
    orientation: 'landscape',
  },
] as const

export const officialVideosById: Readonly<Record<string, OfficialVideo>> = Object.fromEntries(
  officialVideos.map((video) => [video.id, video])
)

export function getVideosByIds(ids: readonly string[]): OfficialVideo[] {
  return ids
    .map((id) => officialVideosById[id])
    .filter((video): video is OfficialVideo => Boolean(video))
}

export function getVideosForProductSlug(slug: string): OfficialVideo[] {
  if (slug === 'high-voltage-kit') {
    return getVideosByIds([
      'stackable-1000v-hv-ess-installation',
      'hv-battery-pack-installation',
      'hv-bmu-slave-box-installation',
      'hv-slave-pack-unboxing',
    ])
  }
  if (slug === 'tness-ci-ess-cabinet') {
    return getVideosByIds([
      'ci-ess-solution-overview',
      'stackable-1000v-hv-ess-installation',
    ])
  }
  return []
}

export function buildVideoObjectSchemas(videos: readonly OfficialVideo[], pageUrl: string) {
  return videos.map((video) => ({
    '@type': 'VideoObject',
    '@id': `${pageUrl}#video-${video.id}`,
    name: video.title,
    description: video.description,
    thumbnailUrl: [absoluteUrl(video.thumbnailUrl)],
    uploadDate: video.uploadDate,
    duration: video.duration,
    contentUrl: absoluteUrl(video.contentUrl),
    publisher: { '@id': organizationId },
  }))
}
