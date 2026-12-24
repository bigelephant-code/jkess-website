export type TechnicalGuideTable = {
  caption: string
  headers: string[]
  rows: string[][]
}

export type TechnicalGuideSection = {
  title: string
  paragraphs: string[]
  bullets?: string[]
  table?: TechnicalGuideTable
}

export type TechnicalGuideHowTo = {
  name: string
  description: string
  totalTime?: string
  steps: Array<{ name: string; text: string }>
}

export type TechnicalGuideFaq = {
  question: string
  answer: string
}

export type TechnicalGuide = {
  slug: string
  eyebrow: string
  title: string
  /**
   * Short title used for the SERP/meta title only. The on-page H1 keeps the
   * longer descriptive `title`. Google truncates around 60 characters, and the
   * full title plus the brand suffix runs well past that on every guide.
   */
  seoTitle: string
  description: string
  image: string
  summary: string
  datePublished: string
  dateModified: string
  sections: TechnicalGuideSection[]
  takeaways: string[]
  /** Answers the question-form queries these guides already rank for. */
  faqs: TechnicalGuideFaq[]
  howTo?: TechnicalGuideHowTo
  videoIds?: string[]
  relatedProducts: string[]
  relatedLinks: Array<{ href: string; label: string }>
}

export const technicalGuides: TechnicalGuide[] = [
  {
    slug: 'bcu-vs-bmu',
    eyebrow: 'High-voltage BMS architecture',
    title: 'BCU vs BMU: Roles in a High-Voltage Battery Management System',
    seoTitle: 'BCU vs BMU Battery Guide: High-Voltage BMS Roles',
    description:
      'Learn what a BMU battery monitoring unit does vs a BCU master controller in high-voltage BMS racks, plus sizing, CAN/RS485 interfaces, and JKESS HV kits.',
    image: '/images/hv-kit/1.jpg',
    datePublished: '2026-06-29',
    dateModified: '2026-12-25',
    summary:
      'A high-voltage BMS normally divides control between a rack-level master and module-level slave boards. The BCU coordinates the battery rack, while BMUs collect individual cell data and perform module-level functions. The exact quantities and interfaces depend on the pack topology.',
    sections: [
      {
        title: 'What a BCU does',
        paragraphs: [
          'The battery control unit is the rack-level master. It receives cell and temperature information from BMUs, evaluates rack operating state, coordinates contactors and pre-charge logic, and communicates with the PCS, EMS, or supervisory controller.',
          'Depending on the architecture, the BCU can also process total voltage, current, insulation status, interlock state, alarms, state-of-charge estimates, and charge or discharge power limits.',
        ],
      },
      {
        title: 'What a BMU does',
        paragraphs: [
          'A battery monitoring unit is installed at module or cell-group level. It measures individual cell voltages and temperature channels, reports them to the master, and supports balancing when the selected hardware provides that function.',
          'One BMU does not automatically cover an entire rack. Required BMU quantity follows the number of series cells, module arrangement, channel count, and isolation and communication architecture.',
        ],
      },
      {
        title: 'Why the distinction matters during purchasing',
        paragraphs: [
          'A product option labelled “master” or “slave” is one control box, not a complete high-voltage battery system. A functioning rack normally needs the correct combination of BCU, BMUs, sensors, contactors, protection devices, harnesses, PCS or inverter interfaces, and commissioned firmware.',
        ],
        bullets: [
          'Provide the total cell count, module count, rack voltage, continuous current, and peak current.',
          'Provide the PCS and EMS model together with CAN or RS485 protocol documents.',
          'Define contactor, pre-charge, insulation-monitoring, emergency-stop, and interlock requirements.',
          'Confirm whether active balancing, remote monitoring, data logging, and OTA support are required.',
        ],
      },
      {
        title: 'Typical communication path',
        paragraphs: [
          'BMUs usually communicate upstream to the BCU through an isolated daisy-chain or field bus. The BCU then exchanges operating limits, measurements, status, and alarms with the PCS or EMS. Physical connectors alone do not prove interoperability; signal definitions, message identifiers, timing, scaling, state logic, firmware, and wiring must all match.',
        ],
      },
    ],
    takeaways: [
      'BCU means rack-level master control; BMU means module-level cell monitoring.',
      'The number of BMUs depends on cell and module topology, not simply rack power.',
      'A master or slave control box is not a complete battery pack.',
      'PCS and EMS compatibility must be verified from protocol documents and commissioning requirements.',
    ],
    faqs: [
      {
        question: 'What does BMU stand for?',
        answer:
          'BMU stands for battery monitoring unit. It is the module-level board in a battery management system that measures individual cell voltages and temperatures and reports them to the rack-level master controller.',
      },
      {
        question: 'What is a BMU in a battery system?',
        answer:
          'A BMU is installed at module or cell-group level. It collects cell voltage and temperature data, forwards the measurements upstream to the BCU, and supports cell balancing when the selected hardware provides that function. It does not control the rack on its own.',
      },
      {
        question: 'What is the difference between a BCU and a BMU?',
        answer:
          'The BCU is the rack-level master: it evaluates rack state, coordinates contactors and pre-charge logic, and communicates with the PCS or EMS. The BMU is the module-level slave that measures cells and reports to the BCU. One rack normally has one BCU and several BMUs.',
      },
      {
        question: 'How many BMUs does a battery rack need?',
        answer:
          'The quantity follows the number of series cells, the module arrangement, the voltage and temperature channel count of the selected BMU, and the isolation and communication architecture. It is not derived from rack power alone, so the cell and module topology must be confirmed before selection.',
      },
      {
        question: 'Is a BMU the same as a BMS?',
        answer:
          'No. BMS describes the complete battery management system. A BMU is one component inside it. A functioning high-voltage system normally needs the correct combination of BCU, BMUs, sensors, contactors, protection devices, harnesses, and commissioned firmware.',
      },
    ],
    relatedProducts: ['high-voltage-kit', 'tness-ci-ess-cabinet'],
    relatedLinks: [
      { href: '/high-voltage-bms', label: 'High-voltage BMS selection guide' },
      { href: '/high-voltage-bms/100a', label: '100A high-voltage BMS option' },
      { href: '/high-voltage-bms/200a', label: '200A high-voltage BMS option' },
    ],
  },
  {
    slug: 'can-vs-rs485-battery-communication',
    eyebrow: 'Battery communication guide',
    title: 'CAN vs RS485 for Battery, Inverter, PCS, and EMS Communication',
    seoTitle: 'CAN vs RS485: Which to Use for Battery Communication',
    description:
      'The practical difference between CAN and RS485 for battery communication: topology, protocol compatibility, wiring, termination, and commissioning checks.',
    image: '/images/hv-kit/3.jpg',
    datePublished: '2026-06-29',
    dateModified: '2026-08-10',
    summary:
      'CAN and RS485 describe physical and data-link communication methods, but neither name defines the application protocol. Two devices can both have CAN or RS485 ports and still be incompatible if message formats, addresses, timing, scaling, or state logic differ.',
    sections: [
      {
        title: 'CAN in battery systems',
        paragraphs: [
          'CAN is widely used for deterministic communication between a BMS and inverter, PCS, vehicle controller, or EMS gateway. It supports multi-node networks, message identifiers, error detection, arbitration, and robust operation in electrically noisy environments.',
          'Compatibility requires more than matching CAN connectors. Both devices must use the same baud rate, identifier format, message definitions, update intervals, scaling, byte order, and operating-state sequence.',
        ],
      },
      {
        title: 'RS485 in battery systems',
        paragraphs: [
          'RS485 is a differential physical layer often paired with Modbus RTU or a manufacturer-specific protocol. It is commonly used for monitoring, configuration, daisy-chained equipment, meters, and EMS integration.',
          'The installer must confirm node addresses, master and slave roles, baud rate, parity, stop bits, register map, cable topology, termination, and grounding strategy.',
        ],
      },
      {
        title: 'Which one should a project use?',
        paragraphs: [
          'Use the interface and protocol officially supported by both devices. A project should not choose CAN or RS485 only from theoretical speed or cable length. The available protocol, required control functions, network topology, commissioning tools, service capability, and existing system architecture are usually more important.',
        ],
        bullets: [
          'Obtain the exact inverter, PCS, EMS, and BMS model numbers.',
          'Request protocol documents or a verified compatibility statement for the firmware versions involved.',
          'Confirm cable pinout, shield connection, termination resistance, and maximum network length.',
          'Test charge and discharge limits, alarms, contactor state, state of charge, and fault recovery during commissioning.',
        ],
      },
      {
        title: 'Common causes of communication failure',
        paragraphs: [
          'Frequent causes include swapped differential wires, missing termination, duplicated addresses, wrong baud rate, incorrect pinout, unsupported firmware, incompatible message maps, and equipment that expects a different master-slave relationship.',
        ],
      },
    ],
    takeaways: [
      'CAN or RS485 support alone does not confirm device compatibility.',
      'Protocol documents, firmware, cable pinout, and commissioning tests are required.',
      'CAN is often used for real-time BMS-to-inverter control; RS485 is common for monitoring and Modbus-style networks.',
      'Use the interface officially supported by the complete system rather than selecting from a generic comparison.',
    ],
    faqs: [
      {
        question: 'What is the difference between CAN and RS485?',
        answer:
          'RS485 defines a differential physical layer, usually paired with Modbus RTU or a manufacturer protocol. CAN defines both a physical and data-link layer with message identifiers, arbitration, and error detection. Neither name specifies the application protocol, so two devices can share an interface and still be incompatible.',
      },
      {
        question: 'Should a battery use CAN or RS485 to talk to an inverter?',
        answer:
          'Use the interface and protocol officially supported by both devices for the firmware versions involved. CAN is common for real-time BMS-to-inverter control; RS485 is common for monitoring, meters, and Modbus-style networks. Theoretical speed or cable length should not drive the decision.',
      },
      {
        question: 'Can a CAN device communicate with an RS485 device?',
        answer:
          'Not directly. They are different electrical layers and require a gateway or a device with both interfaces. Even then, the application protocol, register or message map, scaling, and state logic must be translated correctly.',
      },
      {
        question: 'Why is my BMS not communicating with the inverter?',
        answer:
          'Frequent causes are swapped differential wires, missing termination resistance, duplicated node addresses, wrong baud rate, incorrect cable pinout, unsupported firmware, incompatible message maps, and equipment that expects a different master-slave relationship.',
      },
    ],
    relatedProducts: ['battery-kit', '6u-battery-kit', 'high-voltage-kit'],
    relatedLinks: [
      { href: '/guides/how-to-match-bms-with-inverter', label: 'How to match a BMS with an inverter' },
      { href: '/high-voltage-bms', label: 'High-voltage BMS hardware' },
      { href: '/battery-enclosures', label: 'Low-voltage battery enclosure selection' },
    ],
  },
  {
    slug: '280ah-vs-314ah-lifepo4-cells',
    eyebrow: 'LiFePO4 cell selection',
    title: '280Ah vs 314Ah LiFePO4 Cells for Battery Enclosure Projects',
    seoTitle: '280Ah vs 314Ah LiFePO4 Cells: How to Choose',
    description:
      'How 280Ah and 314Ah LiFePO4 cells differ in nominal energy, dimensions, terminals, current, compression, and thermal design.',
    image: '/images/battery-kit-system.webp',
    datePublished: '2026-06-29',
    dateModified: '2026-08-10',
    summary:
      'A higher amp-hour rating can increase nominal energy, but capacity alone does not confirm that a cell fits an enclosure or suits a battery design. Mechanical dimensions, terminal layout, current limits, compression, thermal behaviour, quality documentation, and the completed BMS and inverter design must also be checked.',
    sections: [
      {
        title: 'Nominal energy difference',
        paragraphs: [
          'For the same series count and nominal cell voltage, a 314Ah cell provides more nominal energy than a 280Ah cell. The completed battery’s usable AC energy will still be lower than the nominal calculation because of operating limits, reserve state of charge, conversion losses, temperature, auxiliary loads, and ageing allowance.',
        ],
      },
      {
        title: 'Mechanical compatibility comes first',
        paragraphs: [
          'Cells with similar capacity labels can differ in width, depth, height, terminal spacing, terminal type, vent location, case construction, and recommended compression. An enclosure should be confirmed from an official dimensional drawing and the exact cell model rather than a generic “280Ah” or “314Ah” description.',
        ],
        bullets: [
          'Compare cell width, height, depth, terminal position, and insulation clearances.',
          'Confirm busbar geometry, torque requirements, compression method, and expansion allowance.',
          'Check total assembled weight, floor loading, rack load, and handling method.',
          'Confirm temperature-sensor placement, airflow, and service access.',
        ],
      },
      {
        title: 'Electrical and lifecycle review',
        paragraphs: [
          'The cell datasheet should be reviewed for continuous and peak charge and discharge current, voltage limits, temperature limits, recommended state-of-charge window, cycle-life test conditions, and storage requirements. A higher capacity value does not automatically mean higher power capability or longer life under every duty cycle.',
        ],
      },
      {
        title: 'Information to send before ordering an enclosure',
        paragraphs: [
          'Provide the cell manufacturer and model, official datasheet, dimensional drawing, quantity, series and parallel configuration, BMS model, inverter model, current target, and intended operating environment. JKESS can then confirm whether the enclosure and selected hardware match the project inputs.',
        ],
      },
    ],
    takeaways: [
      '314Ah generally provides more nominal energy than 280Ah at the same voltage and series count.',
      'Capacity does not confirm physical fit or terminal compatibility.',
      'Use the exact cell datasheet and dimensional drawing before ordering an enclosure.',
      'Usable system energy depends on the complete battery, inverter, operating limits, and ageing assumptions.',
    ],
    faqs: [
      {
        question: 'Is a 314Ah cell better than a 280Ah cell?',
        answer:
          'Not automatically. At the same nominal voltage and series count a 314Ah cell provides more nominal energy, but a higher capacity rating does not by itself mean higher power capability, longer life, or a physical fit in an existing enclosure.',
      },
      {
        question: 'Will 314Ah cells fit an enclosure designed for 280Ah cells?',
        answer:
          'Only if the dimensional drawing confirms it. Cells with similar capacity labels can differ in width, depth, height, terminal spacing, terminal type, vent location, and recommended compression. Confirm fit from the exact cell model rather than the capacity label.',
      },
      {
        question: 'How much usable energy does a 314Ah battery actually deliver?',
        answer:
          'Less than the nominal calculation. Usable AC energy is reduced by operating voltage limits, reserve state of charge, conversion losses, temperature, auxiliary loads, and an ageing allowance over the design life.',
      },
    ],
    relatedProducts: ['battery-kit', '6u-battery-kit'],
    relatedLinks: [
      { href: '/battery-enclosures/15kwh-lifepo4', label: '15kWh LiFePO4 enclosure' },
      { href: '/battery-enclosures/16kwh-lifepo4', label: '16kWh LiFePO4 enclosure' },
      { href: '/rack-battery-enclosures', label: '6U rack battery enclosures' },
    ],
  },
  {
    slug: 'how-to-match-bms-with-inverter',
    eyebrow: 'Compatibility checklist',
    title: 'How to Match a Battery BMS With an Inverter or PCS',
    seoTitle: 'How to Match a BMS With an Inverter: Checklist',
    description:
      'A step-by-step checklist for matching a battery BMS to an inverter or PCS: voltage window, current limits, protocol, firmware, and contactor logic.',
    image: '/images/battery-kit-display.webp',
    datePublished: '2026-06-29',
    dateModified: '2026-08-10',
    summary:
      'A BMS and inverter must be compatible electrically and through communication. Matching only the nominal battery voltage or connector type is not enough. The completed system must agree on voltage limits, current limits, protocol, wiring, operating states, alarms, and fault recovery.',
    sections: [
      {
        title: 'Check the electrical operating window',
        paragraphs: [
          'Confirm the inverter or PCS minimum and maximum DC voltage against the battery’s cell count, charge limit, discharge limit, and expected voltage under load. Also compare continuous and peak charge and discharge current with the cells, BMS, contactors, cables, breakers, busbars, and thermal design.',
        ],
      },
      {
        title: 'Check the communication protocol',
        paragraphs: [
          'Confirm whether the equipment uses CAN, RS485, Modbus, or another protocol and obtain the exact protocol version. Match baud rate, identifier or register map, scaling, byte order, update rate, cable pinout, termination, addresses, and master-slave roles.',
        ],
      },
      {
        title: 'Check operating-state logic',
        paragraphs: [
          'The inverter and BMS must agree on charge enable, discharge enable, contactor state, pre-charge sequence, current limits, state of charge, alarms, warnings, shutdown conditions, and restart behaviour. A system can exchange data yet still operate incorrectly if state logic differs.',
        ],
        bullets: [
          'Confirm normal startup and shutdown sequence.',
          'Test low- and high-voltage warnings and protective shutdowns.',
          'Test temperature, current, insulation, and communication-loss responses where applicable.',
          'Verify how the system recovers after a fault and whether manual acknowledgement is required.',
        ],
      },
      {
        title: 'Commission before full-power operation',
        paragraphs: [
          'Begin with controlled settings and verify measurements on both devices. Confirm voltage, current direction, state of charge, charge and discharge limits, alarms, and contactor behaviour before increasing power. Record firmware versions, settings, cable pinout, and protocol files for future service.',
        ],
      },
    ],
    takeaways: [
      'Match DC voltage range and current limits before checking communication.',
      'A shared CAN or RS485 connector does not prove protocol compatibility.',
      'Firmware, message maps, wiring, and state logic must match.',
      'Complete controlled commissioning before full-power operation.',
    ],
    faqs: [
      {
        question: 'How do I know if a BMS is compatible with my inverter?',
        answer:
          'Compare the inverter or PCS DC voltage window against the battery cell count and charge and discharge limits, compare continuous and peak current against the full current path, then confirm the communication protocol from official protocol documents for the exact firmware versions.',
      },
      {
        question: 'Does a matching CAN port mean the BMS and inverter will work together?',
        answer:
          'No. A shared connector does not prove compatibility. Baud rate, identifier or register map, scaling, byte order, update rate, addresses, master-slave roles, and operating-state logic must all agree before the system will run correctly.',
      },
      {
        question: 'What should be tested during commissioning?',
        answer:
          'Start with controlled settings and verify voltage, current direction, state of charge, and charge and discharge limits on both devices. Test low- and high-voltage warnings, protective shutdowns, communication-loss response, and fault recovery before increasing power.',
      },
    ],
    relatedProducts: ['battery-kit', '6u-battery-kit', 'high-voltage-kit'],
    relatedLinks: [
      { href: '/guides/can-vs-rs485-battery-communication', label: 'CAN vs RS485 communication' },
      { href: '/guides/jkess-battery-kit-inverter-can-rs485-setup', label: 'JKESS Inverter CAN & RS485 Setup' },
      { href: '/guides/bcu-vs-bmu', label: 'BCU vs BMU architecture' },
      { href: '/shipping-quote', label: 'Request compatibility review' },
    ],
  },
  {
    slug: 'jklu-jklr-51-2v-lifepo4-kit-cell-fitment-ccs-guide',
    eyebrow: 'JKESS 51.2V Enclosure Engineering',
    title: 'JKLU & JKLR 51.2V LiFePO4 Battery Kit Cell Fitment, Epoxy Insulation & CCS Busbar Guide',
    seoTitle: 'JKLU & JKLR 51.2V LiFePO4 Kit Fitment & CCS Guide',
    description:
      'Compare JKLU010D/015D/020D 6U rack ($280–$599) and JKLR010D/015D/020D wheeled ($300–$599) galvanized steel sheet kits, 280Ah–320Ah cell fitment, epoxy boards, and CCS busbars.',
    image: '/images/battery-kit-hero.webp',
    datePublished: '2026-12-25',
    dateModified: '2026-12-25',
    summary:
      'JKESS low-voltage 51.2V 16S battery enclosure kits are engineered from Galvanized Steel Sheet for standard 173.7 × 71.7 × 207.2 mm prismatic LiFePO4 cells (280Ah, 304Ah, 314Ah, and 320Ah). This engineering reference compares all six JKLU (6U 19-inch rack) and JKLR (wheeled floor-standing) configurations, exact internal FR4 epoxy insulation dimensions, compression guidelines, and flexible copper busbars vs CCS integrated laminated busbar versions. Cells Not Included.',
    sections: [
      {
        title: 'JKLU (6U Rack) vs JKLR (Wheeled) 51.2V 16S Kit Comparison',
        paragraphs: [
          'Every JKLU and JKLR kit is supplied as a Galvanized Steel Sheet enclosure and integration hardware package (Cells Not Included). Buyers choose between two form factors — 19-inch 6U rack-mount (JKLU series) or floor-standing heavy-duty wheeled chassis (JKLR series) — and three electronics tiers: Enclosure Only (015D), Enclosure + 4.3-inch LCD + 200A/2A JK-PB V19 BMS (010D), or the factory-integrated CCS Laminated Busbar edition (020D).',
          'Note the exact pricing distinction between the two chassis families: 6U Rack kits are priced at $280 (JKLU015D Enclosure Only), $499 (JKLU010D Enclosure + LCD + BMS), and $599 (JKLU020D CCS Version), while Wheeled Caster kits are priced at $300 (JKLR015D Enclosure Only), $400 (JKLR010D Enclosure + LCD + BMS), and $599 (JKLR020D CCS Version).',
        ],
        table: {
          caption: 'Official 2026 Mechanical & Electrical Matrix — JKLU (6U Rack) & JKLR (Wheeled) 51.2V 16S Kits (Cells Not Included)',
          headers: ['Model', 'Form Factor & Chassis', 'Included Hardware Tier', 'Direct Price (USD)', 'Compatible Cells (16S)', 'Key Dimensions & Empty Weight'],
          rows: [
            ['JKLU015D', '6U 19" Rack · Galvanized Steel Sheet (1.2/1.5 mm)', 'Enclosure Only + 200A DC Breaker + Epoxy Kit', '$280.00', '280Ah / 304Ah / 314Ah / 320Ah (Cells Not Included)', '715 × 472 × 270 mm (~22.3–25 kg)'],
            ['JKLU010D', '6U 19" Rack · Galvanized Steel Sheet (1.2/1.5 mm)', 'Enclosure + 4.3" LCD + 200A/2A JK-PB V19 BMS', '$499.00', '280Ah / 304Ah / 314Ah / 320Ah (Cells Not Included)', '715 × 472 × 270 mm (~23.8–25 kg)'],
            ['JKLU020D', '6U 19" Rack · Galvanized Steel Sheet (1.2/1.5 mm)', 'Enclosure + 4.3" LCD + JK-PB V19 BMS + CCS Busbar', '$599.00', '280Ah / 304Ah / 314Ah / 320Ah (Cells Not Included)', '735 × 472 × 270 mm (~25.0 kg)'],
            ['JKLR015D', 'Wheeled Floor · Galvanized Steel Sheet (1.2/1.5/2.0 mm)', 'Enclosure Only + 4 GF-60 Casters + 200A Breaker', '$300.00', '280Ah / 304Ah / 314Ah / 320Ah (Cells Not Included)', '835 × 400 × 280 mm (~25–28 kg)'],
            ['JKLR010D', 'Wheeled Floor · Galvanized Steel Sheet (1.2/1.5/2.0 mm)', 'Enclosure + 4.3" LCD + 200A/2A JK-PB V19 BMS', '$400.00', '280Ah / 304Ah / 314Ah / 320Ah (Cells Not Included)', '835 × 400 × 280 mm (~27–28 kg)'],
            ['JKLR020D', 'Wheeled Floor · Galvanized Steel Sheet (1.2/1.5/2.0 mm)', 'Enclosure + 4.3" LCD + JK-PB V19 BMS + CCS Busbar', '$599.00', '280Ah / 304Ah / 314Ah / 320Ah (Cells Not Included)', '845 × 400 × 280 mm (~27.7–29 kg)'],
          ],
        },
      },
      {
        title: '173.7 × 71.7 × 207.2 mm Prismatic Cell Fitment & Compression Guidance',
        paragraphs: [
          'All six JKLU and JKLR enclosures are dimensioned around the industry-standard 173.7 × 71.7 × 207.2 mm prismatic LiFePO4 cell envelope shared by EVE LF280K, MB30 (304Ah), MB31 (314Ah), and REPT / Hithium / Cornex 280Ah–320Ah cells. In a 16S1P string, 16 cells yield a nominal 51.2V pack with 14.34 kWh (280Ah), 15.56 kWh (304Ah), 16.08 kWh (314Ah), or 16.38 kWh (320Ah) nominal DC energy.',
          'Before ordering or assembling, confirm your cell stud type (M6 laser-welded dual-hole or single-hole studs), terminal pitch, and cell thickness tolerance. Prismatic LiFePO4 cells expand slightly over cycle life; JKESS kits include galvanized steel clamping bars (1.5 mm) and compartment partitions (1.5 mm) that keep cells uniformly restrained without crushing the blue PET cell wrap or straining busbar studs.',
        ],
        bullets: [
          'Always place an inter-cell FR4 epoxy insulation sheet between every adjacent aluminum cell case to maintain galvanic isolation if a PET sleeve scuffs.',
          'Tighten the M5 clamping-bar fasteners evenly from center outward so cell faces sit flush without bowing the 1.5 mm partition plates.',
          'Use calibrated torque wrenches on M6 terminal nuts (typically 4–6 N·m depending on cell manufacturer spec) and never lever against the aluminum terminal posts.',
          'Galvanized Steel Sheet panels (1.2 mm housing, 1.5 mm structural partitions/clamping bars, 2.0 mm wheeled base plate) provide higher puncture resistance and fire-containment rigidity than aluminum alloy housings.',
        ],
      },
      {
        title: 'Internal FR4 Epoxy Insulation Board Dimensions (JKLU / JKLR)',
        paragraphs: [
          'Proper electrical insulation between prismatic aluminum cell cases and the grounded Galvanized Steel Sheet enclosure is mandatory for safe 51.2V operation. The table below documents the standard factory FR4 epoxy insulation board dimensions used inside JKESS low-voltage 16S kits for field verification or replacement cutting.',
        ],
        table: {
          caption: 'Standard Internal FR4 / Epoxy Insulation Board Dimensions for JKESS 51.2V 16S Kits',
          headers: ['Insulation Board Position', 'Standard Dimensions (L × W × Thickness)', 'Typical Qty / Kit', 'Engineering Purpose'],
          rows: [
            ['Inter-Cell Epoxy Board (电芯环氧板)', '172 × 204 × 0.5 mm', '14 pcs', 'Galvanic isolation between adjacent 173.7 × 207.2 mm prismatic cell faces'],
            ['Back / Bottom Plate Epoxy Board (背板/底板环氧板)', '360 × 590 × 1.0 mm (JKLR) / 400 × 700 × 1.0 mm (6U)', '1 pc', 'Primary 1.0 mm floor barrier between cell bases and galvanized steel bottom plate'],
            ['Side Panel Epoxy Board (侧板环氧板)', '205 × 582 × 0.5 mm (205 × 580 × 0.5 mm spec)', '3 pcs', 'Continuous dielectric liner along left, right, and center cell-bay walls'],
            ['Upper / Lower Partition Epoxy Board (隔板环氧板)', '352 × 205 × 1.0 mm (205 × 350 × 1.0 mm spec)', '2 pcs', 'Rigid 1.0 mm insulation separating cell bays from BMS & breaker compartment'],
            ['Clamping Bar Epoxy Board (压条环氧板)', '615 × 50 × 1.0 mm (49 × 615 × 1.0 mm spec)', '2 pcs', 'Insulates the 1.5 mm steel compression bars from cell edges and tops'],
          ],
        },
      },
      {
        title: 'Flexible Copper Busbar (010D) vs CCS Integrated Laminated Busbar (020D)',
        paragraphs: [
          'Installers assembling a single residential pack often start with JKLR010D ($400) or JKLU010D ($499), which ship with discrete flexible busbars and a 16-wire balance/voltage-sensing harness plus separate NTC probes. For installers building multiple packs, commercial racks, or seeking factory-grade neatness, JKLU020D ($599) and JKLR020D ($599) replace loose balance wires with a rigid CCS (Cell Contacting System) integrated laminated busbar assembly.',
          'Per the 2026 JKLU020D and JKLR020D specifications, the CCS module integrates voltage acquisition traces, overcurrent fusing isolation, pre-positioned NTC temperature sensors, insulation carrier, and busbar interconnects into a single snap-in plate. This cuts pack wiring time dramatically, removes ring-terminal crimping errors, prevents loose NTC tape drift, and lowers top-of-cell height clearance.',
        ],
        table: {
          caption: 'Engineering Comparison: Standard Flexible Busbar (010D) vs CCS Integrated Laminated Busbar (020D)',
          headers: ['Criterion', 'Standard Kit (JKLR010D $400 / JKLU010D $499)', 'CCS Kit (JKLR020D $599 / JKLU020D $599)'],
          rows: [
            ['Voltage Sense Wiring', '17 discrete balance leads routed and crimped/bolted manually', 'Integrated FPC/PCB traces built directly into the CCS carrier'],
            ['NTC Thermal Sensing', 'Loose NTC beads taped to cell tops or sides during assembly', 'Pre-integrated NTC thermistors positioned precisely at cell tabs/surfaces'],
            ['Short-Circuit / Fusing Safety', 'Relies on external harness routing and careful zip-tie dressing', 'Integrated trace fusing isolates single-string sense faults'],
            ['Assembly Time & Error Risk', '~60–90 min wiring & continuity verification per 16S pack', '~20–30 min bolt-down/snap-fit with near-zero pin-order mistakes'],
            ['Best Fit Use Case', 'Custom cell stud layouts or budget-first single-unit builds', 'Repeat installer builds, clean commercial racks & high-reliability ESS'],
          ],
        },
      },
    ],
    takeaways: [
      'All JKLU and JKLR enclosures use Galvanized Steel Sheet (never aluminum alloy) and ship without battery cells (Cells Not Included).',
      '6U Rack pricing is $280 / $499 / $599 (JKLU015D / 010D / 020D); Wheeled pricing is $300 / $400 / $599 (JKLR015D / 010D / 020D).',
      'Designed around standard 173.7 × 71.7 × 207.2 mm 280Ah–320Ah LiFePO4 cells with full 0.5 mm and 1.0 mm FR4 epoxy board isolation.',
      'CCS versions (JKLU020D / JKLR020D) eliminate discrete balance-lead crimping and lock NTC sensors to fixed measurement points.',
    ],
    faqs: [
      {
        question: 'Are LiFePO4 battery cells included in JKLU010D, JKLU020D, JKLR010D, or JKLR020D?',
        answer:
          'No. All JKLU and JKLR listings are sheet-metal enclosure and BMS/CCS hardware kits only (Cells Not Included). You source 16 matched 3.2V 280Ah, 304Ah, 314Ah, or 320Ah prismatic LiFePO4 cells separately.',
      },
      {
        question: 'Why does JKLU010D cost $499 while JKLR010D costs $400?',
        answer:
          'JKLU010D is the 19-inch 6U rack-mount sheet-metal assembly with rack mounting lugs, dual recessed/folding handles, 4.3-inch LCD, and 200A JK-PB V19 BMS ($499), whereas JKLR010D is the floor-standing caster enclosure with LCD and BMS ($400). Both CCS laminated busbar editions (JKLU020D and JKLR020D) are $599.',
      },
      {
        question: 'What enclosure material do JKLU and JKLR kits use?',
        answer:
          'All JKLU and JKLR cabinets are fabricated from powder-coated Galvanized Steel Sheet (1.2 mm outer panels, 1.5 mm internal partitions and clamping bars, and 2.0 mm bottom plate on the wheeled chassis) for structural rigidity and safety.',
      },
      {
        question: 'Do 314Ah EVE MB31 cells fit both JKLU and JKLR kits?',
        answer:
          'Yes. Standard 314Ah prismatic LFP cells matching the 173.7 × 71.7 × 207.2 mm envelope fit both the 6U (JKLU) and wheeled (JKLR) enclosures. For CCS (020D) kits, confirm your exact cell terminal pitch and dual-hole M6 stud orientation before ordering.',
      },
    ],
    relatedProducts: ['battery-kit', '6u-battery-kit'],
    relatedLinks: [
      { href: '/products/battery-kit', label: 'Order Wheeled Kit (JKLR015D / 010D / 020D)' },
      { href: '/products/6u-battery-kit', label: 'Order 6U Rack Kit (JKLU015D / 010D / 020D)' },
      { href: '/guides/jkess-battery-kit-inverter-can-rs485-setup', label: 'Inverter CAN (Pin 4/5) & RS485 Setup' },
      { href: '/battery-box-manual', label: 'JKESS Battery Box Manual Hub' },
      { href: '/downloads', label: 'Download 2026 JKLU / JKLR PDF Datasheets' },
    ],
  },
  {
    slug: 'jkess-battery-kit-inverter-can-rs485-setup',
    eyebrow: 'JK-PB V19 Inverter Commissioning',
    title: 'JKESS 51.2V Battery Kit Inverter CAN & RS485 Setup Guide (Victron, Deye, Growatt, Solis, Luxpower, GoodWe)',
    seoTitle: 'JKESS JK-PB V19 Inverter CAN Pinout & DIP Switch Setup',
    description:
      'Step-by-step CAN/RS485 setup for JKESS 51.2V kits with JK-PB V19 BMS: verified RJ45 Pin 4 CANH / Pin 5 CANL pinout, inverter protocol codes, 16-pack DIP addressing & FAQ.',
    image: '/images/battery-kit-display.webp',
    datePublished: '2026-12-25',
    dateModified: '2026-12-25',
    videoIds: ['bms-app-log-export-guide'],
    summary:
      'JKESS JKLR010D, JKLR020D, JKLU010D, and JKLU020D kits integrate the JK-PB V19 Inverter BMS and front RJ45 communication panel. Closed-loop communication with Victron Energy (VE.Can 500 kbps), Deye, Growatt, Solis, Luxpower, and GoodWe requires three verified settings: exact RJ45 CAN pinout (Pin 4 = CANH, Pin 5 = CANL), matching CAN protocol code in the JK BMS app or 4.3-inch LCD, and proper Master/Slave DIP addressing across parallel packs.',
    sections: [
      {
        title: 'Verified JK-PB V19 Front Panel RJ45 Pinout (CAN, RS485-1, RS485-2)',
        paragraphs: [
          'Per the verified JK-PB V19.0.3 hardware specification, the JKESS front communication interface board separates inverter CAN, inverter RS485-1, and battery-to-battery parallel RS485-2 onto dedicated RJ45 ports. Always verify pin numbering with the RJ45 clip facing down (Pin 1 on the left, Pin 8 on the right) before plugging in any inverter patch cord.',
          'CRITICAL PINOUT RULE: On the JK-PB V19 CAN port, Pin 4 is CANH, Pin 5 is CANL, and Pin 7 is GND (Pins 1, 2, 3, 6, and 8 are NC). A standard straight-through Ethernet cable works directly with Deye, Growatt, Solis, Luxpower, and GoodWe BMS CAN ports that also use Pin 4 CANH / Pin 5 CANL. For Victron Energy GX / Cerbo GX VE.Can ports (which place CANH on Pin 7 and CANL on Pin 8), use a Victron VE.Can to CAN-bus BMS Type A cable (or a custom RJ45 crossover mapping BMS Pin 4 → GX Pin 7, BMS Pin 5 → GX Pin 8, and GND → Pin 3/6) plus a VE.Can terminator in the open GX port.',
        ],
        table: {
          caption: 'Verified JK-PB V19.0.3 RJ45 Communication Port Pinout & Inverter Cable Mapping',
          headers: ['RJ45 Pin', 'CAN Port (To Inverter)', 'RS485-1 Port (To Inverter / PC)', 'RS485-2 Ports (Pack-to-Pack Parallel)', 'Inverter Cable Note'],
          rows: [
            ['Pin 1', 'NC', 'RS485-B1', 'RS485-B2', 'Do not connect to CAN inverters'],
            ['Pin 2', 'NC', 'RS485-A1', 'RS485-A2', 'Paired with Pin 1 on RS485 bus'],
            ['Pin 3', 'NC', 'GND', 'GND', 'Signal ground for RS485'],
            ['Pin 4', 'CANH (Primary)', 'NC', 'NC', 'Matches Deye / Growatt / Solis / Luxpower / GoodWe CANH; maps to Victron VE.Can Pin 7'],
            ['Pin 5', 'CANL (Primary)', 'NC', 'NC', 'Matches Deye / Growatt / Solis / Luxpower / GoodWe CANL; maps to Victron VE.Can Pin 8'],
            ['Pin 6', 'NC', 'GND', 'GND', 'Signal ground for RS485'],
            ['Pin 7', 'GND', 'RS485-A1', 'RS485-A2', 'CAN ground reference (also maps to Victron VE.Can GND via Type A cable)'],
            ['Pin 8', 'NC', 'RS485-B1', 'RS485-B2', 'Paired with Pin 7 on RS485 bus'],
          ],
        },
      },
      {
        title: 'JK-PB V19 Inverter CAN Protocol Selection Codes',
        paragraphs: [
          'Connect to Pack 0 (Master) using the JK BMS mobile app (Bluetooth) or the 4.3-inch front LCD, navigate to Settings → Control / Communication Protocol → CAN Protocol, and select the matching inverter profile from the factory V19 protocol table below. Save settings and reboot the BMS or re-enable CAN communication so the inverter receives the initial heartbeat frames.',
        ],
        table: {
          caption: 'Official JK-PB V19 CAN Protocol Codes for Hybrid Inverters (500 kbps unless noted)',
          headers: ['Inverter Brand', 'JK BMS CAN Protocol Code', 'Recommended Inverter BMS Setting', 'Cable Type to JK-PB V19 CAN (Pin 4 CANH / Pin 5 CANL)'],
          rows: [
            ['Victron Energy (Cerbo GX / Ekrano)', '004 — Victron CAN (I_20170717, 500 kbps)', 'VE.Can port set to "CAN-bus BMS (500 kbit/s)" + DVCC ON', 'Victron VE.Can BMS Type A cable (Pin 4→7, Pin 5→8) + GX terminator'],
            ['Deye / Sunsynk Hybrid', '001 — Deye LV ESS CAN V1.0 (or 002 Pylontech)', 'Battery Setting → Lithium → Mode 00 (CAN)', 'Standard straight-through T568B Cat5e/Cat6 patch cable (Pin 4/5)'],
            ['Growatt (SPF / SPH / MIN)', '003 — Growatt LV CAN REV05', 'Battery Type → Lithium → Protocol L51 / L52 (model dependent)', 'Straight-through Pin 4 CANH / Pin 5 CANL (verify SPF vs SPH pinout)'],
            ['Solis Hybrid (S5 / S6 / RHI)', '002 — Pylontech LV CAN V1.2', 'Battery Select → PYLON LV / User-Defined CAN', 'Standard straight-through Pin 4 CANH / Pin 5 CANL patch cable'],
            ['Luxpower (LXP / SNA / EG4)', '002 — Pylontech LV CAN V1.2 (or 001 Deye)', 'Lithium Brand → 2 (Pylontech) or 6 (Luxpower/Standard CAN)', 'Standard straight-through Pin 4 CANH / Pin 5 CANL patch cable'],
            ['GoodWe (ET / EH / ES / SBP)', '008 — GoodWe LV BMS CAN (or 002 Pylontech)', 'SolarGo App → Battery → GoodWe / Pylontech Default CAN', 'Standard straight-through Pin 4 CANH / Pin 5 CANL patch cable'],
          ],
        },
      },
      {
        title: 'DIP Switch Addressing for Up to 16 Parallel Battery Kits (Packs 0–15)',
        paragraphs: [
          'The JK-PB V19 front panel supports up to 16 parallel 51.2V battery kits communicating over a single aggregated CAN link to the inverter. Set the Master pack (the unit plugged into the inverter CAN port) to Address 0 (all DIP switches OFF). Set each parallel Slave pack to a unique sequential binary address from 1 to 15 and daisy-chain them using standard Ethernet cables between the dual RS485-2 ports.',
          'On 4-pin DIP boards, switches 1–4 encode bits 1, 2, 4, and 8 (LSB to MSB). On 6-pin DIP variants, use switches 1–4 for addresses 0–15 and leave switches 5 and 6 OFF unless explicitly specified by a custom firmware note. When Address 0 is active, LED L6 blinks continuously; slave packs blink L6 once RS485-2 polling with the Master succeeds.',
        ],
        table: {
          caption: 'JK-PB V19 Parallel Battery Pack DIP Switch Binary Table (Switches 1–4; 6-Pin Variants Keep 5–6 OFF)',
          headers: ['Pack Address', 'Role', 'SW 1 (Bit 1)', 'SW 2 (Bit 2)', 'SW 3 (Bit 4)', 'SW 4 (Bit 8)', 'Bus Connection'],
          rows: [
            ['0', 'Master (Host)', 'OFF', 'OFF', 'OFF', 'OFF', 'CAN → Inverter; RS485-2 → Pack 1'],
            ['1', 'Slave #1', 'ON', 'OFF', 'OFF', 'OFF', 'RS485-2 daisy-chain from Pack 0 → Pack 2'],
            ['2', 'Slave #2', 'OFF', 'ON', 'OFF', 'OFF', 'RS485-2 daisy-chain'],
            ['3', 'Slave #3', 'ON', 'ON', 'OFF', 'OFF', 'RS485-2 daisy-chain'],
            ['4', 'Slave #4', 'OFF', 'OFF', 'ON', 'OFF', 'RS485-2 daisy-chain'],
            ['5', 'Slave #5', 'ON', 'OFF', 'ON', 'OFF', 'RS485-2 daisy-chain'],
            ['6', 'Slave #6', 'OFF', 'ON', 'ON', 'OFF', 'RS485-2 daisy-chain'],
            ['7', 'Slave #7', 'ON', 'ON', 'ON', 'OFF', 'RS485-2 daisy-chain'],
            ['8–15', 'Slaves #8–#15', 'LSB', 'Bit 2', 'Bit 4', 'ON', 'Binary 8 (OFF,OFF,OFF,ON) through 15 (ON,ON,ON,ON)'],
          ],
        },
      },
      {
        title: 'Closed-Loop Commissioning & Fault Log Export',
        paragraphs: [
          'After cabling CAN and RS485-2, verify three live telemetry checks on the inverter before closing the main load breaker: (1) aggregated battery bank Ah / SOC equals the sum of all parallel packs, (2) Charge Voltage Limit (CVL ~55.2V–56.0V for 16S LFP), Charge Current Limit (CCL), and Discharge Current Limit (DCL) update dynamically from Pack 0, and (3) no BMS communication timeout alarm appears after 60 seconds.',
          'If a protection trip or inverter handshake failure occurs, open the JK BMS app System Log screen and export the event log (see the 20-second video walkthrough below) before contacting JKESS engineering support.',
        ],
      },
    ],
    howTo: {
      name: 'How to Commission JKESS 51.2V Battery Kits with a Hybrid Inverter via CAN',
      description: 'Six-step commissioning sequence for JK-PB V19 CAN communication and multi-pack RS485-2 parallel aggregation.',
      totalTime: 'PT20M',
      steps: [
        {
          name: 'Verify Pack Voltages Before Paralleling',
          text: 'Confirm all 16S packs are balanced within 0.2V total voltage of each other before closing DC breakers onto a shared busbar.',
        },
        {
          name: 'Set Master and Slave DIP Addresses',
          text: 'Set Pack 0 (Master) DIP switches 1–4 to OFF-OFF-OFF-OFF. Set Slave packs sequentially from Address 1 through 15 (keep switches 5–6 OFF on 6-pin DIP boards).',
        },
        {
          name: 'Daisy-Chain Parallel Packs on RS485-2',
          text: 'Connect standard Ethernet patch cables between the RS485-2 ports from Pack 0 through the final Slave pack and verify L6 communication LEDs blink on every Slave.',
        },
        {
          name: 'Wire the Inverter CAN Cable (Pin 4 CANH / Pin 5 CANL)',
          text: 'Connect Pack 0 CAN port (Pin 4 = CANH, Pin 5 = CANL, Pin 7 = GND) to the inverter BMS CAN port using a straight-through cable for Deye/Growatt/Solis/Luxpower/GoodWe or a Victron Type A cable + terminator for Cerbo GX.',
        },
        {
          name: 'Select CAN Protocol Code on Master BMS',
          text: 'In the JK BMS app or 4.3-inch LCD on Pack 0, choose the matching CAN protocol (004 Victron, 001 Deye, 002 Pylontech/Solis/Luxpower, 003 Growatt, or 008 GoodWe) and reboot if prompted.',
        },
        {
          name: 'Confirm Closed-Loop Limits & Export Log if Needed',
          text: 'Verify SOC, pack voltage, CVL, CCL, and DCL appear on the inverter display. Export the JK BMS app system log if any warning persists.',
        },
      ],
    },
    takeaways: [
      'JK-PB V19 CAN RJ45 pinout is strictly Pin 4 = CANH, Pin 5 = CANL, and Pin 7 = GND (never swap Pin 4/5).',
      'Victron VE.Can requires a Type A crossover cable (BMS Pin 4→7, Pin 5→8) and a VE.Can bus terminator.',
      'Parallel banks support up to 16 kits: Pack 0 (all OFF) is Master on Inverter CAN; Packs 1–15 daisy-chain on RS485-2.',
      'Always verify aggregated Ah, CVL/CCL/DCL telemetry, and export the JK BMS app system log for fast diagnostics.',
    ],
    faqs: [
      {
        question: 'What is the exact RJ45 CAN pinout on the JKESS JK-PB V19 battery kit?',
        answer:
          'On the JK-PB V19 front panel CAN port, Pin 4 is CANH, Pin 5 is CANL, and Pin 7 is GND. Pins 1, 2, 3, 6, and 8 are Not Connected (NC).',
      },
      {
        question: 'Can I use a normal Ethernet cable between a JKESS battery kit and a Victron Cerbo GX?',
        answer:
          'No. A straight-through Ethernet cable maps Pins 4/5 directly, whereas Victron VE.Can expects CANH on Pin 7 and CANL on Pin 8. Use a Victron VE.Can to CAN-bus BMS Type A cable plus a VE.Can terminator on the open GX port.',
      },
      {
        question: 'Which DIP switch address should be connected to the inverter?',
        answer:
          'Always connect Address 0 (Master, DIP switches 1–4 all OFF) to the inverter CAN port. Slave packs use Addresses 1 through 15 and connect to Pack 0 via the RS485-2 ports.',
      },
      {
        question: 'Why does my inverter show only 1 battery capacity when 3 JKESS kits are connected?',
        answer:
          'Verify that Slave packs are plugged into the RS485-2 ports (not RS485-1), each Slave has a unique non-zero DIP address (1, 2, etc.), and the L6 LED on each Slave is blinking to confirm Master-Slave polling.',
      },
    ],
    relatedProducts: ['battery-kit', '6u-battery-kit'],
    relatedLinks: [
      { href: '/guides/jklu-jklr-51-2v-lifepo4-kit-cell-fitment-ccs-guide', label: 'JKLU & JKLR Cell Fitment & CCS Guide' },
      { href: '/guides/can-vs-rs485-battery-communication', label: 'CAN vs RS485 Protocol Fundamentals' },
      { href: '/battery-box-manual', label: 'JKESS Battery Box Manual Hub' },
      { href: '/downloads', label: 'Download 2026 Datasheets & Display Manuals' },
    ],
  },
  {
    slug: '1000v-high-voltage-stackable-ess-architecture',
    eyebrow: '1000V High-Voltage ESS Engineering',
    title: '1000V High-Voltage Stackable ESS Architecture: HV-BC150 / HV-BC250 Master & HV-B6U Slave Scaling Guide',
    seoTitle: '1000V Stackable High-Voltage ESS Architecture Guide',
    description:
      'Design 5S–16S 1000V DC stackable HV ESS racks (75kWh–265kWh) using JKESS HV-BC150 ($1,020), HV-BC250 ($1,180), BCU-B3, HV-B6U ($390/$420), and BMU-H5-16.',
    image: '/images/hv-kit/1.jpg',
    datePublished: '2026-12-25',
    dateModified: '2026-12-25',
    videoIds: [
      'stackable-1000v-hv-ess-installation',
      'hv-battery-pack-installation',
      'hv-bmu-slave-box-installation',
    ],
    summary:
      'Grounded in the 63-page JKESS 1000V High-Voltage Energy Storage System User Manual and High-Voltage Kit Selection Guide, this architecture reference details how 1 Master High-Voltage Control Box (HV-BC150 100A $1,020 or HV-BC250 200A $1,180 with BCU-B3) coordinates 5 to 16 series-connected HV-B6U Slave Enclosures ($390 / $420 with BMU-H5-16) to build modular 256V–819.2V nominal (~75kWh–265kWh) high-voltage battery clusters for three-phase HV hybrid inverters and C&I PCS/EMS deployments.',
    sections: [
      {
        title: '3-Tier High-Voltage Cluster Architecture (BCU-B3 Master + BMU-H5-16 Slaves)',
        paragraphs: [
          'Unlike 51.2V low-voltage parallel banks that multiply DC current at high kW loads, a 1000V DC high-voltage cluster wires 5 to 16 modular 51.2V (1P16S) HV-B6U slave enclosures in electrical series underneath a single Master High-Voltage Control Box (HV-BC150 for 100A racks or HV-BC250 for 200A racks). Raising DC bus voltage to 256V–819.2V cuts conductor copper losses, enables 30kW–125kW+ three-phase PCS conversion efficiency, and centralizes high-voltage switching inside the master control box.',
          'Each HV-B6U slave enclosure houses a BMU-H5-16 active-balancing slave unit (±5.0 mV cell voltage accuracy, 8-channel NTC sensing, 2A bidirectional active balancing, 3000V AC withstand isolation) linked upstream to the BCU-B3 master controller via an isolated isoSPI daisy-chain bus. Battery cells, racks, PCS, and EMS are not included in direct-checkout control box kits; turnkey commercial systems from 64.3kWh to 261kWh are supplied strictly via written project quotation.',
        ],
        table: {
          caption: 'JKESS Direct-Checkout High-Voltage Control Box Hardware Matrix (Cells & PCS Not Included)',
          headers: ['Model', 'Role & Controller', 'Rated Current & Breaker', 'Main Contactors & HV Fuse', 'Direct Price (USD)'],
          rows: [
            ['HV-BC150', '100A Master Control Box (BCU-B3 + 4.3" LCD)', '100A cont. · 125A DC breaker · 100A ±0.2% shunt', 'Dual 150A anode/cathode contactors + 40A pre-charge (50 Ω) + 160A HV fuse', '$1,020.00'],
            ['HV-BC250', '200A Master Control Box (BCU-B3 + 4.3" LCD)', '200A cont. · 250A DC breaker · 200A ±0.2% shunt', 'Dual 250A anode/cathode contactors + 40A pre-charge (50 Ω) + 250A HV fuse', '$1,180.00'],
            ['HV-B6U (100A)', '100A Slave Control Box (BMU-H5-16, 16S)', '100A series module · 2A bidirectional active balance', '16S cell voltage (±5 mV), 8 NTC, isoSPI daisy-chain, forced air fan', '$390.00'],
            ['HV-B6U (200A)', '200A Slave Control Box (BMU-H5-16, 16S)', '200A series module · 2A bidirectional active balance', '16S cell voltage (±5 mV), 8 NTC, isoSPI daisy-chain, forced air fan', '$420.00'],
            ['C&I HV ESS Cabinet', 'Configured Outdoor IP55 System (BAU-A3 / EMS-E2)', '64.3kWh – 261kWh (30kW – 125kW AC)', 'Air-cooled or liquid-cooled integrated cabinet with fire protection', 'Quote Only'],
          ],
        },
      },
      {
        title: '5S to 16S Series Voltage & Capacity Scaling Table (1000V DC Class)',
        paragraphs: [
          'Every HV-B6U slave module accommodates 16S prismatic 280Ah or 314Ah LiFePO4 cells (51.2V nominal, 44.8V discharge cutoff, 57.6V charge cutoff). Stacking 5 to 16 HV-B6U modules in series scales cluster voltage from 256.0V up to 819.2V nominal (921.6V max charge, strictly within the 1000V DC insulation class) and nominal energy from ~71.7–80.4 kWh (5S) up to ~229.4–257.2 kWh (16S, or up to ~265 kWh with 320Ah cells).',
        ],
        table: {
          caption: 'Modular 1000V Stackable HV ESS Scaling Matrix (1 Master HV-BC + 5–16 Series HV-B6U Slave Enclosures)',
          headers: ['Series Modules', 'Total Cells (16S/box)', 'Nominal Voltage (V)', 'Operating Window (V)', 'Energy @ 280Ah (kWh)', 'Energy @ 314Ah (kWh)', 'Typical PCS / Application'],
          rows: [
            ['5S (Min)', '80S', '256.0 V', '224.0 – 288.0 V', '71.7 kWh', '80.4 kWh', '30kW–50kW 3-phase HV hybrid inverter (HV-BC150)'],
            ['7S', '112S', '358.4 V', '313.6 – 403.2 V', '100.4 kWh', '112.5 kWh', '50kW commercial self-consumption & backup'],
            ['8S', '128S', '409.6 V', '358.4 – 460.8 V', '114.7 kWh', '128.6 kWh', '50kW–60kW C&I peak shaving cluster'],
            ['10S', '160S', '512.0 V', '448.0 – 576.0 V', '143.4 kWh', '160.8 kWh', '60kW–80kW HV hybrid / PCS rack'],
            ['12S', '192S', '614.4 V', '537.6 – 691.2 V', '172.0 kWh', '192.9 kWh', '80kW–100kW C&I cluster (HV-BC250 recommended)'],
            ['15S', '240S', '768.0 V', '672.0 – 864.0 V', '215.0 kWh', '241.2 kWh', '100kW–125kW standard 215/241kWh C&I rack'],
            ['16S (Max)', '256S', '819.2 V', '716.8 – 921.6 V', '229.4 kWh', '257.2 kWh (up to ~265 kWh @ 320Ah)', '125kW 1000V DC C&I ESS cabinet (HV-BC250)'],
          ],
        },
      },
      {
        title: 'Pre-Charge Contactor Sequencing, Dual Main Contactors & >1000 Ω/V Insulation Safety',
        paragraphs: [
          'Connecting a 500V–820V battery stack directly into discharged PCS DC-link capacitors would weld contactors and trip fuses. Inside both HV-BC150 and HV-BC250, the BCU-B3 master executes an automated pre-charge sequence: first it verifies zero Level-3 faults and healthy insulation resistance, closes the main negative contactor, engages the 40A pre-charge contactor through a 50 Ω current-limiting resistor until PCS bus voltage matches battery stack voltage, closes the main positive contactor (150A on HV-BC150 or 250A on HV-BC250), and then opens the pre-charge path.',
          'Both positive (anode) and negative (cathode) high-voltage poles are protected by independent DC contactors, a manual DC circuit breaker (125A / 250A), and a fast-acting HV fuse (160A / 250A). Per Section 3.5.2 of the 1000V User Manual, pre-commissioning insulation testing between both DC+ and DC- terminals and protective earth must achieve a resistance-to-nominal-voltage ratio of at least 1,000 Ω/V (≥1000 Ω/V) under 1-minute DC megger testing, supplemented by continuous BCU-B3 real-time insulation monitoring during live operation.',
        ],
        bullets: [
          'Verify 24V auxiliary power polarity and isoSPI daisy-chain continuity across every HV-B6U before closing the manual DC breaker.',
          'Set the HV-BC master DIP switch #4 ON to engage the 120 Ω termination resistor on PCS CAN-2 (RJ45 Pin 4 = CAN_2H, Pin 5 = CAN_2L).',
          'For multi-rack commercial systems, add a BAU-A3 master rack aggregator and EMS-E2 energy management unit for peak shaving, demand control, and cloud monitoring.',
        ],
      },
    ],
    howTo: {
      name: 'How to Wire and Pre-Commission a JKESS 1000V Stackable High-Voltage ESS Cluster',
      description: 'Core assembly, insulation test, and power-on sequence from the 2026 JKESS 1000V HV ESS User Manual.',
      totalTime: 'PT90M',
      steps: [
        {
          name: 'Assemble & Verify Each HV-B6U Slave Module',
          text: 'Install 16S cells with PET and FR4 epoxy insulation boards inside each HV-B6U enclosure, mount BMU-H5-16, attach CCS/busbars, and verify every sense lead with the harness lamp board.',
        },
        {
          name: 'Stack Slave Enclosures & Mount HV-BC Master Box',
          text: 'Level and torque-bolt 5 to 16 HV-B6U enclosures vertically, then seat the HV-BC150 or HV-BC250 master box on top with its insulating base pad.',
        },
        {
          name: 'Route isoSPI Daisy-Chain & 24V Auxiliary Fan Harnesses',
          text: 'Connect the master BMU RJ45 port to Slave #1 and daisy-chain sequentially through the final module; connect the 24V auxiliary power and fan harness in sequence.',
        },
        {
          name: 'Perform ≥1,000 Ω/V Insulation Resistance Test',
          text: 'With the DC breaker open and PPE worn, run a 1-minute DC insulation test between DC+/PE and DC-/PE confirming ≥1,000 Ω/V before energizing.',
        },
        {
          name: 'Connect PCS CAN-2 & Verify Pre-Charge Sequencing',
          text: 'Connect the master PCS RJ45 port (CAN_2H Pin 4 / CAN_2L Pin 5, DIP #4 ON for 120 Ω), power on the 24V auxiliary switch, confirm all BMU cell voltages on the 4.3-inch touchscreen, then enable PCS closed-loop pre-charge.',
        },
      ],
    },
    takeaways: [
      '1 Master Control Box (HV-BC150 $1,020 or HV-BC250 $1,180) scales from 5S (256V, ~75kWh) up to 16S (819.2V, ~245–265kWh) using HV-B6U slaves ($390 / $420).',
      'Automated 40A + 50 Ω pre-charge, dual main contactors, HV fuse, and ≥1,000 Ω/V insulation monitoring protect both battery cluster and PCS.',
      'Direct-checkout HV kits supply BMS control boxes only (cells/PCS excluded); turnkey 64.3kWh–261kWh C&I cabinets are quote-only.',
      'Watch the 3 embedded factory installation videos below for step-by-step stacking and BMU-H5-16 wiring.',
    ],
    faqs: [
      {
        question: 'How many HV-B6U slave boxes can connect to one HV-BC150 or HV-BC250 master box?',
        answer:
          'Each HV-BC150 or HV-BC250 master control box supports 5 to 16 series-connected HV-B6U (16S) slave enclosures, spanning 256.0V nominal (5S) to 819.2V nominal (16S) within the 1000V DC insulation rating.',
      },
      {
        question: 'When should I choose HV-BC250 ($1,180) instead of HV-BC150 ($1,020)?',
        answer:
          'Choose HV-BC150 (100A continuous, 125A breaker, 160A fuse) for up to ~50–60kW stacks or 0.3C–0.5C moderate-current racks. Choose HV-BC250 (200A continuous, 250A breaker, 250A fuse) for 0.5C+ 280Ah/314Ah strings and 80kW–125kW three-phase C&I PCS deployments.',
      },
      {
        question: 'Does the $1,020 / $1,180 / $390 / $420 High Voltage Kit price include LiFePO4 cells or PCS?',
        answer:
          'No. Each direct-checkout option covers one selected HV-BC master control box or HV-B6U slave control box only. Cells, PCS, and EMS are purchased separately, or configured inside a quote-only C&I High Voltage ESS Cabinet.',
      },
      {
        question: 'What insulation resistance threshold is required before energizing a 1000V stack?',
        answer:
          'Per the JKESS 1000V High-Voltage ESS User Manual, insulation resistance between DC+ or DC- and protective earth must be at least 1,000 Ω/V under 1-minute DC testing, and BCU-B3 continuously monitors insulation during live operation.',
      },
    ],
    relatedProducts: ['high-voltage-kit', 'tness-ci-ess-cabinet'],
    relatedLinks: [
      { href: '/products/high-voltage-kit', label: 'Order HV-BC150 / HV-BC250 / HV-B6U Control Boxes' },
      { href: '/products/tness-ci-ess-cabinet', label: 'Explore Quote-Only C&I ESS Cabinets (64.3–261kWh)' },
      { href: '/guides/bcu-vs-bmu', label: 'BCU vs BMU Roles Explained' },
      { href: '/downloads', label: 'Download 63-Page 1000V HV User Manual (PDF)' },
      { href: '/contact', label: 'Request HV System Engineering Review' },
    ],
  },
  {
    slug: 'eu-us-battery-kit-shipping-customs-compliance-faq',
    eyebrow: 'Logistics, Customs & Compliance',
    title: 'EU & US Battery Kit Shipping, Non-DG Customs Clearance, Warranty & CE-EMC Compliance FAQ',
    seoTitle: 'EU & US Battery Kit Shipping, Customs & CE-EMC FAQ',
    description:
      'EU-26 free shipping (8–38 business days, EUR FX lock), US $150 flat rate, Non-DG/Non-UN3480 customs advantages for empty kits, 7-day returns & verified JKESS CE-EMC reports.',
    image: '/images/company-building.webp',
    datePublished: '2026-12-25',
    dateModified: '2026-12-25',
    summary:
      'Shipping empty Galvanized Steel Sheet battery enclosure and BMS kits (Cells Not Included) removes Class 9 hazardous-goods restrictions (Non-UN3480), allowing faster customs clearance and predictable landed costs across Europe and the United States. This commercial reference summarizes JKESS direct-checkout freight rules, checkout EUR FX lock, 7-day return and 1-year warranty procedures, and verified JKESS/JKBMS CE-EMC test reports.',
    sections: [
      {
        title: 'EU-26 Free Shipping vs US $150 Flat Rate & EUR FX Lock',
        paragraphs: [
          'Direct-checkout orders on www.jkesstech.com include Free Standard Shipping ($0.00) to 26 European Union destinations with a total delivery window of 8–38 business days (1–3 business days factory handling plus 7–35 business days standard transit). For EU buyers paying in euros, checkout displays a daily EUR FX rate lock calculated at checkout so you know the exact EUR settlement amount before payment.',
          'Orders shipped to the United States and other supported non-EU direct-checkout regions (including Japan, South Korea, and selected Southeast Asia / Middle East destinations) carry a simple $150.00 USD flat shipping fee per order. Multi-pallet distributor orders, remote island deliveries, and all C&I High Voltage ESS Cabinets are handled via written quotation so incoterms, freight, and unloading conditions are confirmed up front.',
        ],
        table: {
          caption: 'JKESS Direct-Checkout Shipping, Lead Time & Return Terms Summary',
          headers: ['Destination / Order Type', 'Shipping Charge', 'Estimated Total Window', 'Currency & Terms'],
          rows: [
            ['EU-26 Direct Checkout (Single/Small Kit Orders)', 'Free ($0.00)', '8–38 business days (1–3d handling + 7–35d transit)', 'USD base with daily EUR FX rate lock at checkout'],
            ['United States Direct Checkout', '$150.00 USD flat / order', '8–38 business days (1–3d handling + 7–35d transit)', 'USD checkout; duties/import taxes per destination rules'],
            ['Japan, South Korea & Supported SEA / ME', '$150.00 USD flat / order', '8–38 business days (destination dependent)', 'USD direct checkout; bulk orders eligible for quote'],
            ['Bulk / Pallet / C&I ESS Cabinets (64.3–261kWh)', 'Written Quotation', 'Confirmed per project schedule', 'Formal PI / Sales Contract; C&I strictly quote-only'],
          ],
        },
      },
      {
        title: 'Why Non-DG / Non-UN3480 Enclosure + BMS Kits Clear Customs Faster',
        paragraphs: [
          'Completed lithium-ion battery packs containing cells are classified as Class 9 Dangerous Goods (UN3480), triggering strict hazmat packaging, UN38.3 test summaries, higher ocean/air surcharges, and extended port inspections. Because every JKESS JKLR, JKLU, and HV-BC/HV-B6U direct-checkout kit ships strictly with Cells Not Included, the shipment consists of Galvanized Steel Sheet enclosures, copper/CCS busbars, LCDs, and BMS electronics — completely Non-DG and Non-UN3480.',
          'Installers and DIY integrators across Germany, the Netherlands, France, Spain, Italy, Poland, and the United States pair JKESS factory-engineered enclosures with locally stocked EU/US warehouse Grade-A 280Ah–320Ah LiFePO4 cells. This split-sourcing model avoids hazmat parcel fees, eliminates cell-damage risk during long-haul shipping, and lets buyers inspect cell QR codes and internal resistance locally before assembly.',
        ],
        bullets: [
          'Non-hazmat classification avoids Class 9 Dangerous Goods carrier surcharges and UN3480 battery air/road restrictions.',
          'Commercial invoices clearly list sheet-metal battery enclosure kits and electronic BMS control hardware (0 Wh, no lithium cells inside).',
          'Import VAT, customs duties, and local brokerage fees remain the buyer’s responsibility unless explicitly stated otherwise on a signed DDP quotation.',
        ],
      },
      {
        title: 'Verified JKESS & JKBMS CE-EMC Compliance Test Report Lookup',
        paragraphs: [
          'Commercial installers, electrical wholesalers, and customs brokers frequently request electromagnetic compatibility (EMC) compliance documentation for EU Directive 2014/30/EU. The table below lists verified JKBMS / JKESS factory CE-EMC certificates and accredited laboratory test reports held directly by JKBMS Electronic Technology Co., Ltd. and Chengdu Jikong Technology Co., Ltd. Third-party inverter/PCS certificates are excluded because JKESS only cites compliance reports issued directly for JKESS/JKBMS hardware.',
        ],
        table: {
          caption: 'Verified JKESS / JKBMS CE-EMC Certificates & Accredited Test Reports',
          headers: ['Report / Certificate No.', 'Testing Laboratory', 'Covered JKESS / JKBMS Hardware Scope', 'Applied EU EMC Standards'],
          rows: [
            [
              'CKEYS250430022',
              'Guangdong KEYS Testing Technology Co., Ltd.',
              '41 JKBMS Intelligent BMS models including JK-PB1A16S-10P/15P, JK-PB2A16S-15P/20P/30P, JK-B & JK-BD series',
              'EMC Directive 2014/30/EU · EN IEC 61000-6-3:2021, EN IEC 61000-6-1:2019, EN IEC 61000-3-2, EN 61000-3-3',
            ],
            [
              'HTT202504215ER',
              'Shenzhen HTT Technology Co., Ltd.',
              'JKESS Distribution Box & Low-/High-Voltage Control Box series (JKHU050A–300A, JKLU005–015D, JKLR005–015D)',
              'EN IEC 61000-6-1:2019, EN IEC 61000-6-3:2021, EN IEC 61000-3-2:2019+A2:2024, EN 61000-3-3',
            ],
            [
              'SZEM260200159901',
              'SGS-CSTC Standards Technical Services Co., Ltd. (Shenzhen)',
              'JKESS Sheet Metal Kits & High-Voltage ESS Enclosures/Boxes (JKLU010D/015D/020D, HV-BC150/250, HV-B6U, HV-B4U)',
              'EN IEC 61000-6-3:2021 (CISPR 16-2-3 Radiated Emissions) & EN IEC 61000-6-1:2019 (ESD EN 61000-4-2 & Immunity EN IEC 61000-4-3)',
            ],
          ],
        },
      },
      {
        title: '7-Day Return Window & 1-Year Manufacturer Hardware Warranty Workflow',
        paragraphs: [
          'Every direct-checkout JKESS enclosure and BMS hardware kit carries a 7-day mail return window (subject to prior written return authorization and unused condition per our Returns & Refunds Policy, alongside any mandatory statutory consumer rights under local EU law) and a 1-year hardware warranty covering supplied JKESS mechanical and electronic components.',
          'To request warranty review or compliance PDFs for customs clearance, email chinaenergymall@163.com or submit a ticket through our Contact page with your order number, hardware serial label, and (for BMS troubleshooting) an exported JK BMS app system log.',
        ],
      },
    ],
    takeaways: [
      'EU-26 direct checkout includes Free Shipping (8–38 business days) with daily EUR FX rate lock; US direct checkout is a flat $150 per order.',
      'All kits ship with Cells Not Included (Non-DG / Non-UN3480), avoiding hazmat surcharges and simplifying EU/US customs clearance.',
      'Verified JKESS/JKBMS CE-EMC reports: CKEYS250430022 (41 JKBMS models), HTT202504215ER (Distribution/HV Control Box EMC), and SGS SZEM260200159901 (Sheet-Metal & HV ESS CE-EMC).',
      'Backed by a 7-day authorized return window and 1-year manufacturer hardware warranty.',
    ],
    faqs: [
      {
        question: 'How long does free EU shipping take for JKLU and JKLR battery kits?',
        answer:
          'EU-26 free standard shipping takes 8–38 business days total (1–3 business days handling plus 7–35 business days transit). Bulk or urgent project deliveries can be quoted separately.',
      },
      {
        question: 'Do JKESS battery enclosure kits require UN38.3 or Dangerous Goods customs declarations?',
        answer:
          'No. Because JKLR, JKLU, and HV-BC/HV-B6U direct-checkout kits ship without lithium battery cells (Cells Not Included), they are Non-DG / Non-UN3480 sheet-metal and electronic hardware shipments.',
      },
      {
        question: 'Which CE-EMC test reports cover JKLU/JKLR kits and HV-BC150/HV-BC250/HV-B6U hardware?',
        answer:
          'JKESS holds verified CE-EMC compliance documentation under CKEYS250430022 (41 JKBMS BMS models including JK-PB series), HTT202504215ER (JKESS distribution/control boxes), and SGS report SZEM260200159901 (JKLU010D/015D/020D and HV-BC150/HV-BC250/HV-B6U series).',
      },
      {
        question: 'How do I initiate a warranty claim or request compliance documents for customs?',
        answer:
          'Contact JKESS support via /contact or chinaenergymall@163.com with your order ID and product model. For BMS electronics issues, exporting the JK BMS app system log speeds up engineering diagnosis.',
      },
    ],
    relatedProducts: ['battery-kit', '6u-battery-kit', 'high-voltage-kit'],
    relatedLinks: [
      { href: '/shipping-policy', label: 'Official Shipping Policy' },
      { href: '/eu-compliance', label: 'EU Compliance & Documentation' },
      { href: '/returns-refunds', label: 'Returns & Refunds Policy' },
      { href: '/warranty', label: '1-Year Hardware Warranty' },
      { href: '/downloads', label: 'Download 2026 Official Datasheets' },
      { href: '/contact', label: 'Contact JKESS Logistics & Support' },
    ],
  },
]

export function getTechnicalGuide(slug: string) {
  return technicalGuides.find((guide) => guide.slug === slug)
}
