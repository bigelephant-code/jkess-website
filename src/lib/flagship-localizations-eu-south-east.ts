import type { FlagshipLocaleBundle } from '@/lib/flagship-localizations-eu-west'

export const euSouthEastFlagshipLocalizations: Record<'es' | 'it' | 'pl', FlagshipLocaleBundle> = {
  es: {
    manualCheckoutStrip: {
      eyebrow: 'Hardware con compra directa',
      heading: 'Pide los kits de caja de batería JKESS 51,2V LiFePO4',
      metaNote: 'Celdas no incluidas · Envío estándar gratuito en la UE',
      casterName: 'Kit caja de batería con ruedas (51,2V 15kWh/16kWh · JKLR)',
      casterSummary: 'Solo caja ($300) · +LCD y BMS ($400) · Versión CCS ($599)',
      rackName: 'Kit caja de batería rack 6U (51,2V 15kWh/16kWh · JKLU)',
      rackSummary: 'Solo caja ($280) · +LCD y BMS ($499) · Versión CCS ($599)',
      cardFooter: 'Celdas no incluidas · Envío gratis en UE · Tipo de cambio EUR bloqueado al pagar',
    },
    nonBrandPages: {
      'battery-box-manual': {
        eyebrow: 'Documentación cajas JKESS',
        title: 'Manual Caja de Batería JKESS y Descargas Kits 6U y con Ruedas',
        seoTitle: 'Manual Caja de Batería JKESS y Descargas 51,2V',
        description:
          'Descarga manuales oficiales JKESS, fichas técnicas JKLR/JKLU 51,2V 15kWh/16kWh y guías de BMS JK-PB V19 y LCD, o compra kits con envío gratis en la UE.',
        intro:
          'Instaladores y montadores necesitan el manual correcto de JKESS antes del ensamblaje, cableado o revisión de oferta. Esta guía enlaza directamente con los manuales de la serie con ruedas (JKLR010D/015D/020D), rack 6U (JKLU010D/015D/020D) y documentos del BMS JK-PB V19 y pantalla LCD.',
        highlights: [
          { label: 'Búsqueda clave', value: 'Manual caja de batería JKESS' },
          { label: 'Modelos cubiertos', value: 'JKLR010D/015D/020D y JKLU010D/015D/020D' },
          { label: 'Plataforma y BMS', value: '51,2V 16S LiFePO4 · JK-PB V19 BMS' },
          { label: 'Siguiente paso', value: 'Descargar archivos o pedir kits' },
        ],
        sections: [
          {
            title: '¿Qué manual corresponde a cada caja de batería JKESS?',
            paragraphs: [
              'Para la serie vertical con ruedas de chapa de acero galvanizado (JKLR010D con LCD 4,3" + BMS JK-PB V19, JKLR015D solo caja, JKLR020D versión CCS), utiliza el manual del kit de batería con ruedas. Para la serie rack de 19 pulgadas 6U (JKLU010D, JKLU015D, JKLU020D), consulta la especificación 6U.',
              'Si tu proyecto incluye además ajustes CAN 2.0 / RS485 del BMS JK-PB V19, pantallas LCD de 4,3 pulgadas o cajas de control de alta tensión BCU-B3 / BMU-H5-16 (HV-BC150 / HV-BC250 / HV-B6U), revisa las descargas de accesorios y alta tensión junto a la página del producto.',
            ],
            bullets: [
              'Verifica el código de modelo antes de descargar: JKLR010D/015D/020D (ruedas, IP54) o JKLU010D/015D/020D (rack 6U, IP20).',
              'Confirma dimensiones de celdas 16S 280Ah–320Ah LiFePO4, opción de BMS, protocolo CAN/RS485 del inversor y trazado de cables.',
              'Las celdas de batería no están incluidas en ningún kit de caja JKESS.',
            ],
          },
          {
            title: 'Cuándo consultar a JKESS antes del montaje',
            paragraphs: [
              'Un manual no sustituye la confirmación de proyecto. Envía referencia de celdas, modelo de inversor, cantidad y país de entrega para proyectos de clientes o pedidos de distribución. El envío estándar a España y otros 25 países de la UE es gratuito.',
            ],
          },
        ],
        products: [
          {
            slug: 'battery-kit',
            label: 'Kit de batería JKESS con ruedas (JKLR)',
            description: 'Caja móvil IP54 de chapa de acero galvanizado para 51,2V 15kWh/16kWh ($300–$599, sin celdas).',
          },
          {
            slug: '6u-battery-kit',
            label: 'Kit de batería rack 6U JKESS (JKLU)',
            description: 'Caja rack 19 pulgadas 6U para módulos 51,2V 16S LiFePO4 ($280–$599, sin celdas).',
          },
        ],
        faqs: [
          {
            question: '¿Dónde descargar el manual oficial de la caja de batería JKESS?',
            answer: 'Entra en la página Descargas y abre la categoría Kits para el manual de la caja con ruedas (JKLR) y la ficha técnica del kit 6U (JKLU).',
          },
          {
            question: '¿Basta el manual para confirmar la compatibilidad de las celdas?',
            answer: 'No. Confirma siempre las dimensiones exactas de las celdas (280Ah–320Ah), bornes, barras colectoras, opción BMS y protocolo del inversor.',
          },
          {
            question: '¿JKESS ofrece manuales del BMS JK-PB V19 y la pantalla LCD?',
            answer: 'Sí. Los manuales de BMS, LCD y control de alta tensión están disponibles en la biblioteca técnica de Descargas.',
          },
        ],
        related: [
          {
            href: '/downloads',
            label: 'Biblioteca de descargas JKESS',
            description: 'Manuales de kits, especificaciones, guías de BMS, LCD y alta tensión.',
          },
          {
            href: '/battery-enclosures',
            label: 'Guía de cajas de batería LiFePO4',
            description: 'Compara los formatos con ruedas JKLR y rack 6U JKLU.',
          },
          {
            href: '/battery-enclosures/16kwh-lifepo4',
            label: 'Caja de batería LiFePO4 16kWh',
            description: 'Planificación para sistemas 51,2V 16S con celdas 314Ah/320Ah.',
          },
        ],
      },
      'battery-enclosures': {
        eyebrow: 'Selección de cajas de batería',
        title: 'Cajas de Batería LiFePO4 y Kits de Ensamblaje 51,2V 15kWh/16kWh',
        seoTitle: 'Cajas de Batería LiFePO4 51,2V (Kits 15kWh/16kWh)',
        description:
          'Compra kits de cajas LiFePO4 51,2V 15kWh/16kWh de chapa de acero galvanizado (280Ah–320Ah). Con ruedas ($300–$599) y rack 6U ($280–$599), envío UE gratis. Sin celdas.',
        intro:
          'Un kit de caja de batería proporciona la carcasa de chapa de acero galvanizado y el hardware de integración seleccionado para montar una batería LiFePO4 de 51,2V. Pensado para instaladores e integradores que adquieren celdas compatibles de 280Ah a 320Ah por separado.',
        highlights: [
          { label: 'Tensión del sistema', value: '51,2V 16S baja tensión LiFePO4' },
          { label: 'Celdas compatibles', value: '280Ah a 320Ah prismáticas LFP' },
          { label: 'Capacidad ensamblada', value: '15kWh o 16kWh tras montaje' },
          { label: 'Opciones de kit', value: 'Solo caja, +LCD y BMS o CCS' },
        ],
        sections: [
          {
            title: '¿Qué incluye un kit de caja de batería JKESS?',
            paragraphs: [
              'El alcance depende de la variante elegida: Solo caja (JKLR015D / JKLU015D) entrega la carcasa de chapa de acero galvanizado y tornillería mecánica. Caja + LCD + BMS (JKLR010D / JKLU010D) incorpora pantalla LCD de 4,3" y BMS JK-PB V19 (200A / balanceo activo 2A); la Versión CCS (JKLR020D / JKLU020D) suma barra colectora CCS integrada.',
              'Las celdas de batería no están incluidas. Inversor, cargador, protecciones externas, cableado externo y puesta en marcha quedan fuera del kit.',
            ],
          },
          {
            title: 'Elegir entre caja con ruedas (JKLR) y rack 6U (JKLU)',
            paragraphs: [
              'Empieza siempre por las dimensiones exactas de las celdas, el formato de instalación y el protocolo del inversor en lugar de guiarte solo por los kWh nominales.',
            ],
            bullets: [
              'Serie con ruedas JKLR (835 × 400 × 280 mm, IP54, $300 / $400 / $599 CCS): ideal para colocación móvil en suelo doméstico o taller.',
              'Serie rack 6U JKLU (735 × 420 × 270 mm, IP20, $280 / $499 / $599 CCS): diseñada para armarios rack de 19 pulgadas.',
              'Confirma protocolo CAN 2.0 / RS485 del inversor, ventilación, radio de curvatura de cables y carga del suelo.',
            ],
          },
        ],
        products: [
          {
            slug: 'battery-kit',
            label: 'Kit de batería con ruedas (JKLR)',
            description: 'Caja IP54 de chapa de acero galvanizado con ruedas para 51,2V 15kWh/16kWh ($300–$599, sin celdas).',
          },
          {
            slug: '6u-battery-kit',
            label: 'Kit de batería rack 6U (JKLU)',
            description: 'Caja rack 19 pulgadas 6U para módulos 51,2V 16S LiFePO4 ($280–$599, sin celdas).',
          },
        ],
        faqs: [
          {
            question: '¿Incluyen celdas LiFePO4 las cajas de batería JKESS?',
            answer: 'No. Todos los kits de caja se suministran sin celdas; las celdas compatibles de 280Ah a 320Ah se compran por separado.',
          },
          {
            question: '¿De qué material están fabricadas las cajas?',
            answer: 'Tanto la serie JKLR como la JKLU están fabricadas en robusta chapa de acero galvanizado.',
          },
          {
            question: '¿El envío a España y la UE es gratuito?',
            answer: 'Sí, el envío estándar es gratuito en 26 países de la UE con tipo de cambio EUR bloqueado al finalizar la compra.',
          },
        ],
        related: [
          {
            href: '/battery-enclosures/16kwh-lifepo4',
            label: 'Caja de batería LiFePO4 16kWh',
            description: 'Guía detallada para celdas 51,2V 16S de 314Ah–320Ah.',
          },
          {
            href: '/battery-box-manual',
            label: 'Manual caja de batería y descargas',
            description: 'Manuales JKLR/JKLU, fichas técnicas y documentos BMS.',
          },
          {
            href: '/europe/spain-lifepo4-battery-kit',
            label: 'Kit de batería LiFePO4 con envío a España',
            description: 'Envío gratis UE, compra directa y soporte de cotización en España.',
          },
        ],
      },
      'commercial-ess-cabinet-manufacturer': {
        eyebrow: 'Suministro ESS C&I',
        title: 'Fabricante de Armarios ESS C&I y Suministro B2B a Medida',
        seoTitle: 'Fabricante Armario ESS C&I y Proveedor B2B a Medida',
        description:
          'Directo de fábrica: armarios ESS C&I de alta tensión configurables (64,3–261 kWh, refrigeración por aire/líquido, PCS, EMS, BMS). Solicita cotización B2B a JKESS.',
        intro:
          'Los compradores que buscan un fabricante de armarios ESS comerciales e industriales necesitan un alcance técnico por escrito. Una cotización B2B define capacidad útil, potencia AC, PCS, EMS, BMS, refrigeración, protección contra incendios, documentación de red y logística.',
        highlights: [
          { label: 'Enfoque comercial', value: 'Fabricante de armarios ESS C&I' },
          { label: 'Rango de capacidad', value: 'aprox. 64,3 kWh a 261 kWh configurable' },
          { label: 'Alcance del sistema', value: 'Módulos, PCS, EMS, BMS, refrigeración' },
          { label: 'Ruta de compra', value: 'Exclusivamente bajo cotización' },
        ],
        sections: [
          {
            title: 'Qué debe definir una cotización de armario ESS C&I',
            paragraphs: [
              'El armario ESS C&I no se vende a un precio fijo online porque la capacidad, la potencia PCS, el tipo de refrigeración, las certificaciones y el transporte dependen de cada instalación.',
            ],
            bullets: [
              'Aplicación: peak shaving, autoconsumo fotovoltaico, respaldo crítico, soporte a recarga EV o gestión de demanda.',
              'Datos de emplazamiento: país, tensión de red, temperatura ambiente, altitud, espacio y acceso de mantenimiento.',
              'Datos comerciales: Incoterms, certificaciones requeridas, garantía, puesta en marcha y volumen.',
            ],
          },
          {
            title: 'Armario integrado frente a hardware BMS de alta tensión',
            paragraphs: [
              'Elige el armario configurado cuando necesites un alcance completo coordinado. Los integradores que diseñan sus propios racks de alta tensión pueden pedir por separado las cajas BMS de alta tensión JKESS (HV-BC150 / HV-BC250 / HV-B6U).',
            ],
          },
        ],
        products: [
          {
            slug: 'tness-ci-ess-cabinet',
            label: 'Armario ESS C&I de Alta Tensión (Bajo cotización)',
            description: 'Plataforma comercial configurable de 64,3 kWh a 261 kWh para proyectos C&I.',
          },
          {
            slug: 'high-voltage-kit',
            label: 'Kit BMS de Alta Tensión JKESS (BCU-B3 / BMU-H5-16)',
            description: 'Cajas maestra y esclava de 100A/200A para racks ESS a medida.',
          },
        ],
        faqs: [
          {
            question: '¿Por qué el armario ESS C&I no tiene precio fijo en línea?',
            answer: 'Capacidad, potencia PCS, refrigeración por aire o líquido, normativa local y logística varían según el proyecto y se cotizan a medida.',
          },
          {
            question: '¿Qué datos debo enviar para cotizar un armario ESS C&I?',
            answer: 'Envía capacidad objetivo, potencia AC, país, datos de red, aplicación principal, preferencia de refrigeración y número de unidades.',
          },
          {
            question: '¿JKESS suministra también cajas BMS de alta tensión por separado?',
            answer: 'Sí, disponemos de cajas maestras BCU (HV-BC150 / HV-BC250) y esclavas BMU (HV-B6U) para integradores.',
          },
        ],
        related: [
          {
            href: '/guides/bcu-vs-bmu',
            label: 'Guía BCU vs BMU en BMS de alta tensión',
            description: 'Compara los roles maestro y esclavo en racks ESS comerciales.',
          },
          {
            href: '/products/tness-ci-ess-cabinet',
            label: 'Detalles del Armario ESS C&I',
            description: 'Especificaciones generales y solicitud de oferta B2B.',
          },
          {
            href: '/downloads',
            label: 'Descargas y catálogos técnicos',
            description: 'Fichas técnicas, manuales y documentos de comunicación.',
          },
        ],
      },
    },
    specificationPages: {
      'battery-enclosures/16kwh-lifepo4': {
        eyebrow: 'Caja de batería clase 16kWh',
        title: 'Caja de Batería LiFePO4 16kWh para Celdas 280Ah a 320Ah (51,2V)',
        seoTitle: 'Caja de Batería LiFePO4 16kWh (Kit 51,2V 16S)',
        description:
          'Caja LiFePO4 51,2V 16kWh de chapa de acero galvanizado para celdas 16S 280Ah–320Ah (314Ah/320Ah). Con ruedas ($300–$599) o rack 6U ($280–$599). Sin celdas.',
        intro:
          'Una caja de batería LiFePO4 de clase 16kWh es ideal para proyectos de baja tensión de 51,2V que emplean 16 celdas de 314Ah o 320Ah para maximizar la energía nominal por gabinete. La energía proviene de tus celdas compradas aparte; JKESS aporta la caja de chapa de acero galvanizado y el BMS JK-PB V19 + LCD opcionales.',
        highlights: [
          { label: 'Plataforma', value: 'Montaje 51,2V 16S LiFePO4' },
          { label: 'Clase de capacidad', value: 'aprox. 16kWh con celdas 314Ah/320Ah' },
          { label: 'Formato', value: 'Con ruedas JKLR o rack 6U JKLU' },
          { label: 'Comunicación', value: 'CAN 2.0 / RS485 con BMS JK-PB V19' },
        ],
        sections: [
          {
            title: 'Cuándo elegir una configuración de 16kWh',
            paragraphs: [
              'Una configuración 16S de 314Ah (aprox. 16,08 kWh nominales) ofrece mayor autonomía de respaldo y aprovechamiento fotovoltaico. La energía AC útil final dependerá de la profundidad de descarga, la eficiencia del inversor, la reserva y la temperatura.',
            ],
          },
          {
            title: 'Verificar la compatibilidad de celdas por modelo exacto',
            paragraphs: [
              'Las series JKLR y JKLU admiten celdas prismáticas LiFePO4 de 280Ah a 320Ah, pero el ancho, alto, fondo y disposición de bornes cambian según el fabricante.',
            ],
            bullets: [
              'Comprueba la ficha dimensional de tus celdas 314Ah/320Ah antes de pedir.',
              'Confirma barras colectoras (o CCS integrada en JKLR020D / JKLU020D), aislantes y compresión.',
              'Valida corriente continua y pico con el BMS JK-PB V19 (200A), protecciones, cables e inversor.',
              'Las celdas de batería no están incluidas y deben adquirirse por separado.',
            ],
          },
        ],
        products: [
          {
            slug: 'battery-kit',
            label: 'Kit de batería con ruedas (JKLR010D/015D/020D)',
            description: 'Caja móvil IP54 51,2V 15kWh/16kWh ($300–$599, sin celdas).',
          },
          {
            slug: '6u-battery-kit',
            label: 'Kit de batería rack 6U (JKLU010D/015D/020D)',
            description: 'Alternativa rack 19 pulgadas 6U ($280–$599, sin celdas).',
          },
        ],
        faqs: [
          {
            question: '¿Qué celdas forman una batería de 16kWh en esta caja?',
            answer: '16 celdas LiFePO4 de 3,2V y 314Ah en serie (51,2V) proporcionan unos 16,08 kWh nominales. Verifica siempre las medidas exactas antes de comprar.',
          },
          {
            question: '¿Incluye celdas la caja de 16kWh?',
            answer: 'No. Incluye la caja de chapa de acero galvanizado y el paquete BMS/LCD/CCS seleccionado; las celdas se compran aparte.',
          },
          {
            question: '¿El envío a España y la UE es gratuito?',
            answer: 'Sí, el envío estándar es gratis en 26 países de la UE con cambio EUR fijado al pagar.',
          },
        ],
        related: [
          {
            href: '/battery-enclosures',
            label: 'Todas las cajas de batería LiFePO4',
            description: 'Compara los modelos con ruedas JKLR y rack 6U JKLU.',
          },
          {
            href: '/battery-box-manual',
            label: 'Manual caja de batería y descargas',
            description: 'Descarga manuales oficiales y fichas técnicas.',
          },
        ],
      },
    },
    guides: {
      'bcu-vs-bmu': {
        eyebrow: 'Arquitectura BMS de alta tensión',
        title: 'BCU vs BMU: Funciones en un Sistema BMS de Alta Tensión',
        seoTitle: 'Guía BCU vs BMU: Roles en un BMS de Alta Tensión',
        description:
          'Aprende qué hace una BMU (unidad de monitorización) frente a una BCU maestra en racks BMS de alta tensión: dimensionamiento, CAN/RS485/isoSPI y kits HV JKESS.',
        summary:
          'Un BMS de alta tensión divide el control entre un controlador maestro de rack (BCU) y placas esclavas de módulo (BMU). La BCU coordina el rack y comunica con el PCS/EMS, mientras las BMU miden cada celda y ejecutan el balanceo.',
        sections: [
          {
            title: 'Qué hace una BCU (Battery Control Unit)',
            paragraphs: [
              'La BCU es el maestro a nivel de rack (como la JKESS BCU-B3 en HV-BC150 de 100A o HV-BC250 de 200A). Recibe los datos de todas las BMU, controla contactores y precarga, vigila el aislamiento y comunica límites y alarmas al PCS o EMS mediante CAN o RS485.',
            ],
          },
          {
            title: 'Qué hace una BMU (Battery Monitoring Unit)',
            paragraphs: [
              'La BMU se instala a nivel de módulo o grupo de celdas (como la JKESS BMU-H5-16 en la caja esclava HV-B6U). Mide tensiones celulares (±5 mV) y temperaturas, realiza balanceo activo de 2A y transmite los datos a la BCU por isoSPI o CAN.',
            ],
          },
          {
            title: 'Por qué importa esta distinción al comprar',
            paragraphs: [
              'Una caja maestra o esclava individual no es una batería completa de alta tensión. Un rack operativo necesita la combinación correcta de BCU, varias BMU, contactores, sensores, cableado y comunicación PCS/EMS validada.',
            ],
            bullets: [
              'Define celdas en serie, módulos, tensión de rack y corriente continua/pico (100A vs 200A).',
              'Valida protocolos CAN/RS485 de PCS y EMS antes de realizar el pedido.',
              'Planifica monitorización de aislamiento (≥20 MΩ), enclavamiento HV, parada de emergencia y precarga.',
            ],
          },
        ],
        takeaways: [
          'BCU = control maestro de rack (HV-BC150 / HV-BC250); BMU = monitorización de celdas por módulo (BMU-H5-16 / HV-B6U).',
          'La cantidad de BMU depende de la topología de celdas y módulos, no solo de la potencia.',
          'Una caja maestra o esclava sola no incluye celdas, módulos, racks, PCS ni EMS.',
          'La compatibilidad PCS/EMS debe confirmarse mediante documentación de protocolo y firmware.',
        ],
        faqs: [
          {
            question: '¿Qué significa BMU en un sistema de baterías?',
            answer: 'BMU significa Battery Monitoring Unit: la unidad esclava a nivel de módulo que mide tensiones y temperaturas celulares y las reporta a la BCU.',
          },
          {
            question: '¿Cuál es la diferencia entre BCU y BMU?',
            answer: 'La BCU es el maestro del rack para contactores, precarga, aislamiento y comunicación PCS/EMS; la BMU es el esclavo del módulo para medición y balanceo de celdas.',
          },
          {
            question: '¿Cuántas BMU necesita un rack de alta tensión?',
            answer: 'Depende del número total de celdas en serie, la distribución de módulos y los canales por BMU (16 celdas en BMU-H5-16).',
          },
          {
            question: '¿Una BMU equivale a un BMS completo?',
            answer: 'No. La BMU es una parte del BMS completo, que también requiere BCU, sensores, contactores, arneses y firmware configurado.',
          },
        ],
        relatedLinks: [
          { href: '/products/high-voltage-kit', label: 'Kit BMS de Alta Tensión JKESS (100A / 200A)' },
          { href: '/commercial-ess-cabinet-manufacturer', label: 'Suministro de Armarios ESS C&I' },
          { href: '/downloads', label: 'Descargas y fichas BMS de Alta Tensión' },
        ],
      },
    },
  },
  it: {
    manualCheckoutStrip: {
      eyebrow: 'Hardware ordinabile direttamente',
      heading: 'Ordina i kit contenitore batteria JKESS 51,2V LiFePO4',
      metaNote: 'Celle non incluse · Spedizione standard gratuita in UE',
      casterName: 'Kit contenitore batteria con ruote (51,2V 15kWh/16kWh · JKLR)',
      casterSummary: 'Solo contenitore ($300) · +LCD e BMS ($400) · Versione CCS ($599)',
      rackName: 'Kit contenitore batteria rack 6U (51,2V 15kWh/16kWh · JKLU)',
      rackSummary: 'Solo contenitore ($280) · +LCD e BMS ($499) · Versione CCS ($599)',
      cardFooter: 'Celle non incluse · Spedizione UE gratuita · Cambio EUR bloccato al checkout',
    },
    nonBrandPages: {
      'battery-box-manual': {
        eyebrow: 'Documentazione box batteria JKESS',
        title: 'Manuale Box Batteria JKESS e Download Kit 6U e con Ruote',
        seoTitle: 'Manuale Box Batteria JKESS e Download Kit 51,2V',
        description:
          'Scarica i manuali ufficiali JKESS, le schede JKLR/JKLU 51,2V 15kWh/16kWh e le guide BMS JK-PB V19 / LCD, oppure ordina con spedizione UE gratuita.',
        intro:
          'Installatori e assemblatori hanno bisogno del manuale JKESS corretto prima del montaggio, del cablaggio o della verifica di preventivo. Questa pagina conduce direttamente ai download della serie con ruote (JKLR010D/015D/020D), rack 6U (JKLU010D/015D/020D) e ai documenti BMS JK-PB V19 e LCD.',
        highlights: [
          { label: 'Ricerca principale', value: 'Manuale box batteria JKESS' },
          { label: 'Modelli coperti', value: 'JKLR010D/015D/020D e JKLU010D/015D/020D' },
          { label: 'Piattaforma e BMS', value: '51,2V 16S LiFePO4 · JK-PB V19 BMS' },
          { label: 'Prossimo passo', value: 'Scarica i file o ordina i kit' },
        ],
        sections: [
          {
            title: 'Quale manuale utilizzare per ogni contenitore JKESS?',
            paragraphs: [
              'Per la serie da pavimento con ruote in lamiera d’acciaio zincato (JKLR010D con LCD 4,3" + BMS JK-PB V19, JKLR015D solo contenitore, JKLR020D versione CCS), consulta il manuale del kit con ruote. Per la serie rack 19 pollici 6U (JKLU010D, JKLU015D, JKLU020D), utilizza la specifica 6U.',
              'Se il progetto prevede anche impostazioni CAN 2.0 / RS485 del BMS JK-PB V19, display LCD 4,3 pollici o centraline ad alta tensione BCU-B3 / BMU-H5-16 (HV-BC150 / HV-BC250 / HV-B6U), consulta i file accessori e alta tensione insieme alla pagina prodotto.',
            ],
            bullets: [
              'Controlla il codice modello prima del download: JKLR010D/015D/020D (ruote, IP54) o JKLU010D/015D/020D (rack 6U, IP20).',
              'Verifica dimensioni celle 16S 280Ah–320Ah LiFePO4, opzione BMS, protocollo inverter CAN/RS485 e percorso cavi.',
              'Le celle batteria non sono incluse in alcun kit contenitore JKESS.',
            ],
          },
          {
            title: 'Quando contattare JKESS prima dell’assemblaggio',
            paragraphs: [
              'Il manuale non sostituisce la verifica di progetto. Invia modello celle, modello inverter, quantità e Paese di destinazione per impianti clienti o ordini rivenditori. La spedizione standard in Italia e in altri 25 Paesi UE è gratuita.',
            ],
          },
        ],
        products: [
          {
            slug: 'battery-kit',
            label: 'Kit batteria JKESS con ruote (JKLR)',
            description: 'Contenitore mobile IP54 in lamiera d’acciaio zincato per 51,2V 15kWh/16kWh ($300–$599, senza celle).',
          },
          {
            slug: '6u-battery-kit',
            label: 'Kit batteria rack 6U JKESS (JKLU)',
            description: 'Contenitore rack 19 pollici 6U per moduli 51,2V 16S LiFePO4 ($280–$599, senza celle).',
          },
        ],
        faqs: [
          {
            question: 'Dove posso scaricare il manuale ufficiale del box batteria JKESS?',
            answer: 'Apri la pagina Download e seleziona la categoria Kits per il manuale del box con ruote (JKLR) e la scheda tecnica 6U (JKLU).',
          },
          {
            question: 'Il manuale basta per confermare la compatibilità delle celle?',
            answer: 'No. Conferma sempre dimensioni esatte delle celle (280Ah–320Ah), poli, busbar, opzione BMS e protocollo inverter prima dell’acquisto.',
          },
          {
            question: 'JKESS fornisce anche i manuali BMS e LCD?',
            answer: 'Sì. I documenti per BMS JK-PB V19, display LCD e controllo alta tensione sono presenti nella libreria tecnica Download.',
          },
        ],
        related: [
          {
            href: '/downloads',
            label: 'Libreria Download JKESS',
            description: 'Manuali kit, schede tecniche, guide BMS, LCD e alta tensione.',
          },
          {
            href: '/battery-enclosures',
            label: 'Guida contenitori batteria LiFePO4',
            description: 'Confronta i formati con ruote JKLR e rack 6U JKLU.',
          },
          {
            href: '/battery-enclosures/16kwh-lifepo4',
            label: 'Contenitore batteria LiFePO4 16kWh',
            description: 'Guida alla configurazione 51,2V 16S con celle 314Ah/320Ah.',
          },
        ],
      },
      'battery-enclosures': {
        eyebrow: 'Scelta contenitore batteria',
        title: 'Contenitori Batteria LiFePO4 e Kit Assemblaggio 51,2V 15kWh/16kWh',
        seoTitle: 'Contenitori Batteria LiFePO4 51,2V (Kit 15kWh/16kWh)',
        description:
          'Ordina kit contenitori LiFePO4 51,2V 15kWh/16kWh in lamiera d’acciaio zincato (280Ah–320Ah). Con ruote ($300–$599) e rack 6U ($280–$599), spedizione UE gratuita. Senza celle.',
        intro:
          'Un kit contenitore batteria offre la struttura in lamiera d’acciaio zincato e l’hardware di integrazione selezionato per costruire un accumulo LiFePO4 da 51,2V. Progettato per installatori e integratori che acquistano separatamente celle 280Ah–320Ah.',
        highlights: [
          { label: 'Tensione sistema', value: '51,2V 16S bassa tensione LiFePO4' },
          { label: 'Celle compatibili', value: '280Ah–320Ah prismatiche LFP' },
          { label: 'Capacità assemblata', value: '15kWh o 16kWh dopo montaggio' },
          { label: 'Opzioni kit', value: 'Solo contenitore, +LCD e BMS o CCS' },
        ],
        sections: [
          {
            title: 'Cosa include un kit contenitore batteria JKESS?',
            paragraphs: [
              'La fornitura dipende dalla variante scelta: Solo contenitore (JKLR015D / JKLU015D) include cassa in lamiera d’acciaio zincato e minuteria meccanica. Contenitore + LCD + BMS (JKLR010D / JKLU010D) aggiunge display LCD 4,3" e BMS JK-PB V19 (200A / bilanciamento attivo 2A); la Versione CCS (JKLR020D / JKLU020D) integra anche la busbar CCS.',
              'Le celle batteria non sono incluse. Inverter, caricatore, interruttori esterni, cablaggio esterno e installazione in sito restano esclusi.',
            ],
          },
          {
            title: 'Scegliere tra contenitore con ruote (JKLR) e rack 6U (JKLU)',
            paragraphs: [
              'Parti sempre dalle dimensioni reali delle celle, dallo spazio disponibile e dal protocollo inverter anziché dalla sola capacità nominale.',
            ],
            bullets: [
              'Serie con ruote JKLR (835 × 400 × 280 mm, IP54, $300 / $400 / $599 CCS): pratica posa mobile a pavimento in locale tecnico o garage.',
              'Serie rack 6U JKLU (735 × 420 × 270 mm, IP20, $280 / $499 / $599 CCS): pensata per armadi rack standard 19 pollici.',
              'Verifica protocollo CAN 2.0 / RS485 inverter, aerazione, raggio di curvatura cavi e portata pavimento.',
            ],
          },
        ],
        products: [
          {
            slug: 'battery-kit',
            label: 'Kit batteria con ruote (JKLR)',
            description: 'Contenitore IP54 in lamiera d’acciaio zincato con ruote per 51,2V 15kWh/16kWh ($300–$599, senza celle).',
          },
          {
            slug: '6u-battery-kit',
            label: 'Kit batteria rack 6U (JKLU)',
            description: 'Contenitore rack 19 pollici 6U per moduli 51,2V 16S LiFePO4 ($280–$599, senza celle).',
          },
        ],
        faqs: [
          {
            question: 'Le celle LiFePO4 sono incluse nei kit contenitore?',
            answer: 'No. Tutti i kit contenitore JKESS sono forniti senza celle; le celle compatibili 280Ah–320Ah vanno acquistate separatamente.',
          },
          {
            question: 'Quale materiale utilizza JKESS per i contenitori?',
            answer: 'Entrambe le serie JKLR e JKLU sono costruite in robusta lamiera d’acciaio zincato.',
          },
          {
            question: 'La spedizione in Italia e in UE è gratuita?',
            answer: 'Sì, la spedizione standard è gratuita in 26 Paesi UE con cambio EUR bloccato al checkout.',
          },
        ],
        related: [
          {
            href: '/battery-enclosures/16kwh-lifepo4',
            label: 'Contenitore batteria LiFePO4 16kWh',
            description: 'Guida dettagliata per celle 51,2V 16S 314Ah–320Ah.',
          },
          {
            href: '/battery-box-manual',
            label: 'Manuale box batteria e download',
            description: 'Manuali JKLR/JKLU, schede tecniche e documentazione BMS.',
          },
          {
            href: '/europe/italy-lifepo4-battery-kit',
            label: 'Kit batteria LiFePO4 con spedizione in Italia',
            description: 'Spedizione UE gratuita, checkout diretto e preventivi per l’Italia.',
          },
        ],
      },
      'commercial-ess-cabinet-manufacturer': {
        eyebrow: 'Fornitura ESS C&I',
        title: 'Produttore di Armadi ESS C&I e Fornitura B2B su Progetto',
        seoTitle: 'Produttore Armadio ESS C&I e Fornitore B2B su Preventivo',
        description:
          'Diretto fabbrica: armadi ESS C&I ad alta tensione configurabili (64,3–261 kWh, raffreddamento aria/liquido, PCS, EMS, BMS). Richiedi un preventivo B2B JKESS.',
        intro:
          'Gli acquirenti industriali alla ricerca di un produttore di armadi ESS C&I necessitano di una specifica tecnica scritta completa. Un preventivo B2B definisce capacità utile, potenza AC, PCS, EMS, BMS, raffreddamento, sicurezza antincendio, conformità locale e logistica.',
        highlights: [
          { label: 'Obiettivo ricerca', value: 'Produttore armadi ESS C&I' },
          { label: 'Gamma capacità', value: 'circa 64,3 kWh – 261 kWh configurabile' },
          { label: 'Ambito sistema', value: 'Moduli, PCS, EMS, BMS, raffreddamento' },
          { label: 'Canale ordine', value: 'Esclusivamente su preventivo progetto' },
        ],
        sections: [
          {
            title: 'Cosa deve definire un preventivo per armadio ESS C&I',
            paragraphs: [
              'L’armadio ESS C&I non ha un prezzo fisso online perché capacità, potenza PCS, raffreddamento, certificazioni di rete e trasporto dipendono dal singolo impianto.',
            ],
            bullets: [
              'Applicazione: peak shaving, autoconsumo fotovoltaico, backup carichi critici, ricarica EV o gestione domanda.',
              'Dati sito: Paese, tensione di rete, temperatura ambiente, altitudine, ingombri e accessibilità.',
              'Dati commerciali: Incoterms, certificazioni richieste, garanzia, messa in servizio e quantità.',
            ],
          },
          {
            title: 'Armadio integrato oppure hardware BMS alta tensione',
            paragraphs: [
              'Scegli l’armadio configurato quando occorre un sistema coordinato chiavi in mano. Gli integratori che progettano rack propri possono ordinare separatamente le centraline BMS alta tensione JKESS (HV-BC150 / HV-BC250 / HV-B6U).',
            ],
          },
        ],
        products: [
          {
            slug: 'tness-ci-ess-cabinet',
            label: 'Armadio ESS C&I Alta Tensione (Su preventivo)',
            description: 'Piattaforma commerciale configurabile da 64,3 kWh a 261 kWh per progetti C&I.',
          },
          {
            slug: 'high-voltage-kit',
            label: 'Kit BMS Alta Tensione JKESS (BCU-B3 / BMU-H5-16)',
            description: 'Centraline master e slave 100A/200A per rack ESS personalizzati.',
          },
        ],
        faqs: [
          {
            question: 'Perché l’armadio ESS C&I non ha un prezzo fisso online?',
            answer: 'Capacità, potenza PCS, raffreddamento ad aria o liquido, documentazione e trasporto variano in base al progetto e richiedono preventivo scritto.',
          },
          {
            question: 'Quali dati servono per un preventivo ESS C&I?',
            answer: 'Invia capacità target, potenza AC, Paese del sito, dati di rete, profilo d’uso, preferenza di raffreddamento e quantità.',
          },
          {
            question: 'JKESS fornisce anche centraline BMS alta tensione singole?',
            answer: 'Sì, le scatole master BCU (HV-BC150 / HV-BC250) e slave BMU (HV-B6U) sono ordinabili separatamente.',
          },
        ],
        related: [
          {
            href: '/guides/bcu-vs-bmu',
            label: 'Guida BCU vs BMU alta tensione',
            description: 'Ruoli master e slave nei sistemi BMS per rack ESS.',
          },
          {
            href: '/products/tness-ci-ess-cabinet',
            label: 'Dettagli Armadio ESS C&I Alta Tensione',
            description: 'Panoramica tecnica e richiesta di preventivo B2B.',
          },
          {
            href: '/downloads',
            label: 'Download tecnici e cataloghi',
            description: 'Schede prodotto, manuali e documenti di comunicazione.',
          },
        ],
      },
    },
    specificationPages: {
      'battery-enclosures/16kwh-lifepo4': {
        eyebrow: 'Contenitore batteria classe 16kWh',
        title: 'Contenitore Batteria LiFePO4 16kWh per Celle 280Ah–320Ah (51,2V)',
        seoTitle: 'Contenitore Batteria LiFePO4 16kWh (Kit 51,2V 16S)',
        description:
          'Contenitore LiFePO4 51,2V 16kWh in lamiera d’acciaio zincato per celle 16S 280Ah–320Ah (314Ah/320Ah). Ruote ($300–$599) o rack 6U ($280–$599). Senza celle.',
        intro:
          'Un contenitore LiFePO4 classe 16kWh è scelto per progetti a 51,2V con 16 celle da 314Ah o 320Ah per massimizzare l’energia nominale in un singolo box. L’energia deriva dalle celle acquistate separatamente; JKESS fornisce il contenitore in lamiera d’acciaio zincato e l’opzione BMS JK-PB V19 + LCD.',
        highlights: [
          { label: 'Piattaforma', value: 'Assemblaggio 51,2V 16S LiFePO4' },
          { label: 'Classe capacità', value: 'circa 16kWh con celle 314Ah/320Ah' },
          { label: 'Formato', value: 'Con ruote JKLR o rack 6U JKLU' },
          { label: 'Comunicazione', value: 'CAN 2.0 / RS485 con BMS JK-PB V19' },
        ],
        sections: [
          {
            title: 'Quando valutare una configurazione da 16kWh',
            paragraphs: [
              'Una batteria 16S da 314Ah (circa 16,08 kWh nominali) assicura maggiore autonomia di backup e autoconsumo fotovoltaico. L’energia AC utilizzabile dipende da profondità di scarica, efficienza inverter, riserva e temperatura.',
            ],
          },
          {
            title: 'Verificare sempre le dimensioni esatte delle celle',
            paragraphs: [
              'Le serie JKLR e JKLU supportano celle prismatiche LiFePO4 da 280Ah a 320Ah, ma larghezza, altezza, profondità e interasse poli variano tra i produttori.',
            ],
            bullets: [
              'Confronta il disegno dimensionale delle celle 314Ah/320Ah prima dell’ordine.',
              'Verifica busbar (o busbar CCS integrata in JKLR020D / JKLU020D), isolanti e compressione.',
              'Conferma corrente continua/picco con BMS JK-PB V19 (200A), protezioni, cavi e inverter.',
              'Le celle batteria non sono incluse e vanno acquistate separatamente.',
            ],
          },
        ],
        products: [
          {
            slug: 'battery-kit',
            label: 'Kit batteria con ruote (JKLR010D/015D/020D)',
            description: 'Contenitore mobile IP54 51,2V 15kWh/16kWh ($300–$599, senza celle).',
          },
          {
            slug: '6u-battery-kit',
            label: 'Kit batteria rack 6U (JKLU010D/015D/020D)',
            description: 'Alternativa rack 19 pollici 6U ($280–$599, senza celle).',
          },
        ],
        faqs: [
          {
            question: 'Quali celle realizzano una batteria da 16kWh?',
            answer: '16 celle LiFePO4 3,2V 314Ah in serie (51,2V) forniscono circa 16,08 kWh nominali. Controlla sempre le dimensioni esatte delle celle prima dell’ordine.',
          },
          {
            question: 'Le celle sono incluse nel contenitore 16kWh?',
            answer: 'No. Il kit include il contenitore in lamiera d’acciaio zincato e l’opzione BMS/LCD/CCS scelta; le celle si acquistano a parte.',
          },
          {
            question: 'La spedizione in Italia e nell’UE è gratuita?',
            answer: 'Sì, spedizione standard gratuita in 26 Paesi UE con cambio EUR bloccato al checkout.',
          },
        ],
        related: [
          {
            href: '/battery-enclosures',
            label: 'Tutti i contenitori batteria LiFePO4',
            description: 'Confronta i modelli con ruote JKLR e rack 6U JKLU.',
          },
          {
            href: '/battery-box-manual',
            label: 'Manuale box batteria e download',
            description: 'Scarica manuali ufficiali e schede tecniche.',
          },
        ],
      },
    },
    guides: {
      'bcu-vs-bmu': {
        eyebrow: 'Architettura BMS alta tensione',
        title: 'BCU vs BMU: Ruoli in un Sistema BMS ad Alta Tensione',
        seoTitle: 'Guida BCU vs BMU: Ruoli nel BMS ad Alta Tensione',
        description:
          'Scopri cosa fa una BMU (unità di monitoraggio celle) rispetto a una BCU master nei rack BMS alta tensione: dimensionamento, CAN/RS485/isoSPI e kit HV JKESS.',
        summary:
          'Un BMS ad alta tensione suddivide il controllo tra un master di rack (BCU) e schede slave di modulo (BMU). La BCU coordina il rack e dialoga con PCS/EMS, mentre le BMU rilevano tensioni e temperature di ogni cella.',
        sections: [
          {
            title: 'Cosa fa una BCU (Battery Control Unit)',
            paragraphs: [
              'La BCU è il controllore master di rack (come JKESS BCU-B3 in HV-BC150 100A o HV-BC250 200A). Raccoglie i dati dalle BMU, gestisce contattori e precarica, controlla l’isolamento e comunica limiti e allarmi a PCS o EMS via CAN o RS485.',
            ],
          },
          {
            title: 'Cosa fa una BMU (Battery Monitoring Unit)',
            paragraphs: [
              'La BMU opera a livello di modulo o gruppo celle (come JKESS BMU-H5-16 nella slave box HV-B6U). Misura le singole tensioni cellulari (±5 mV) e temperature, esegue bilanciamento attivo 2A e invia i dati alla BCU tramite isoSPI o CAN.',
            ],
          },
          {
            title: 'Perché la distinzione conta in fase di acquisto',
            paragraphs: [
              'Una singola centralina master o slave non costituisce un sistema batteria completo. Un rack funzionante richiede la combinazione adeguata di BCU, più BMU, contattori, sensori, cablaggi e comunicazione PCS/EMS verificata.',
            ],
            bullets: [
              'Definisci numero celle in serie, moduli, tensione rack e corrente continua/picco (100A vs 200A).',
              'Verifica i protocolli CAN/RS485 di PCS ed EMS prima dell’ordine.',
              'Prevedi controllo isolamento (≥20 MΩ), interlock HV, arresto di emergenza e precarica.',
            ],
          },
        ],
        takeaways: [
          'BCU = controllore master di rack (HV-BC150 / HV-BC250); BMU = monitoraggio celle di modulo (BMU-H5-16 / HV-B6U).',
          'Il numero di BMU dipende dalla topologia celle/moduli, non solo dalla potenza del rack.',
          'Una singola scatola master o slave non include celle, moduli, rack, PCS o EMS.',
          'La compatibilità PCS/EMS va sempre verificata su protocolli e firmware.',
        ],
        faqs: [
          {
            question: 'Cosa significa BMU in un sistema batteria?',
            answer: 'BMU sta per Battery Monitoring Unit: l’unità slave di modulo che misura tensioni e temperature cellulari e le trasmette alla BCU.',
          },
          {
            question: 'Qual è la differenza tra BCU e BMU?',
            answer: 'La BCU è il master di rack per contattori, precarica, isolamento e dialogo PCS/EMS; la BMU è lo slave di modulo per misura e bilanciamento celle.',
          },
          {
            question: 'Quante BMU servono in un rack alta tensione?',
            answer: 'Dipende dal numero totale di celle in serie, dalla suddivisione in moduli e dai canali per BMU (16 celle per BMU-H5-16).',
          },
          {
            question: 'Una BMU è uguale a un BMS completo?',
            answer: 'No. La BMU è un componente del BMS completo, che comprende anche BCU, sensori, contattori, cablaggi e firmware configurato.',
          },
        ],
        relatedLinks: [
          { href: '/products/high-voltage-kit', label: 'Kit BMS Alta Tensione JKESS (100A / 200A)' },
          { href: '/commercial-ess-cabinet-manufacturer', label: 'Fornitura Armadi ESS C&I' },
          { href: '/downloads', label: 'Download e schede BMS Alta Tensione' },
        ],
      },
    },
  },
  pl: {
    manualCheckoutStrip: {
      eyebrow: 'Sprzęt do zakupu bezpośredniego',
      heading: 'Zamów zestawy obudów baterii JKESS 51,2V LiFePO4',
      metaNote: 'Ogniwa nie są zawarte · Bezpłatna wysyłka standardowa w UE',
      casterName: 'Zestaw obudowy baterii z kółkami (51,2V 15kWh/16kWh · JKLR)',
      casterSummary: 'Sama obudowa ($300) · +LCD i BMS ($400) · Wersja CCS ($599)',
      rackName: 'Zestaw obudowy rack 6U (51,2V 15kWh/16kWh · JKLU)',
      rackSummary: 'Sama obudowa ($280) · +LCD i BMS ($499) · Wersja CCS ($599)',
      cardFooter: 'Ogniwa nie są zawarte · Darmowa wysyłka UE · Kurs EUR blokowany przy płatności',
    },
    nonBrandPages: {
      'battery-box-manual': {
        eyebrow: 'Dokumentacja obudów JKESS',
        title: 'Instrukcja Obudowy Baterii JKESS i Pliki do Pobrania 6U / na Kółkach',
        seoTitle: 'Instrukcja Obudowy Baterii JKESS i Pliki 51,2V',
        description:
          'Pobierz oficjalne instrukcje JKESS, specyfikacje JKLR/JKLU 51,2V 15kWh/16kWh oraz poradniki BMS JK-PB V19 i LCD lub zamów zestawy z bezpłatną wysyłką do UE.',
        intro:
          'Instalatorzy i twórcy magazynów DIY potrzebują właściwej instrukcji JKESS przed montażem, okablowaniem lub ofertą. Ta strona prowadzi bezpośrednio do plików serii z kółkami (JKLR010D/015D/020D), rack 6U (JKLU010D/015D/020D) oraz dokumentacji BMS JK-PB V19 i wyświetlacza LCD.',
        highlights: [
          { label: 'Fraza główna', value: 'Instrukcja obudowy baterii JKESS' },
          { label: 'Objęte modele', value: 'JKLR010D/015D/020D oraz JKLU010D/015D/020D' },
          { label: 'Platforma i BMS', value: '51,2V 16S LiFePO4 · JK-PB V19 BMS' },
          { label: 'Następny krok', value: 'Pobierz pliki lub zamów zestawy' },
        ],
        sections: [
          {
            title: 'Którą instrukcję wybrać dla swojej obudowy JKESS?',
            paragraphs: [
              'Dla stojącej serii na kółkach z ocynkowanej blachy stalowej (JKLR010D z LCD 4,3" + BMS JK-PB V19, JKLR015D sama obudowa, JKLR020D wersja CCS) wybierz instrukcję obudowy na kółkach. Dla serii rack 19 cali 6U (JKLU010D, JKLU015D, JKLU020D) pobierz specyfikację 6U.',
              'Jeśli projekt obejmuje także konfigurację CAN 2.0 / RS485 BMS JK-PB V19, ekrany LCD 4,3" lub sterowniki wysokiego napięcia BCU-B3 / BMU-H5-16 (HV-BC150 / HV-BC250 / HV-B6U), zapoznaj się z plikami akcesoriów i HV razem ze stroną produktu.',
            ],
            bullets: [
              'Dopasuj kod modelu przed pobraniem: JKLR010D/015D/020D (kółka, IP54) lub JKLU010D/015D/020D (rack 6U, IP20).',
              'Sprawdź wymiary ogniw 16S 280Ah–320Ah LiFePO4, wariant BMS, protokół CAN/RS485 falownika i prowadzenie przewodów.',
              'Ogniwa baterii nie są zawarte w żadnym zestawie obudowy JKESS.',
            ],
          },
          {
            title: 'Kiedy skontaktować się z JKESS przed montażem?',
            paragraphs: [
              'Instrukcja nie zastępuje potwierdzenia projektu. Prześlij model ogniw, model falownika, ilość i kraj dostawy przy projektach dla klientów lub zamówieniach hurtowych. Standardowa wysyłka do Polski i 25 innych krajów UE jest bezpłatna.',
            ],
          },
        ],
        products: [
          {
            slug: 'battery-kit',
            label: 'Zestaw obudowy baterii JKESS z kółkami (JKLR)',
            description: 'Mobilna obudowa IP54 z ocynkowanej blachy stalowej dla 51,2V 15kWh/16kWh ($300–$599, bez ogniw).',
          },
          {
            slug: '6u-battery-kit',
            label: 'Zestaw obudowy rack 6U JKESS (JKLU)',
            description: 'Obudowa rack 19 cali 6U do modułów 51,2V 16S LiFePO4 ($280–$599, bez ogniw).',
          },
        ],
        faqs: [
          {
            question: 'Gdzie pobrać oficjalną instrukcję obudowy baterii JKESS?',
            answer: 'Otwórz stronę Pobieranie i kategorię Kits, aby pobrać instrukcję obudowy z kółkami (JKLR) oraz specyfikację 6U (JKLU).',
          },
          {
            question: 'Czy sama instrukcja wystarczy do potwierdzenia dopasowania ogniw?',
            answer: 'Nie. Zawsze zweryfikuj dokładne wymiary ogniw (280Ah–320Ah), rozstaw biegunów, szyny zbiorcze, wariant BMS i protokół falownika.',
          },
          {
            question: 'Czy JKESS udostępnia instrukcje BMS JK-PB V19 i LCD?',
            answer: 'Tak. Dokumenty dotyczące BMS, wyświetlacza LCD oraz sterowników wysokiego napięcia znajdują się w bibliotece Pobieranie.',
          },
        ],
        related: [
          {
            href: '/downloads',
            label: 'Biblioteka plików do pobrania JKESS',
            description: 'Instrukcje zestawów, karty katalogowe, BMS, LCD i dokumenty HV.',
          },
          {
            href: '/battery-enclosures',
            label: 'Przewodnik po obudowach baterii LiFePO4',
            description: 'Porównaj obudowy z kółkami JKLR i rack 6U JKLU.',
          },
          {
            href: '/battery-enclosures/16kwh-lifepo4',
            label: 'Obudowa baterii LiFePO4 16kWh',
            description: 'Planowanie magazynu 51,2V 16S z ogniwami 314Ah/320Ah.',
          },
        ],
      },
      'battery-enclosures': {
        eyebrow: 'Dobór obudowy baterii',
        title: 'Obudowy Baterii LiFePO4 i Zestawy Montażowe 51,2V 15kWh/16kWh',
        seoTitle: 'Obudowy Baterii LiFePO4 51,2V (Zestawy 15kWh/16kWh)',
        description:
          'Zamów zestawy obudów LiFePO4 51,2V 15kWh/16kWh z ocynkowanej blachy stalowej (280Ah–320Ah). Z kółkami ($300–$599) i rack 6U ($280–$599), darmowa wysyłka UE. Bez ogniw.',
        intro:
          'Zestaw obudowy baterii zapewnia konstrukcję z ocynkowanej blachy stalowej oraz wybrane podzespoły integracyjne do budowy magazynu LiFePO4 51,2V. Przeznaczony dla instalatorów i integratorów kupujących kompatybilne ogniwa 280Ah–320Ah oddzielnie.',
        highlights: [
          { label: 'Napięcie systemu', value: '51,2V 16S niskonapięciowe LiFePO4' },
          { label: 'Kompatybilne ogniwa', value: '280Ah do 320Ah pryzmatyczne LFP' },
          { label: 'Pojemność po montażu', value: '15kWh lub 16kWh po instalacji ogniw' },
          { label: 'Opcje zestawu', value: 'Sama obudowa, +LCD i BMS lub CCS' },
        ],
        sections: [
          {
            title: 'Co zawiera zestaw obudowy baterii JKESS?',
            paragraphs: [
              'Zakres zależy od wybranego wariantu: Sama obudowa (JKLR015D / JKLU015D) to konstrukcja z ocynkowanej blachy stalowej i osprzęt mechaniczny. Obudowa + LCD + BMS (JKLR010D / JKLU010D) dodaje ekran LCD 4,3" i BMS JK-PB V19 (200A / aktywny balanser 2A); Wersja CCS (JKLR020D / JKLU020D) obejmuje również zintegrowaną szynę CCS.',
              'Ogniwa baterii nie są zawarte. Falownik, ładowarka, zewnętrzne zabezpieczenia, okablowanie zewnętrzne i montaż nie wchodzą w skład zestawu.',
            ],
          },
          {
            title: 'Obudowa z kółkami (JKLR) czy rack 6U (JKLU)?',
            paragraphs: [
              'Zawsze zaczynaj od dokładnych wymiarów ogniw, dostępnej przestrzeni i wymagań komunikacyjnych falownika zamiast samej pojemności nominalnej.',
            ],
            bullets: [
              'Seria na kółkach JKLR (835 × 400 × 280 mm, IP54, $300 / $400 / $599 CCS): wygodne ustawienie na podłodze w domu lub warsztacie.',
              'Seria rack 6U JKLU (735 × 420 × 270 mm, IP20, $280 / $499 / $599 CCS): przeznaczona do szaf rack 19 cali.',
              'Zweryfikuj protokół CAN 2.0 / RS485 falownika, wentylację, promień gięcia przewodów i nośność podłoża.',
            ],
          },
        ],
        products: [
          {
            slug: 'battery-kit',
            label: 'Zestaw obudowy baterii z kółkami (JKLR)',
            description: 'Obudowa IP54 z ocynkowanej blachy stalowej na kółkach dla 51,2V 15kWh/16kWh ($300–$599, bez ogniw).',
          },
          {
            slug: '6u-battery-kit',
            label: 'Zestaw obudowy rack 6U (JKLU)',
            description: 'Obudowa rack 19 cali 6U dla modułów 51,2V 16S LiFePO4 ($280–$599, bez ogniw).',
          },
        ],
        faqs: [
          {
            question: 'Czy obudowy baterii JKESS zawierają ogniwa LiFePO4?',
            answer: 'Nie. Wszystkie zestawy obudów JKESS są dostarczane bez ogniw; kompatybilne ogniwa 280Ah–320Ah należy kupić osobno.',
          },
          {
            question: 'Z jakiego materiału wykonane są obudowy?',
            answer: 'Zarówno seria JKLR, jak i JKLU powstają z wytrzymałej ocynkowanej blachy stalowej.',
          },
          {
            question: 'Czy wysyłka do Polski i krajów UE jest bezpłatna?',
            answer: 'Tak, standardowa wysyłka do 26 krajów UE jest bezpłatna, a kurs EUR blokowany jest w momencie płatności.',
          },
        ],
        related: [
          {
            href: '/battery-enclosures/16kwh-lifepo4',
            label: 'Obudowa baterii LiFePO4 16kWh',
            description: 'Szczegółowy przewodnik dla ogniw 51,2V 16S 314Ah–320Ah.',
          },
          {
            href: '/battery-box-manual',
            label: 'Instrukcja obudowy baterii i pliki',
            description: 'Pobierz oficjalne instrukcje JKLR/JKLU i dokumenty BMS.',
          },
          {
            href: '/europe/poland-lifepo4-battery-kit',
            label: 'Zestaw baterii LiFePO4 z wysyłką do Polski',
            description: 'Darmowa wysyłka UE, zakup bezpośredni i oferty dla Polski.',
          },
        ],
      },
      'commercial-ess-cabinet-manufacturer': {
        eyebrow: 'Zaopatrzenie ESS C&I',
        title: 'Producent Szaf ESS C&I i Dostawy B2B na Zamówienie',
        seoTitle: 'Producent Szafy ESS C&I i Dostawca B2B na Ofertę',
        description:
          'Bezpośrednio od producenta: konfigurowalne szafy ESS C&I wysokiego napięcia (64,3–261 kWh, chłodzenie powietrzem/cieczą, PCS, EMS, BMS). Poproś o ofertę B2B JKESS.',
        intro:
          'Klienci poszukujący producenta komercyjnych i przemysłowych szaf ESS potrzebują kompletnej specyfikacji projektowej. Oferta B2B określa pojemność użytkową, moc AC, PCS, EMS, BMS, chłodzenie, ochronę przeciwpożarową, dokumentację sieciową i logistykę.',
        highlights: [
          { label: 'Profil zakupu', value: 'Producent szaf ESS C&I' },
          { label: 'Zakres pojemności', value: 'ok. 64,3 kWh do 261 kWh konfiguracja' },
          { label: 'Zakres systemu', value: 'Moduły, PCS, EMS, BMS, chłodzenie' },
          { label: 'Ścieżka zamówienia', value: 'Wyłącznie na pisemną ofertę' },
        ],
        sections: [
          {
            title: 'Co powinna określać oferta na szafę ESS C&I',
            paragraphs: [
              'Szafa ESS C&I nie ma stałej ceny online, ponieważ pojemność, moc PCS, sposób chłodzenia, certyfikacja i transport zależą od konkretnego obiektu.',
            ],
            bullets: [
              'Zastosowanie: redukcja szczytów mocy (peak shaving), autokonsumpcja PV, zasilanie awaryjne, wsparcie ładowarek EV.',
              'Dane obiektu: kraj, napięcie sieci, temperatura otoczenia, wysokość, miejsce posadowienia i dostęp serwisowy.',
              'Warunki handlowe: Incoterms, wymagane certyfikaty, gwarancja, wsparcie uruchomienia i wolumen.',
            ],
          },
          {
            title: 'Kompletna szafa ESS a oddzielny sprzęt BMS wysokiego napięcia',
            paragraphs: [
              'Wybierz skonfigurowaną szafę ESS, gdy potrzebujesz spójnego systemu. Doświadczeni integratorzy projektujący własne racki wysokiego napięcia mogą zamówić oddzielne sterowniki BMS wysokiego napięcia JKESS (HV-BC150 / HV-BC250 / HV-B6U).',
            ],
          },
        ],
        products: [
          {
            slug: 'tness-ci-ess-cabinet',
            label: 'Szafa ESS C&I Wysokiego Napięcia (Na ofertę)',
            description: 'Konfigurowalna platforma komercyjna od 64,3 kWh do 261 kWh dla projektów C&I.',
          },
          {
            slug: 'high-voltage-kit',
            label: 'Zestaw BMS Wysokiego Napięcia JKESS (BCU-B3 / BMU-H5-16)',
            description: 'Skrzynki master i slave 100A/200A do własnych racków ESS.',
          },
        ],
        faqs: [
          {
            question: 'Dlaczego szafa ESS C&I nie ma stałej ceny w sklepie online?',
            answer: 'Pojemność, moc PCS, chłodzenie powietrzem lub cieczą, dokumentacja i fracht są zależne od projektu i wyceniane indywidualnie.',
          },
          {
            question: 'Jakie dane przesłać do wyceny szafy ESS C&I?',
            answer: 'Podaj docelową pojemność, moc AC, kraj instalacji, parametry sieci, zastosowanie, preferowane chłodzenie i liczbę sztuk.',
          },
          {
            question: 'Czy JKESS dostarcza także pojedyncze skrzynki BMS wysokiego napięcia?',
            answer: 'Tak, skrzynki master BCU (HV-BC150 / HV-BC250) i slave BMU (HV-B6U) są dostępne oddzielnie.',
          },
        ],
        related: [
          {
            href: '/guides/bcu-vs-bmu',
            label: 'Poradnik BCU vs BMU w BMS wysokiego napięcia',
            description: 'Porównaj role master i slave w komercyjnych rackach ESS.',
          },
          {
            href: '/products/tness-ci-ess-cabinet',
            label: 'Szczegóły Szafy ESS C&I',
            description: 'Przegląd techniczny i zapytanie ofertowe B2B.',
          },
          {
            href: '/downloads',
            label: 'Pliki do pobrania i katalogi',
            description: 'Karty katalogowe, instrukcje i dokumenty komunikacyjne.',
          },
        ],
      },
    },
    specificationPages: {
      'battery-enclosures/16kwh-lifepo4': {
        eyebrow: 'Obudowa baterii klasy 16kWh',
        title: 'Obudowa Baterii LiFePO4 16kWh dla Ogniw 280Ah–320Ah (51,2V)',
        seoTitle: 'Obudowa Baterii LiFePO4 16kWh (Zestaw 51,2V 16S)',
        description:
          'Obudowa LiFePO4 51,2V 16kWh z ocynkowanej blachy stalowej dla ogniw 16S 280Ah–320Ah (314Ah/320Ah). Z kółkami ($300–$599) lub rack 6U ($280–$599). Bez ogniw.',
        intro:
          'Obudowa LiFePO4 klasy 16kWh wybierana jest do instalacji niskonapięciowych 51,2V opartych na 16 ogniwach 314Ah lub 320Ah, zapewniając wysoką pojemność nominalną w jednej skrzynce. Energię gromadzą kupowane oddzielnie ogniwa; JKESS dostarcza obudowę z ocynkowanej blachy stalowej oraz opcjonalny BMS JK-PB V19 + LCD.',
        highlights: [
          { label: 'Platforma', value: 'Montaż 51,2V 16S LiFePO4' },
          { label: 'Klasa pojemności', value: 'ok. 16kWh z ogniwami 314Ah/320Ah' },
          { label: 'Format', value: 'Na kółkach JKLR lub rack 6U JKLU' },
          { label: 'Komunikacja', value: 'CAN 2.0 / RS485 z BMS JK-PB V19' },
        ],
        sections: [
          {
            title: 'Kiedy wybrać konfigurację 16kWh',
            paragraphs: [
              'Pakiet 16S z ogniwami 314Ah (ok. 16,08 kWh nominalnie) zapewnia dłuższy czas podtrzymania i większą autokonsumpcję z fotowoltaiki. Rzeczywista energia użyteczna AC zależy od głębokości rozładowania, sprawności falownika, rezerwy i temperatury.',
            ],
          },
          {
            title: 'Zawsze sprawdzaj dokładne wymiary ogniw',
            paragraphs: [
              'Serie JKLR i JKLU obsługują pryzmatyczne ogniwa LiFePO4 280Ah–320Ah, jednak szerokość, wysokość, głębokość i rozstaw biegunów różnią się między producentami.',
            ],
            bullets: [
              'Zweryfikuj rysunek wymiarowy swoich ogniw 314Ah/320Ah przed zamówieniem.',
              'Potwierdź szyny zbiorcze (lub zintegrowaną CCS w JKLR020D / JKLU020D), izolację i docisk ogniw.',
              'Dopasuj prąd ciągły i szczytowy do BMS JK-PB V19 (200A), zabezpieczeń, kabli i falownika.',
              'Ogniwa baterii nie są zawarte i należy je kupić osobno.',
            ],
          },
        ],
        products: [
          {
            slug: 'battery-kit',
            label: 'Zestaw obudowy baterii z kółkami (JKLR010D/015D/020D)',
            description: 'Mobilna obudowa IP54 51,2V 15kWh/16kWh ($300–$599, bez ogniw).',
          },
          {
            slug: '6u-battery-kit',
            label: 'Zestaw obudowy rack 6U (JKLU010D/015D/020D)',
            description: 'Alternatywa rack 19 cali 6U ($280–$599, bez ogniw).',
          },
        ],
        faqs: [
          {
            question: 'Jakie ogniwa tworzą magazyn 16kWh w tej obudowie?',
            answer: '16 ogniw LiFePO4 3,2V 314Ah połączonych szeregowo (51,2V) daje ok. 16,08 kWh nominalnie. Przed zamówieniem potwierdź dokładne wymiary ogniw.',
          },
          {
            question: 'Czy ogniwa są zawarte w obudowie 16kWh?',
            answer: 'Nie. Zestaw obejmuje obudowę z ocynkowanej blachy stalowej oraz wybraną opcję BMS/LCD/CCS; ogniwa kupuje się osobno.',
          },
          {
            question: 'Czy wysyłka do Polski i UE jest bezpłatna?',
            answer: 'Tak, wysyłka standardowa do 26 krajów UE jest bezpłatna, a kurs EUR blokowany jest w checkout.',
          },
        ],
        related: [
          {
            href: '/battery-enclosures',
            label: 'Wszystkie obudowy baterii LiFePO4',
            description: 'Porównaj modele z kółkami JKLR i rack 6U JKLU.',
          },
          {
            href: '/battery-box-manual',
            label: 'Instrukcja obudowy baterii i pliki',
            description: 'Pobierz oficjalne instrukcje i karty katalogowe.',
          },
        ],
      },
    },
    guides: {
      'bcu-vs-bmu': {
        eyebrow: 'Architektura BMS wysokiego napięcia',
        title: 'BCU vs BMU: Role w Systemie BMS Wysokiego Napięcia',
        seoTitle: 'Poradnik BCU vs BMU: Role w BMS Wysokiego Napięcia',
        description:
          'Poznaj różnicę między BMU (jednostką monitorującą ogniwa) a kontrolerem master BCU w rackach BMS wysokiego napięcia: dobór, CAN/RS485/isoSPI i zestawy HV JKESS.',
        summary:
          'BMS wysokiego napięcia dzieli sterowanie na kontroler master na poziomie racka (BCU) oraz moduły slave (BMU). BCU koordynuje rack i komunikuje się z PCS/EMS, natomiast BMU mierzą napięcia i temperatury poszczególnych ogniw.',
        sections: [
          {
            title: 'Co robi BCU (Battery Control Unit)',
            paragraphs: [
              'BCU jest kontrolerem master na poziomie racka (np. JKESS BCU-B3 w HV-BC150 100A lub HV-BC250 200A). Zbiera dane z BMU, steruje stycznikami i układem pre-charge, kontroluje rezystancję izolacji oraz komunikuje limity i alarmy do PCS lub EMS przez CAN albo RS485.',
            ],
          },
          {
            title: 'Co robi BMU (Battery Monitoring Unit)',
            paragraphs: [
              'BMU pracuje na poziomie modułu lub grupy ogniw (np. JKESS BMU-H5-16 w skrzynce slave HV-B6U). Mierzy napięcia pojedynczych ogniw (±5 mV) i temperatury, realizuje aktywne balansowanie 2A i przesyła pomiary do BCU przez isoSPI lub CAN.',
            ],
          },
          {
            title: 'Dlaczego to rozróżnienie jest kluczowe przy zakupie',
            paragraphs: [
              'Pojedyncza skrzynka master lub slave nie stanowi kompletnego magazynu wysokiego napięcia. Działający rack wymaga właściwego zestawu BCU, kilku BMU, styczników, czujników, wiązek i zweryfikowanej komunikacji PCS/EMS.',
            ],
            bullets: [
              'Określ liczbę ogniw w szeregu, liczbę modułów, napięcie racka oraz prąd ciągły/szczytowy (100A vs 200A).',
              'Zweryfikuj dokumentację protokołów CAN/RS485 dla PCS i EMS przed zakupem.',
              'Zaplanuj kontrolę izolacji (≥20 MΩ), blokadę HV, wyłącznik awaryjny i obwód pre-charge.',
            ],
          },
        ],
        takeaways: [
          'BCU = kontroler master racka (HV-BC150 / HV-BC250); BMU = monitoring ogniw modułu (BMU-H5-16 / HV-B6U).',
          'Liczba BMU wynika z topologii ogniw i modułów, nie wyłącznie z mocy racka.',
          'Pojedyncza skrzynka master lub slave nie zawiera ogniw, modułów, racków, PCS ani EMS.',
          'Kompatybilność PCS/EMS należy zawsze potwierdzić w oparciu o protokoły i firmware.',
        ],
        faqs: [
          {
            question: 'Co oznacza BMU w systemie bateryjnym?',
            answer: 'BMU oznacza Battery Monitoring Unit — moduł slave mierzący napięcia i temperatury ogniw i przesyłający je do kontrolera master BCU.',
          },
          {
            question: 'Jaka jest różnica między BCU a BMU?',
            answer: 'BCU to master racka sterujący stycznikami, pre-charge, izolacją i komunikacją PCS/EMS; BMU to slave modułu odpowiadający za pomiar i balansowanie ogniw.',
          },
          {
            question: 'Ile modułów BMU wymaga rack wysokiego napięcia?',
            answer: 'Liczba zależy od łącznej liczby ogniw w szeregu, podziału na moduły i liczby kanałów na BMU (16 ogniw dla BMU-H5-16).',
          },
          {
            question: 'Czy BMU to to samo co kompletny BMS?',
            answer: 'Nie. BMU jest jednym z elementów pełnego systemu BMS, który wymaga również BCU, czujników, styczników, wiązek i skonfigurowanego firmware.',
          },
        ],
        relatedLinks: [
          { href: '/products/high-voltage-kit', label: 'Zestaw BMS Wysokiego Napięcia JKESS (100A / 200A)' },
          { href: '/commercial-ess-cabinet-manufacturer', label: 'Dostawy Szaf ESS C&I' },
          { href: '/downloads', label: 'Pliki i karty katalogowe BMS Wysokiego Napięcia' },
        ],
      },
    },
  },
}
