export interface DownloadFile {
  name: string
  url: string
  description?: string
  updated?: string
  models?: string[]
  pages?: number
  sizeLabel?: string
  highlights?: string[]
  relatedProduct?: { href: string; label: string }
  relatedGuide?: { href: string; label: string }
  featured2026?: boolean
}

export interface DownloadCategory {
  label: string
  description: string
  audience: string
  hidden?: boolean
  files: DownloadFile[]
}

const allDownloadCategories: DownloadCategory[] = [
  {
    label: 'BMS Protection Board',
    description: 'Legacy protection board documents kept in the repository for historical reference.',
    audience: 'Legacy BMS support',
    hidden: true,
    files: [
      { name: 'JK-B15A24S Active Balancer Protection Board Manual V11.6.1', url: '/downloads/BMS-Protection-Board/JK-B15A24S-Active-Balancer-Protection-Board-Manual-V11.6.1.pdf' },
      { name: 'JK-B2A16S-TH Active Balancer Manual V11.5.1', url: '/downloads/BMS-Protection-Board/JK-B2A16S-TH-Active-Balancer-Manual-V11.5.1.pdf' },
      { name: 'JK-B2A24S Active Balancer Manual V11.5.1', url: '/downloads/BMS-Protection-Board/JK-B2A24S-Active-Balancer-Manual-V11.5.1.pdf' },
      { name: 'JK-B2A25S-RP Active Balancer Relay Protection Board Manual V1.4', url: '/downloads/BMS-Protection-Board/JK-B2A25S-RP-Active-Balancer-Relay-Protection-Board-Manual-V1.4.pdf' },
      { name: 'JK-B2A8S Active Balancer Manual V11.6.2', url: '/downloads/BMS-Protection-Board/JK-B2A8S-Active-Balancer-Manual-V11.6.2.pdf' },
      { name: 'JK-B4A24S Active Balancer Manual V11.1.1', url: '/downloads/BMS-Protection-Board/JK-B4A24S-Active-Balancer-Manual-V11.1.1.pdf' },
      { name: 'JK-B5A24S Active Balancer Protection Board Manual V11.0.1', url: '/downloads/BMS-Protection-Board/JK-B5A24S-Active-Balancer-Protection-Board-Manual-V11.0.1.pdf' },
      { name: 'JK-B5A25S-60P Manual V8.0', url: '/downloads/BMS-Protection-Board/JK-B5A25S-60P-Manual-V8.0.pdf' },
      { name: 'JK-BD4AxxS-6PRG Active Balancer Protection Board Manual V15.1.2', url: '/downloads/BMS-Protection-Board/JK-BD4AxxS-6PRG-Active-Balancer-Protection-Board-Manual-V15.1.2.pdf' },
      { name: 'JK-BD4AxxS-6PRG Active Balancer Protection Board Manual V15.1.3 (Mounting Ears)', url: '/downloads/BMS-Protection-Board/JK-BD4AxxS-6PRG-Active-Balancer-Protection-Board-Manual-V15.1.3-wiht-Mounting-Ears.pdf' },
      { name: 'JK-BD4AxxS-6PRG Active Balancer Protection Board Manual V17.1.1', url: '/downloads/BMS-Protection-Board/JK-BD4AxxS-6PRG-Active-Balancer-Protection-Board-Manual-V17.1.1.pdf' },
      { name: 'JK-WB2A8S-10P-15P-20P-30P Active Balancer Protection Board Manual V1.0', url: '/downloads/BMS-Protection-Board/JK-WB2A8S-10P-15P-20P-30P-Active-Balancer-Protection-Board-Manual-V1.0.pdf' },
      { name: 'JK-WB2A8S-30P Active Balancer Protection Board Manual V15.0.1', url: '/downloads/BMS-Protection-Board/JK-WB2A8S-30P-Active-Balancer-Protection-Board-Manual-V15.0.1.pdf' },
      { name: 'JK-WBD6AxxS-15P Active Balancer External Protection Board Specification', url: '/downloads/BMS-Protection-Board/JK-WBD6AxxS-15P-Active-Balancer-External-Protection-Board-Specification.pdf' },
      { name: 'NY-B2A16S-TH Active Balancer Manual V16.0.2', url: '/downloads/BMS-Protection-Board/NY-B2A16S-TH-Active-Balancer-Manual-V16.0.2.pdf' },
      { name: 'Active Balancer Manual JK-B2A4S V2.1 (Independent Power)', url: '/downloads/BMS-Protection-Board/Active-Balancer-Manual-JK-B2A4S-V2.1-Independent-Power.pdf' },
      { name: 'Protection Board Parameter Settings Manual V2.0', url: '/downloads/BMS-Protection-Board/Protection-Board-Parameter-Settings-Manual-V2.0.pdf' },
      { name: 'Protection Board Parameter Settings Manual V2.2', url: '/downloads/BMS-Protection-Board/Protection-Board-Parameter-Settings-Manual-V2.2.pdf' },
    ],
  },
  {
    label: 'Kits',
    description:
      'Official 2026 JKESS low-voltage 51.2V 16S LiFePO4 battery kit datasheets (JKLU010D / JKLU015D / JKLU020D 6U rack & JKLR010D / JKLR015D / JKLR020D wheeled series), selection guide, and legacy manuals. Battery cells are not included.',
    audience: 'Battery enclosure buyers',
    files: [
      {
        name: 'JKLU010D / JKLU015D 6U Rack Battery Kit Specification (2026 EN V3.0)',
        url: '/downloads/Kits/JKLU010D-JKLU015D-6U-Battery-Kit-Specification-2026-EN-V3.0.pdf',
        updated: '2026-04-03',
        pages: 23,
        sizeLabel: '1.7 MB',
        featured2026: true,
        models: ['JKLU010D', 'JKLU015D', 'JK-PB V19'],
        description:
          'Official 2026 English datasheet for JKLU010D (6U Enclosure + 4.3" LCD + 200A JK-PB V19 BMS, $499) and JKLU015D (6U Enclosure Only, $280). Galvanized steel sheet housing for 16S 280Ah–320Ah LiFePO4 cells (173.7 × 71.7 × 207.2 mm, cells not included).',
        highlights: [
          'Models: JKLU010D ($499 with 200A/2A JK-PB V19 BMS & 4.3" LCD) & JKLU015D ($280 enclosure only)',
          'Chassis: 1.2 mm / 1.5 mm Galvanized Steel Sheet, IP20 19-inch 6U rack form factor',
          'Cells: Fits 16S 3.2V 280Ah / 304Ah / 314Ah / 320Ah prismatic LFP cells (Cells Not Included)',
          'Includes full BOM, FR4 epoxy insulation board list, front CAN/RS485 port map & assembly guide',
        ],
        relatedProduct: { href: '/products/6u-battery-kit', label: '6U Battery Kit Product Page' },
        relatedGuide: { href: '/guides/jklu-jklr-51-2v-lifepo4-kit-cell-fitment-ccs-guide', label: 'JKLU/JKLR Cell Fitment & CCS Guide' },
      },
      {
        name: 'JKLU020D 6U Rack CCS Laminated Busbar Battery Kit Specification (2026 EN V1.0)',
        url: '/downloads/Kits/JKLU020D-6U-CCS-Battery-Kit-Specification-2026-EN-V1.0.pdf',
        updated: '2026-04-03',
        pages: 26,
        sizeLabel: '2.1 MB',
        featured2026: true,
        models: ['JKLU020D', 'CCS', 'JK-PB V19'],
        description:
          'Official 2026 English datasheet for JKLU020D ($599) 6U rack-mount 51.2V 16S galvanized steel sheet enclosure with factory-integrated CCS laminated busbar, pre-mounted NTC thermal sensors, 4.3" LCD, and 200A/2A JK-PB V19 BMS (cells not included).',
        highlights: [
          'Model: JKLU020D ($599) — 6U Rack + 200A/2A JK-PB V19 BMS + 4.3" LCD + CCS Integrated Busbar',
          'CCS Advantage: Eliminates manual voltage-sense crimping with integrated fusing & fixed NTC placement',
          'Chassis: Galvanized Steel Sheet (1.2 mm / 1.5 mm), 23.5 kg net / 25 kg gross (empty)',
          'Cells: 16S 280Ah–320Ah prismatic LiFePO4 (173.7 × 71.7 × 207.2 mm, Cells Not Included)',
        ],
        relatedProduct: { href: '/products/6u-battery-kit', label: '6U Battery Kit (CCS Version)' },
        relatedGuide: { href: '/guides/jklu-jklr-51-2v-lifepo4-kit-cell-fitment-ccs-guide', label: 'Flexible Busbar vs CCS Comparison' },
      },
      {
        name: 'JKLR010D / JKLR015D Wheeled Battery Kit Specification (2026 EN V3.0)',
        url: '/downloads/Kits/JKLR010D-JKLR015D-Wheeled-Battery-Kit-Specification-2026-EN-V3.0.pdf',
        updated: '2026-04-03',
        pages: 24,
        sizeLabel: '1.5 MB',
        featured2026: true,
        models: ['JKLR010D', 'JKLR015D', 'JK-PB V19'],
        description:
          'Official 2026 English datasheet for JKLR010D (Wheeled Enclosure + 4.3" LCD + 200A JK-PB V19 BMS, $400) and JKLR015D (Wheeled Enclosure Only, $300). Galvanized steel sheet floor-standing chassis with 4 heavy-duty GF-60 casters (cells not included).',
        highlights: [
          'Models: JKLR010D ($400 with 200A/2A JK-PB V19 BMS & 4.3" LCD) & JKLR015D ($300 enclosure only)',
          'Chassis: Galvanized Steel Sheet (1.2 mm housing, 1.5 mm partitions, 2.0 mm bottom plate) + 4 GF-60 casters',
          'Cells: Fits 16S 280Ah / 304Ah / 314Ah / 320Ah LiFePO4 prismatic cells (Cells Not Included)',
          'Interfaces: 200A DC breaker, CAN (Pin 4 CANH / Pin 5 CANL), RS485-1 inverter & RS485-2 parallel bus',
        ],
        relatedProduct: { href: '/products/battery-kit', label: 'Battery Kit (With Caster) Product Page' },
        relatedGuide: { href: '/guides/jkess-battery-kit-inverter-can-rs485-setup', label: 'Inverter CAN & RS485 Setup Guide' },
      },
      {
        name: 'JKLR020D Wheeled CCS Laminated Busbar Battery Kit Specification (2026 EN V1.0)',
        url: '/downloads/Kits/JKLR020D-Wheeled-CCS-Battery-Kit-Specification-2026-EN-V1.0.pdf',
        updated: '2026-04-03',
        pages: 26,
        sizeLabel: '1.7 MB',
        featured2026: true,
        models: ['JKLR020D', 'CCS', 'JK-PB V19'],
        description:
          'Official 2026 English datasheet for JKLR020D ($599) floor-standing caster 51.2V 16S galvanized steel sheet enclosure with CCS laminated busbar, 4.3" LCD, 200A/2A JK-PB V19 BMS, and silicone heating pad support (cells not included).',
        highlights: [
          'Model: JKLR020D ($599) — Wheeled Enclosure + 200A/2A JK-PB V19 BMS + 4.3" LCD + CCS Busbar',
          'Chassis: Galvanized Steel Sheet with 2.0 mm bottom plate and 500 kg-rated 4-caster GF-60 base',
          'Assembled Reference: 51.2V 16S 314Ah (~16kWh nominal) with integrated CCS voltage & NTC sampling',
          'Note: Battery cells are not included; verify exact cell dimensions before assembly',
        ],
        relatedProduct: { href: '/products/battery-kit', label: 'Battery Kit (With Caster CCS)' },
        relatedGuide: { href: '/guides/jklu-jklr-51-2v-lifepo4-kit-cell-fitment-ccs-guide', label: 'JKLU/JKLR Cell Fitment & CCS Guide' },
      },
      {
        name: 'JKESS Low-Voltage Battery Kit Selection Guide (2026 EN)',
        url: '/downloads/Kits/JKESS-Low-Voltage-Battery-Kit-Selection-Guide-2026-EN.pdf',
        updated: '2026-06-01',
        pages: 16,
        sizeLabel: '19.5 MB',
        featured2026: true,
        models: ['JKLU010D', 'JKLU015D', 'JKLU020D', 'JKLR010D', 'JKLR015D', 'JKLR020D'],
        description:
          'Complete 16-page 2026 English selection catalog comparing JKESS 4U, 6U rack-mount (JKLU), wheeled vertical (JKLR), wall-mount, and stackable low-voltage LiFePO4 sheet-metal battery enclosure kits (cells not included).',
        highlights: [
          'Full side-by-side matrix of 6U (JKLU015D / JKLU010D / JKLU020D) & Wheeled (JKLR015D / JKLR010D / JKLR020D)',
          'Includes DC circuit breaker ratings (200A), terminal post ratings, dimensions, and empty weights',
          'Covers CE-EMC / RoHS / FCC compliance overview and OEM/ODM customization workflow',
        ],
        relatedProduct: { href: '/products/battery-kit', label: 'Explore 51.2V Battery Kits' },
        relatedGuide: { href: '/guides/eu-us-battery-kit-shipping-customs-compliance-faq', label: 'EU/US Shipping & CE-EMC Compliance FAQ' },
      },
      { name: '6U Lithium Battery Kit Specification 3.2', url: '/downloads/Kits/6U-Lithium-Battery-Kit-Specification-3.2.pdf', description: 'JKESS 6U rack battery box specification for 51.2V LiFePO4 ESS rack mount battery module assembly.' },
      { name: 'Roller Lithium Battery Sheet Metal Kit Manual', url: '/downloads/Kits/Roller-Lithium-Battery-Sheet-Metal-Kit-Manual.pdf', description: 'JKESS battery box manual for the caster battery enclosure kit used in movable residential and small commercial storage assembly.' },
    ],
  },
  {
    label: 'High Voltage',
    description:
      'Official 2026 1000V high-voltage ESS user manual, selection guide, HV-BC150 / HV-BC250 master control box datasheets, BCU-B3 / BMU-H5-16 specifications, HV-B6U slave installation guide, and EMS documentation.',
    audience: 'C&I ESS engineers',
    files: [
      {
        name: 'JKESS 1000V High-Voltage Energy Storage System User Manual (2026 EN)',
        url: '/downloads/High-Voltage/JKESS-1000V-High-Voltage-ESS-User-Manual-2026-EN.pdf',
        updated: '2026-06-01',
        pages: 63,
        sizeLabel: '11.0 MB',
        featured2026: true,
        models: ['HV-BC150', 'HV-BC250', 'HV-B6U', 'BCU-B3', 'BMU-H5-16'],
        description:
          'Comprehensive 63-page English installation, wiring, commissioning, insulation testing (>1000 Ω/V), alarm matrix, and maintenance manual for 5–16 series-connected 1000V DC stackable high-voltage ESS clusters.',
        highlights: [
          'Architecture: 1 Master Box (HV-BC150 100A / HV-BC250 200A) + 5–16 Slave Modules (HV-B6U, 256V–819.2V nominal)',
          'Safety & Testing: Dual main contactors, 40A pre-charge + 50 Ω resistor, 160A/250A HV fuse, ≥1000 Ω/V insulation test',
          'Interfaces: PCS CAN_2H/2L (RJ45 Pin 4/5), BMU isoSPI daisy-chain, 4.3" touchscreen LCD, 120 Ω DIP switches',
        ],
        relatedProduct: { href: '/products/high-voltage-kit', label: 'High Voltage BMS Control Kit' },
        relatedGuide: { href: '/guides/1000v-high-voltage-stackable-ess-architecture', label: '1000V Stackable HV ESS Architecture Guide' },
      },
      {
        name: 'JKESS High-Voltage Kit Selection Guide (2026 EN)',
        url: '/downloads/High-Voltage/JKESS-High-Voltage-Kit-Selection-Guide-2026-EN.pdf',
        updated: '2026-06-01',
        pages: 14,
        sizeLabel: '8.5 MB',
        featured2026: true,
        models: ['BCU-B3', 'BMU-H5-16', 'BAU-A3', 'EMS-E2', 'HV-BC150', 'HV-BC250', 'HV-B6U'],
        description:
          '14-page 2026 English selection catalog covering 3-tier HV BMS architecture (Level-1 BMU, Level-2 BCU, Level-3 BAU/EMS), high-voltage master/slave control boxes, and 64kWh–265kWh / 1.04MWh–5MWh C&I BESS platforms.',
        highlights: [
          'Level-1 to Level-3 Matrix: BMU-H5-16 (2A active balance), BCU-B3 (1000V DC), BAU-A3, and EMS-E2',
          'System Topologies: Inverter + HV BESS and C&I 64kWh–265kWh / 261kWh liquid-cooled architectures',
          'Covers both modular high-voltage control box kits and quote-only configured C&I cabinets',
        ],
        relatedProduct: { href: '/products/tness-ci-ess-cabinet', label: 'C&I High Voltage ESS Cabinet' },
        relatedGuide: { href: '/guides/1000v-high-voltage-stackable-ess-architecture', label: '1000V Stackable HV ESS Architecture Guide' },
      },
      {
        name: 'JKESS HV-B6U Slave Battery Box Installation Guide (2026 EN)',
        url: '/downloads/High-Voltage/JKESS-HV-B6U-Slave-Battery-Box-Installation-Guide-2026-EN.pdf',
        updated: '2026-06-01',
        pages: 8,
        sizeLabel: '3.4 MB',
        featured2026: true,
        models: ['HV-B6U', 'BMU-H5-16'],
        description:
          'Illustrated 8-page mechanical & electrical assembly guide for the HV-B6U 16S high-voltage slave enclosure ($390 100A / $420 200A) with BMU-H5-16 active balancer, PET/epoxy insulation placement, and CCS harness testing.',
        highlights: [
          'Covers 23-part exploded BOM, 2 × 8S module frame assembly, epoxy/PET insulation placement, and CCS testing',
          'Mandatory pre-power-on 1,000V megger insulation check and harness lamp-board verification steps',
          'Pairs directly with the official HV-B6U unboxing and installation walkthrough videos',
        ],
        relatedProduct: { href: '/products/high-voltage-kit', label: 'HV-B6U Slave Control Box ($390 / $420)' },
        relatedGuide: { href: '/guides/1000v-high-voltage-stackable-ess-architecture', label: '1000V Stackable HV ESS Architecture Guide' },
      },
      {
        name: 'JKESS HV-BC150 High-Voltage Master Control Box Specification (2026 V1.0)',
        url: '/downloads/High-Voltage/JKESS-HV-BC150-High-Voltage-Control-Box-Specification-2026-V1.0.pdf',
        updated: '2026-08-20',
        pages: 10,
        sizeLabel: '0.4 MB',
        featured2026: true,
        models: ['HV-BC150', 'BCU-B3'],
        description:
          'Official 2026 V1.0 specification for the HV-BC150 100A high-voltage master control box ($1,020): 125A DC breaker, dual 150A main contactors, 40A pre-charge contactor with 50 Ω resistor, 160A HV fuse, 100A ±0.2% shunt, and BCU-B3.',
        highlights: [
          'Model: HV-BC150 ($1,020) — 100A class master box with BCU-B3 controller & 150W DC/DC PSU',
          'Protection: 125A DC circuit breaker + dual 150A anode/cathode contactors + 160A HV fuse',
          'Pre-charge: 40A pre-charge contactor + 50 Ω limiting resistor; 100A (±0.2%) shunt detection',
        ],
        relatedProduct: { href: '/products/high-voltage-kit', label: 'HV-BC150 100A Master Control Box ($1,020)' },
        relatedGuide: { href: '/guides/bcu-vs-bmu', label: 'BCU vs BMU High-Voltage Architecture' },
      },
      {
        name: 'JKESS HV-BC250 High-Voltage Master Control Box Specification (2026 V1.0)',
        url: '/downloads/High-Voltage/JKESS-HV-BC250-High-Voltage-Control-Box-Specification-2026-V1.0.pdf',
        updated: '2026-08-20',
        pages: 11,
        sizeLabel: '0.4 MB',
        featured2026: true,
        models: ['HV-BC250', 'BCU-B3'],
        description:
          'Official 2026 V1.0 specification for the HV-BC250 200A high-voltage master control box ($1,180): 250A DC breaker, dual 250A main contactors, 40A pre-charge contactor with 50 Ω resistor, 250A HV fuse, 200A ±0.2% shunt, and BCU-B3.',
        highlights: [
          'Model: HV-BC250 ($1,180) — 200A class master box with BCU-B3 controller for 100kW–125kW C&I racks',
          'Protection: 250A DC circuit breaker + dual 250A main contactors + 250A HV fuse',
          'Interfaces: Dual CAN (PCS/EMS), RS485, isoSPI daisy-chain to HV-B6U slaves, 4.3" touchscreen',
        ],
        relatedProduct: { href: '/products/high-voltage-kit', label: 'HV-BC250 200A Master Control Box ($1,180)' },
        relatedGuide: { href: '/guides/1000v-high-voltage-stackable-ess-architecture', label: '1000V Stackable HV ESS Architecture Guide' },
      },
      {
        name: 'JKESS BMU-H5-16 Active Balance Slave Unit Specification (2026 V3.0)',
        url: '/downloads/High-Voltage/JKESS-BMU-H5-16-Active-Slave-Unit-Specification-2026-V3.0.pdf',
        updated: '2026-04-20',
        pages: 12,
        sizeLabel: '0.4 MB',
        featured2026: true,
        models: ['BMU-H5-16', 'HV-B6U'],
        description:
          'Official 2026 V3.0 specification for the BMU-H5-16 16-series active balancing slave unit inside HV-B6U: ±5.0 mV cell accuracy, 2A bidirectional active balancing, 8 NTC channels, 3000V AC withstand isolation, and isoSPI daisy-chain.',
        highlights: [
          'Model: BMU-H5-16 — 16S voltage sampling (±5.0 mV) + 8-channel temperature sensing (-40°C to +125°C)',
          'Active Balancing: Up to 2A bidirectional active equalization per module; DC 24V supply (17–32V)',
          'Isolation & EMC: 3000V AC / DC5370V withstand, ±15 kV air / ±8 kV contact ESD protection',
        ],
        relatedProduct: { href: '/products/high-voltage-kit', label: 'High Voltage BMS Control Kit' },
        relatedGuide: { href: '/guides/bcu-vs-bmu', label: 'BCU vs BMU High-Voltage Architecture' },
      },
      { name: 'BCU-B3 Energy Storage Controller Specification', url: '/downloads/High-Voltage/BCU-B3-Energy-Storage-Controller-Specification.docx', description: 'Master BCU controller specification for high-voltage ESS BMS architecture.' },
      { name: 'EMS-E2 Energy Management Unit Specification', url: '/downloads/High-Voltage/EMS-E2-Energy-Management-Unit-Specification.pdf', description: 'Peak shaving EMS and energy management unit document for C&I ESS monitoring and control integration.' },
      { name: 'HV-B6U Slave Control Box Specification V1.0 (2026.06.01)', url: '/downloads/High-Voltage/HV-B6U-Slave-Control-Box-Specification-V1.0-20260601.docx', updated: '2026-06-01', description: 'BMU slave control box specification for high-voltage battery rack sampling, monitoring, and ESS BMS architecture.' },
      { name: 'HV-BC250 Specification (2026.05.20)', url: '/downloads/High-Voltage/HV-BC250-Specification-20260520.pdf', updated: '2026-05-20', description: 'High-voltage BMS controller specification for 250A-class commercial ESS control applications.' },
    ],
  },
  {
    label: 'Balancing Capacitors',
    description: 'Active balancing and capacitor manuals for battery maintenance and balancing projects.',
    audience: 'Balancing hardware selection',
    files: [
      { name: 'EK-24S10EB Balancing Capacitor Manual V1.2.1', url: '/downloads/Balancing-Capacitors/EK-24S10EB-Balancing-Capacitor-Manual-V1.2.1.pdf' },
      { name: 'EK-24S15EB Balancing Capacitor Manual V1.61', url: '/downloads/Balancing-Capacitors/EK-24S15EB-Balancing-Capacitor-Manual-V1.61.pdf' },
      { name: 'EK-24S4EB Balancing Capacitor Manual V1.0', url: '/downloads/Balancing-Capacitors/EK-24S4EB-Balancing-Capacitor-Manual-V1.0.pdf' },
      { name: 'EK-24S8EB Balancing Capacitor Manual V1.2.1', url: '/downloads/Balancing-Capacitors/EK-24S8EB-Balancing-Capacitor-Manual-V1.2.1.pdf' },
      { name: 'NEEY Smart Active Balancer Specification', url: '/downloads/Balancing-Capacitors/NEEY-Smart-Active-Balancer-Specification.pdf' },
      { name: 'Capacitor Manual', url: '/downloads/Balancing-Capacitors/Capacitor-Manual.pdf' },
    ],
  },
  {
    label: 'Accessory Manuals',
    description: 'Display, communication, alarm, and accessory manuals for system integration support.',
    audience: 'Installers and integrators',
    files: [
      { name: '3.2-Inch Display Manual V1.0', url: '/downloads/Accessory-Manuals/3.2-Inch-Display-Manual-V1.0.pdf' },
      { name: '4.3-Inch Display DW Manual V1.1', url: '/downloads/Accessory-Manuals/4.3-Inch-Display-DW-Manual-V1.1.pdf' },
      { name: '4.3-Inch Display ZX Manual V2.0 (2024.04.09)', url: '/downloads/Accessory-Manuals/4.3-Inch-Display-ZX-Manual-V2.0-20240409.pdf' },
      { name: 'JK-BLMK-5A V3.0 Battery Parallel Module Manual', url: '/downloads/Accessory-Manuals/JK-BLMK-5A-V3.0-Battery-Parallel-Module-Manual.pdf' },
      { name: 'JK-QB2A8S-20P Active Balancer Protection Board Manual V17.0.2', url: '/downloads/Accessory-Manuals/JK-QB2A8S-20P-Active-Balancer-Protection-Board-Manual-V17.0.2.pdf' },
      { name: 'LCD-2.0-LY Display Manual V1.1', url: '/downloads/Accessory-Manuals/LCD-2.0-LY-Display-Manual-V1.1.pdf' },
      { name: 'MK-30V-P2.5FDS Product Specification', url: '/downloads/Accessory-Manuals/MK-30V-P2.5FDS-Product-Specification.pdf' },
      { name: 'P-Link-CR Communication Interface Board Manual V1.0', url: '/downloads/Accessory-Manuals/P-Link-CR-Communication-Interface-Board-Manual-V1.0.pdf' },
      { name: 'USB-TTL Isolation Module Manual', url: '/downloads/Accessory-Manuals/USB-TTL-Isolation-Module-Manual.pdf' },
      { name: 'Smart Positioning Terminal ZX03 Zhixun Specification', url: '/downloads/Accessory-Manuals/Smart-Positioning-Terminal-ZX03-Zhixun-Specification.pdf' },
      { name: 'Voice Alarm Manual V1.0', url: '/downloads/Accessory-Manuals/Voice-Alarm-Manual-V1.0.pdf' },
    ],
  },
]

export const downloadCategories = allDownloadCategories.filter((category) => !category.hidden)

export const downloadFiles = downloadCategories.flatMap((category) =>
  category.files.map((file) => ({
    ...file,
    category: category.label,
  }))
)

export const featured2026Downloads = downloadFiles.filter((file) => file.featured2026)

export function getDownloadFileType(url: string) {
  return url.split('.').pop()?.toUpperCase() || 'FILE'
}

export function getDownloadFileVersion(name: string) {
  const version = name.match(/\bV\d+(?:\.\d+){0,3}\b/i)?.[0]
  if (version) return version.toUpperCase()
  const dottedDate = name.match(/\b20\d{2}\.\d{2}\.\d{2}\b/)?.[0]
  if (dottedDate) return dottedDate
  if (/\b2026\b/.test(name)) return '2026 EN'
  return 'Current'
}
