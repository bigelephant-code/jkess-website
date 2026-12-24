import type { FullLocalizedProductEntry } from '@/lib/product-localizations-eu-west'

const ES_SHIPPING_SENTENCE =
  ' Las direcciones de entrega en la UE incluyen envío estándar gratuito; algunos destinos fuera de la UE tienen una tarifa fija de 150 USD por pedido.'
const IT_SHIPPING_SENTENCE =
  ' Gli indirizzi di consegna nell’UE includono la spedizione standard gratuita; alcune destinazioni extra UE prevedono una tariffa fissa di 150 USD per ordine.'
const PL_SHIPPING_SENTENCE =
  ' Adresy dostawy w UE obejmują bezpłatną wysyłkę standardową; wybrane kierunki poza UE mają stałą opłatę 150 USD za zamówienie.'

export const euSouthEastProductLocalizations: Record<'es' | 'it' | 'pl', Record<string, FullLocalizedProductEntry>> = {
  es: {
    'battery-kit': {
      product: {
        name: 'Kit de batería JKESS con ruedas',
        categoryLabel: 'Caja de batería LiFePO4 con ruedas',
        tagline: 'Caja móvil de 51,2V LiFePO4 (JKLR010D/015D/020D) con BMS y pantalla LCD opcionales',
        description:
          'El kit de batería JKESS con ruedas (serie JKLR010D / JKLR015D / JKLR020D) es una caja robusta de chapa de acero galvanizado para ensamblar una batería móvil LiFePO4 de 51,2 V 16S. Admite celdas de 280 Ah a 320 Ah para configuraciones de 15 kWh o 16 kWh una vez instaladas las celdas. Elija Solo caja, Caja + LCD + BMS o Versión CCS. Las celdas de batería no están incluidas.',
        included: [
          'Caja resistente de chapa de acero galvanizado (IP54) con 4 ruedas reforzadas (2 con freno)',
          'Componentes mecánicos internos, láminas aislantes y herrajes según la opción elegida',
          'Pantalla táctil LCD de 4,3 pulgadas y BMS JK-PB V19 (200A / balanceo activo 2A) en Caja + LCD + BMS o Versión CCS',
          'Barra colectora CCS integrada y manta térmica exclusivamente en la Versión CCS (JKLR020D)',
          'Lista de empaque estándar y documentación técnica aplicable',
        ],
        notIncluded: [
          'Celdas de batería LiFePO4 (se compran por separado)',
          'Inversor, cargador, interruptor automático externo y cableado externo',
          'Montaje, instalación y puesta en marcha en sitio',
          'Cualquier componente no indicado en la variante seleccionada o lista de empaque',
        ],
        features: [
          'Cuatro ruedas de alta resistencia (dos con freno) para facilitar el movimiento y la colocación',
          'Carcasa de chapa de acero galvanizado con diseño de protección IP54',
          'Compatible con celdas prismáticas LiFePO4 3,2V 16S (280Ah, 304Ah, 314Ah, 320Ah)',
          'Opción de BMS JK-PB V19 (200A / balanceo activo 2A) y pantalla LCD de 4,3 pulgadas',
          'Comunicación CAN 2.0 y RS485 con inversores cuando se elige el paquete con BMS',
          'Diseñado para sistemas ensamblados de 51,2 V y 15 kWh o 16 kWh',
          'Diseño escalable en paralelo según inversor, BMS, protecciones y cableado',
          'Garantía de 1 año para el hardware suministrado por JKESS',
        ],
        specs: [
          { key: 'Serie de modelos', value: 'JKLR010D (LCD + BMS) / JKLR015D (Solo caja) / JKLR020D (CCS)' },
          { key: 'Tipo de producto', value: 'Kit de caja de batería y hardware de ensamblaje' },
          { key: 'Tensión nominal', value: '51,2 V (configuración ensamblada 16S LiFePO4)' },
          { key: 'Capacidad ensamblada admitida', value: '15 kWh / 16 kWh tras instalar celdas compatibles' },
          { key: 'Celdas de batería incluidas', value: 'No' },
          { key: 'Opciones del kit', value: 'Solo caja / Caja + LCD + BMS / Versión CCS' },
          { key: 'Celdas compatibles', value: 'LFP (LiFePO4) de 280 Ah a 320 Ah' },
          { key: 'Opción BMS', value: 'JK-PB V19 BMS (200 A / balanceo activo 2 A, CAN 2.0 / RS485)' },
          { key: 'Material de la caja', value: 'Chapa de acero galvanizado, diseño IP54' },
          { key: 'Dimensiones', value: '835 × 400 × 280 mm' },
          { key: 'Peso', value: 'aprox. 27–29 kg bruto vacío según variante' },
          { key: 'Movilidad', value: '4 ruedas reforzadas, 2 con freno' },
          { key: 'Comunicación', value: 'CAN 2.0 / RS485 con opción BMS compatible' },
          { key: 'Garantía', value: '1 año en hardware suministrado' },
        ],
      },
      useCases: {
        applications: [
          'Autoconsumo solar residencial y respaldo eléctrico de 51,2 V LiFePO4',
          'Sistemas móviles de batería para talleres, fincas y pequeños comercios',
          'Proyectos donde conviene una caja vertical sobre ruedas fácil de posicionar',
        ],
        compatibleSystems: [
          'Sistemas de baterías LiFePO4 de baja tensión de 51,2 V (16S)',
          'Inversores híbridos con comunicación CAN 2.0 o RS485',
          'Celdas prismáticas LFP de 280 Ah a 320 Ah',
        ],
        selectionNotes: [
          'Elija Caja + LCD + BMS (JKLR010D) si requiere monitoreo y protección integrados.',
          'Elija Solo caja (JKLR015D) cuando suministre su propio BMS y electrónica.',
          'Las celdas de batería no están incluidas en ninguna variante.',
        ],
      },
      seoContent: {
        projectFit:
          'Este kit de caja con ruedas en chapa de acero galvanizado está pensado para instaladores y montadores de baterías LiFePO4 de 51,2 V (15–16 kWh) con opción de BMS JK-PB V19.',
        installationNotes: [
          'Confirme las dimensiones exactas de sus celdas (173,7 × 71,7 × 207,2 mm), protocolo del inversor y cableado antes del montaje.',
          'Deje espacio suficiente para el movimiento de ruedas, curvatura de cables y ventilación.',
          'Coloque las placas aislantes epoxi incluidas entre celdas y paredes metálicas.',
        ],
        procurementNotes: [
          'Indique capacidad prevista, modelo de celda, inversor y país de destino para verificar compatibilidad.',
          'Para pedidos por volumen u OEM, solicite una cotización escrita.',
        ],
      },
      faqs: [
        {
          question: '¿Incluye celdas de batería el kit JKESS con ruedas?',
          answer: 'No. El precio cubre solo la caja de chapa de acero galvanizado y la electrónica de la variante seleccionada (LCD/BMS/CCS). Las celdas LiFePO4 280Ah–320Ah se compran por separado.',
        },
        {
          question: '¿Qué diferencia hay entre JKLR015D, JKLR010D y JKLR020D?',
          answer: 'JKLR015D es solo la caja ($300), JKLR010D añade pantalla LCD de 4,3" y BMS JK-PB V19 ($400), y JKLR020D incorpora el sistema de barras CCS integrado ($599).',
        },
        {
          question: '¿El envío a España y la Unión Europea es gratuito?',
          answer: 'Sí, las direcciones de entrega en la UE cuentan con envío estándar gratuito (1–3 días laborables de preparación + 7–35 días de tránsito) y conversión diaria a EUR al finalizar la compra.',
        },
        {
          question: '¿JKESS puede verificar la compatibilidad con mi inversor?',
          answer: 'Sí. Envíe marca, modelo y versión de firmware del inversor para validar el protocolo CAN 2.0 o RS485.',
        },
      ],
      purchaseNotice: {
        title: 'Las celdas de batería no están incluidas',
        description:
          'Esta oferta cubre únicamente la caja y el hardware BMS/LCD/CCS de la opción seleccionada. Las celdas LiFePO4 compatibles deben comprarse por separado.',
        schemaValue: 'No — las celdas de batería LiFePO4 compatibles se venden por separado',
        metadataSentence: 'Las celdas de batería no están incluidas.',
      },
      shippingMetadataSentence: ES_SHIPPING_SENTENCE,
    },
    '6u-battery-kit': {
      product: {
        name: 'Kit de batería JKESS 6U (Rack 19 pulgadas)',
        categoryLabel: 'Caja de batería rack 6U',
        tagline: 'Caja rack 19 pulgadas 6U (JKLU010D/015D/020D) para LiFePO4 51,2V con BMS y LCD opcionales',
        description:
          'El kit de batería JKESS 6U (serie JKLU010D / JKLU015D / JKLU020D) es una caja de montaje en rack de 19 pulgadas en chapa de acero galvanizado para construir un módulo LiFePO4 51,2 V 16S compacto (15 kWh tras instalar celdas compatibles de 280Ah–320Ah). Elija Solo caja, Caja + LCD + BMS o Versión CCS. Las celdas no están incluidas.',
        included: [
          'Caja rack 6U de chapa de acero galvanizado para armarios estándar de 19 pulgadas',
          'Piezas mecánicas internas y tornillería según el paquete elegido',
          'Pantalla LCD táctil de 4,3 pulgadas y BMS JK-PB V19 en Caja + LCD + BMS (JKLU010D) o Versión CCS (JKLU020D)',
          'Barra colectora CCS integrada y manta térmica solo en la Versión CCS (JKLU020D)',
          'Lista de empaque estándar y documentación técnica',
        ],
        notIncluded: [
          'Celdas de batería LiFePO4',
          'Armario rack externo de 19 pulgadas, inversor, cargador, protecciones y cables externos',
          'Montaje, instalación y puesta en marcha en sitio',
          'Componentes no listados en la variante o lista de empaque',
        ],
        features: [
          'Formato rack 6U para armarios estándar de 19 pulgadas y salas técnicas',
          'Compatible con módulos ensamblados de 51,2 V 15 kWh (16S 280Ah–320Ah)',
          'Estructura de chapa de acero galvanizado (IP20 para interior)',
          'Opción de BMS JK-PB V19 (200A / balanceo activo 2A) y pantalla LCD de 4,3 pulgadas',
          'Comunicación CAN 2.0 / RS485 con inversores híbridos compatibles',
          'Diseño modular preparado para ampliación en paralelo',
          'Acceso frontal para mantenimiento, terminales de potencia y configuración',
          'Garantía de 1 año en hardware suministrado por JKESS',
        ],
        specs: [
          { key: 'Modelo', value: 'JKLU010D (LCD + BMS) / JKLU015D (Solo caja) / JKLU020D (CCS)' },
          { key: 'Tipo de producto', value: 'Kit de caja de batería rack 6U y hardware de montaje' },
          { key: 'Capacidad ensamblada admitida', value: '15 kWh tras instalar celdas compatibles' },
          { key: 'Celdas de batería incluidas', value: 'No' },
          { key: 'Tensión nominal', value: '51,2 V (configuración ensamblada 16S LiFePO4)' },
          { key: 'Opciones del kit', value: 'Solo caja / Caja + LCD + BMS / Versión CCS' },
          { key: 'Formato', value: 'Montaje en rack 6U, 19 pulgadas' },
          { key: 'Química compatible', value: 'LiFePO4 (280 Ah a 320 Ah)' },
          { key: 'Opción BMS', value: 'JK-PB V19 BMS (200 A / balanceo activo 2 A, CAN 2.0 / RS485)' },
          { key: 'Comunicación', value: 'CAN 2.0 / RS485 con opción BMS compatible' },
          { key: 'Pantalla', value: 'Pantalla táctil LCD de 4,3 pulgadas opcional' },
          { key: 'Temperatura de operación', value: '-20 °C a +60 °C (según componentes)' },
          { key: 'Caja y protección', value: 'Chapa de acero galvanizado, IP20 interior' },
          { key: 'Dimensiones', value: '715 × 472 × 270 mm' },
          { key: 'Peso', value: 'aprox. 23–25 kg vacío según variante' },
          { key: 'Garantía', value: '1 año en hardware suministrado' },
        ],
      },
      useCases: {
        applications: [
          'Almacenamiento solar residencial y comercial en rack de 19 pulgadas',
          'Respaldo para telecomunicaciones y salas de equipos',
          'Sistemas aislados o híbridos con crecimiento modular',
        ],
        compatibleSystems: [
          'Armarios y racks estándar de 19 pulgadas',
          'Plataformas LiFePO4 de 51,2 V',
          'Inversores y monitoreo con CAN 2.0 o RS485',
        ],
        selectionNotes: [
          'Elija Caja + LCD + BMS (JKLU010D) para electrónica integrada.',
          'Elija Solo caja (JKLU015D) si adquiere el BMS por separado.',
          'La capacidad de 15 kWh requiere instalar celdas LiFePO4 compatibles.',
        ],
      },
      seoContent: {
        projectFit:
          'El kit de batería 6U JKESS ofrece una caja rack de 19 pulgadas en chapa de acero galvanizado para ensamblar módulos LiFePO4 de 51,2 V compactos y escalables.',
        installationNotes: [
          'Verifique la profundidad del armario, la capacidad de carga de las guías y la ventilación.',
          'Planifique direcciones DIP en paralelo, protecciones DC y cableado.',
          'Confirme el protocolo CAN o RS485 con el inversor antes de la puesta en marcha.',
        ],
        procurementNotes: [
          'Comparta diseño del rack, cantidad de módulos, modelo de inversor y especificaciones de celda.',
          'Seleccione la Versión CCS (JKLU020D) para una integración de barras colectoras simplificada.',
        ],
      },
      faqs: [
        {
          question: '¿El kit 6U incluye las celdas de batería?',
          answer: 'No. Los 15 kWh corresponden al módulo ensamblado con celdas LiFePO4 280Ah–320Ah adquiridas por separado.',
        },
        {
          question: '¿Se incluye el armario rack de 19 pulgadas?',
          answer: 'No. El producto es el kit de caja 6U con la electrónica seleccionada; el armario externo y las celdas no están incluidos.',
        },
        {
          question: '¿Pueden conectarse varios módulos 6U en paralelo?',
          answer: 'Sí, una vez ensamblados con celdas compatibles y BMS JK-PB, respetando los límites de inversor, protecciones y cableado.',
        },
        {
          question: '¿Cuáles son los precios de las opciones 6U?',
          answer: 'Solo caja (JKLU015D) $280, Caja + LCD + BMS (JKLU010D) $499 y Versión CCS (JKLU020D) $599, con envío estándar gratuito en la UE.',
        },
      ],
      purchaseNotice: {
        title: 'Las celdas de batería no están incluidas',
        description:
          'Esta oferta incluye únicamente la caja 6U y el hardware BMS/LCD/CCS indicado para la variante elegida. Las celdas LiFePO4 se venden por separado.',
        schemaValue: 'No — las celdas de batería LiFePO4 compatibles se venden por separado',
        metadataSentence: 'Las celdas de batería no están incluidas.',
      },
      shippingMetadataSentence: ES_SHIPPING_SENTENCE,
    },
    'high-voltage-kit': {
      product: {
        name: 'Kit BMS de alta tensión JKESS (BCU y BMU)',
        categoryLabel: 'Hardware BMS de alta tensión',
        tagline: 'Cajas maestras BCU-B3 (HV-BC150/HV-BC250) y esclavas BMU-H5-16 (HV-B6U) para ESS',
        description:
          'El kit de alta tensión JKESS suministra hardware de control BMS modular para racks de almacenamiento comercial. Seleccione una caja de control maestra BCU de 100A o 200A (HV-BC150 / HV-BC250) o una caja esclava BMU (HV-B6U). El precio corresponde únicamente a esa caja seleccionada. Celdas, módulos, racks, PCS y EMS no están incluidos.',
        included: [
          'La caja de control maestra BCU 100A/200A (HV-BC150 / HV-BC250) o esclava BMU (HV-B6U) seleccionada',
          'Electrónica integrada de medición, control y comunicación del modelo elegido',
          'Accesorios estándar y documentación según la lista de empaque',
          'Orientación técnica de configuración con base en los datos del proyecto',
        ],
        notIncluded: [
          'Celdas, módulos y paquetes de batería completos',
          'Cajas maestras o esclavas adicionales no seleccionadas',
          'Racks, cableado de alta tensión, contactores, PCS, EMS e inversor',
          'Ingeniería de sistema, instalación y puesta en marcha en sitio salvo cotización',
        ],
        features: [
          'Control maestro BCU-B3 con diseño orientado a ISO 26262 y detección de 1500V',
          'Control esclavo BMU-H5-16 con precisión ±5mV y balanceo activo bidireccional de 2A',
          'Estimación SOC / SOH / SOP según el modelo de batería',
          'Lectura de 9 a 16 celdas en serie y 8 canales de temperatura por esclavo',
          'Soporte OTA remoto y monitoreo IoT según la arquitectura del sistema',
          'Monitoreo de aislamiento ≥20 MΩ y enclavamiento de alta tensión (HVIL)',
          'Comunicación CAN ×2, RS485 ×4 e isoSPI en cadena para PCS y EMS',
          'Compatible con baterías LFP, NMC, LMO y LTO',
        ],
        specs: [
          { key: 'Serie de modelos', value: 'HV-BC150 (Maestra 100A) / HV-BC250 (Maestra 200A) / HV-B6U (Esclava)' },
          { key: 'Tipo de producto', value: 'Hardware de control BMS de alta tensión' },
          { key: 'Alcance del pedido', value: 'Una caja maestra o esclava seleccionada por unidad pedida' },
          { key: 'Batería incluida', value: 'No' },
          { key: 'Control maestro', value: 'BCU-B3 — diseño orientado a ISO 26262, detección 1500V' },
          { key: 'Control esclavo', value: 'BMU-H5-16 — 16 celdas, balanceo activo 2A' },
          { key: 'Precisión de voltaje', value: '±5 mV (BMU) / ≤1 % voltaje total BCU' },
          { key: 'Detección de corriente', value: '-300 A a +300 A, precisión ≤1 %' },
          { key: 'Aislamiento', value: '≥20 MΩ, enclavamiento de alta tensión (HVIL)' },
          { key: 'Comunicación', value: 'CAN ×2 / RS485 ×4 / isoSPI en cadena' },
          { key: 'Peso', value: '18,1 kg (HV-BC150) / 22,9 kg (HV-BC250) / 19,7 kg (HV-B6U)' },
          { key: 'Temperatura de operación', value: '-25 °C a +85 °C' },
        ],
      },
      useCases: {
        applications: [
          'Sistemas comerciales e industriales de almacenamiento de energía en alta tensión',
          'Racks de baterías integrados con PCS y EMS mediante coordinación BCU/BMU',
          'Clústeres de alta tensión con balanceo activo de 2A y supervisión remota',
        ],
        compatibleSystems: [
          'Arquitecturas de control de alta tensión de 100A o 200A',
          'Equipos PCS y EMS por CAN, RS485 o isoSPI',
          'Químicas LFP, NMC, LMO y LTO',
        ],
        selectionNotes: [
          'Cada precio listado cubre una sola caja maestra o esclava seleccionada.',
          'Confirme las cantidades de BCU y BMU según la topología del rack.',
          'Celdas, racks, PCS y EMS se suministran por separado.',
        ],
      },
      seoContent: {
        projectFit:
          'El kit BMS de alta tensión JKESS está diseñado para integradores que desarrollan racks comerciales de alta tensión con arquitectura maestra BCU-B3 y esclava BMU-H5-16.',
        installationNotes: [
          'Verifique tensión total, serie de celdas, corriente y cantidad de cajas BCU/BMU antes de pedir.',
          'Separe físicamente las rutas de alta tensión, comunicación y circuito HVIL.',
          'Valide los protocolos CAN, RS485 o isoSPI con el fabricante del PCS/EMS.',
        ],
        procurementNotes: [
          'Elija 100A (HV-BC150) para corrientes moderadas o 200A (HV-BC250) para mayor demanda de potencia.',
          'Envíe diagrama unifilar y modelo de PCS para revisión técnica previa.',
        ],
      },
      faqs: [
        {
          question: '¿Qué incluye el precio del kit de alta tensión?',
          answer: 'Solo la caja maestra BCU de 100A/200A ($1.020 / $1.180) o la caja esclava BMU ($390 / $420) seleccionada. No incluye celdas, racks, PCS ni EMS.',
        },
        {
          question: '¿Cuántas cajas BCU y BMU necesita un rack?',
          answer: 'Normalmente una maestra BCU por rack y varias esclavas BMU según el número de celdas en serie y la configuración modular.',
        },
        {
          question: '¿Cómo elegir entre 100A y 200A?',
          answer: 'Según la corriente continua y pico, tensión del pack, potencia del PCS, condiciones térmicas y protecciones eléctricas.',
        },
        {
          question: '¿Puede JKESS confirmar la compatibilidad con mi PCS o EMS?',
          answer: 'Sí. Envíe modelo de PCS/EMS, protocolo y diagrama del proyecto para revisión de CAN, RS485 o isoSPI.',
        },
      ],
      purchaseNotice: {
        title: 'No incluye celdas ni paquetes de batería',
        description:
          'Esta oferta cubre únicamente la caja de control BMS de alta tensión seleccionada (BCU maestra o BMU esclava). Celdas, módulos y paquetes completos se venden por separado.',
        schemaValue: 'No — celdas, módulos y paquetes de batería completos se venden por separado',
        metadataSentence: 'No incluye celdas ni paquetes de batería.',
      },
      shippingMetadataSentence: ES_SHIPPING_SENTENCE,
    },
    'tness-ci-ess-cabinet': {
      product: {
        name: 'Armario ESS C&I de alta tensión',
        categoryLabel: 'Armario ESS C&I configurable',
        tagline: 'Armario de almacenamiento configurado bajo proyecto para industria y comercio (64,3–261 kWh)',
        description:
          'El armario ESS C&I de alta tensión JKESS es una plataforma exterior IP55 configurable de 64,3 kWh a 261 kWh con refrigeración por aire o líquido. La cotización firmada define el alcance exacto de módulos de batería, BMS, PCS, EMS, climatización, protección contra incendios y servicios.',
        included: [
          'Armario ESS y componentes integrados en fábrica especificados en la cotización del proyecto',
          'Módulos, BMS, PCS, EMS, refrigeración, protección contra incendios y monitoreo según cotización',
          'Ensamblaje y pruebas en fábrica para la configuración aprobada',
          'Documentación técnica y soporte remoto indicados en la oferta',
        ],
        notIncluded: [
          'Obra civil, cimentación, grúa y adecuación del emplazamiento salvo cotización',
          'Cableado AC/DC en sitio, celdas eléctricas, transformador y conexión a red salvo cotización',
          'Instalación en sitio, puesta en marcha y capacitación salvo cotización',
          'Flete, aranceles, impuestos o certificaciones no incluidos en la cotización escrita',
        ],
        features: [
          'Configuraciones de capacidad desde aprox. 64,3 kWh hasta 261 kWh por armario',
          'Arquitectura modular con módulos de batería de conexión rápida',
          'BMS de alta tensión integrado con balanceo activo según configuración',
          'Opciones de refrigeración inteligente por aire o por líquido',
          'Diseño exterior IP55 con protección anticorrosión hasta C4',
          'Protección eléctrica multinivel para redes comerciales e industriales',
          'Opciones de protección contra incendios a nivel de módulo y armario',
          'Monitoreo mediante WiFi, 4G, LAN, CAN, RS485 y Ethernet',
        ],
        specs: [
          { key: 'Tipo de producto', value: 'Armario ESS C&I configurado bajo pedido' },
          { key: 'Alcance final', value: 'Definido por la cotización de proyecto firmada' },
          { key: 'Rango de capacidad', value: '64,3 / 80,4 / 100,3 / 112,5 / 120,57 / 215,04 / 241 / 261 kWh' },
          { key: 'Refrigeración', value: 'Refrigeración inteligente por aire / refrigeración líquida' },
          { key: 'Química de batería', value: 'Celdas LFP 3,2 V 280 Ah / 314 Ah (según configuración)' },
          { key: 'Rango de potencia AC', value: '30 kW a 125 kW' },
          { key: 'Entrada fotovoltaica', value: '45,5 kW a 200 kW máx. (según configuración)' },
          { key: 'Rango de tensión DC', value: '165,5 V a 949 V (según configuración)' },
          { key: 'Eficiencia de ciclo', value: '≥88 % (según configuración)' },
          { key: 'Protección', value: 'Armario exterior IP55, hasta nivel anticorrosión C4' },
          { key: 'Comunicación', value: 'WiFi / 4G / LAN / CAN / RS485 / Ethernet' },
          { key: 'Temperatura de operación', value: '-20 °C a +55 °C' },
          { key: 'Dimensiones', value: '1050 × 1150 × 1820 mm a 1200 × 1490 × 2472 mm' },
          { key: 'Peso', value: '≤850 kg hasta aprox. 2700 kg (según configuración)' },
        ],
      },
      useCases: {
        applications: [
          'Recorte de picos de demanda (peak shaving) y optimización tarifaria industrial',
          'Respaldo energético para fábricas, hospitales, hoteles y centros comerciales',
          'Autoconsumo solar comercial y apoyo a estaciones de carga VE',
        ],
        compatibleSystems: [
          'Proyectos comerciales e industriales de 30 kW a 125 kW AC',
          'Instalaciones exteriores IP55 refrigeradas por aire o líquido',
          'Sistemas EMS con monitoreo WiFi, 4G, LAN, CAN, RS485 o Ethernet',
        ],
        selectionNotes: [
          'Solicite cotización cuando estén definidos capacidad, potencia AC, refrigeración y condiciones del sitio.',
          'La cotización firmada rige todos los equipos y servicios suministrados.',
          'Confirme normativa local, protección contra incendios y entrega durante el diseño.',
        ],
      },
      seoContent: {
        projectFit:
          'El armario ESS C&I de alta tensión ofrece una plataforma integrada de 64,3 a 261 kWh para proyectos industriales, EPC y desarrolladores energéticos.',
        installationNotes: [
          'Verifique ubicación exterior, cimentación, distancias de ventilación y protección contra incendios.',
          'Seleccione refrigeración por aire o líquido según ciclos diarios, clima y densidad de potencia.',
          'Coordine PCS, EMS, conexión a red y monitoreo en la etapa de ingeniería.',
        ],
        procurementNotes: [
          'Comparta capacidad objetivo, potencia AC, estándar de red, país y condiciones del sitio.',
          'La cotización confirmará módulos, PCS, EMS, refrigeración, documentación e Incoterm.',
        ],
      },
      faqs: [
        {
          question: '¿Por qué el armario ESS C&I no tiene un precio público fijo en línea?',
          answer: 'La capacidad (64,3–261 kWh), potencia PCS, refrigeración, normativas y logística varían en cada proyecto, por lo que se suministra exclusivamente bajo cotización.',
        },
        {
          question: '¿Puede configurarse para proyectos comerciales en Europa?',
          answer: 'Sí. Envíe país, requisitos de red, capacidad objetivo, potencia AC y documentación solicitada.',
        },
        {
          question: '¿Qué datos agilizan la cotización de un armario ESS?',
          answer: 'Capacidad objetivo, potencia AC, curva de carga, país, preferencia de refrigeración, requisitos de seguridad y alcance de entrega.',
        },
        {
          question: '¿Incluye transporte o instalación en obra?',
          answer: 'Solo cuando figure expresamente en la cotización escrita firmada.',
        },
      ],
      purchaseNotice: null,
    },
  },
  it: {
    'battery-kit': {
      product: {
        name: 'Kit box batteria JKESS con ruote',
        categoryLabel: 'Contenitore batteria LiFePO4 con ruote',
        tagline: 'Box mobile LiFePO4 51,2V (JKLR010D/015D/020D) con BMS e display LCD opzionali',
        description:
          'Il kit batteria JKESS con ruote (serie JKLR010D / JKLR015D / JKLR020D) è un contenitore robusto in lamiera d’acciaio zincato per assemblare un sistema LiFePO4 mobile da 51,2 V 16S. Supporta celle da 280 Ah a 320 Ah per configurazioni da 15 kWh o 16 kWh dopo il montaggio. Scegli Solo box, Box + LCD + BMS o Versione CCS. Le celle batteria non sono incluse.',
        included: [
          'Contenitore robusto in lamiera d’acciaio zincato (IP54) con 4 ruote pesanti (2 con freno)',
          'Parti meccaniche interne, lastre isolanti e viteria secondo la variante scelta',
          'Display touch LCD da 4,3 pollici e BMS JK-PB V19 (200A / bilanciamento attivo 2A) con Box + LCD + BMS o Versione CCS',
          'Busbar integrata CCS e tappetino riscaldante esclusivamente nella Versione CCS (JKLR020D)',
          'Packing list standard e documentazione tecnica applicabile',
        ],
        notIncluded: [
          'Celle batteria LiFePO4 (acquistabili separatamente)',
          'Inverter, caricabatterie, interruttore esterno e cablaggio esterno',
          'Assemblaggio, installazione e messa in servizio in loco',
          'Qualsiasi componente non indicato nella variante scelta o nella packing list finale',
        ],
        features: [
          'Quattro ruote robuste (due con freno) per spostamento e posizionamento agevoli',
          'Struttura in lamiera d’acciaio zincato con grado di protezione IP54',
          'Compatibile con celle prismatiche LiFePO4 3,2V 16S (280Ah, 304Ah, 314Ah, 320Ah)',
          'BMS JK-PB V19 opzionale (200A / bilanciamento attivo 2A) e schermo LCD da 4,3 pollici',
          'Comunicazione CAN 2.0 e RS485 con inverter con opzione BMS compatibile',
          'Progettato per sistemi assemblati da 51,2 V e 15 kWh o 16 kWh',
          'Configurazione espandibile in parallelo in base a inverter, BMS e protezioni',
          'Garanzia di 1 anno sull’hardware fornito da JKESS',
        ],
        specs: [
          { key: 'Serie modelli', value: 'JKLR010D (LCD + BMS) / JKLR015D (Solo box) / JKLR020D (CCS)' },
          { key: 'Tipo prodotto', value: 'Kit contenitore batteria e hardware di assemblaggio' },
          { key: 'Tensione nominale', value: '51,2 V (configurazione assemblata 16S LiFePO4)' },
          { key: 'Capacità assemblata supportata', value: '15 kWh / 16 kWh dopo installazione celle compatibili' },
          { key: 'Celle batteria incluse', value: 'No' },
          { key: 'Opzioni kit', value: 'Solo box / Box + LCD + BMS / Versione CCS' },
          { key: 'Celle compatibili', value: 'LFP (LiFePO4) da 280 Ah a 320 Ah' },
          { key: 'Opzione BMS', value: 'JK-PB V19 BMS (200 A / bilanciamento attivo 2 A, CAN 2.0 / RS485)' },
          { key: 'Materiale contenitore', value: 'Lamiera d’acciaio zincato, grado IP54' },
          { key: 'Dimensioni', value: '835 × 400 × 280 mm' },
          { key: 'Peso', value: 'ca. 27–29 kg lordo vuoto secondo variante' },
          { key: 'Mobilità', value: '4 ruote robuste, 2 con freno' },
          { key: 'Comunicazione', value: 'CAN 2.0 / RS485 con opzione BMS compatibile' },
          { key: 'Garanzia', value: '1 anno sull’hardware fornito' },
        ],
      },
      useCases: {
        applications: [
          'Accumulo fotovoltaico domestico e backup elettrico 51,2 V LiFePO4',
          'Sistemi batteria mobili per officine, baite e piccoli impianti commerciali',
          'Installazioni che richiedono un contenitore verticale facile da movimentare',
        ],
        compatibleSystems: [
          'Sistemi batteria LiFePO4 bassa tensione 51,2 V (16S)',
          'Inverter ibridi con protocolli CAN 2.0 o RS485',
          'Celle prismatiche LFP da 280 Ah a 320 Ah',
        ],
        selectionNotes: [
          'Scegli Box + LCD + BMS (JKLR010D) per protezione e monitoraggio integrati.',
          'Scegli Solo box (JKLR015D) se acquisti separatamente BMS ed elettronica.',
          'Le celle batteria non sono incluse in nessuna opzione.',
        ],
      },
      seoContent: {
        projectFit:
          'Questo kit contenitore con ruote in lamiera d’acciaio zincato è studiato per installatori e progetti di accumulo LiFePO4 51,2 V (15–16 kWh) con integrazione BMS JK-PB V19.',
        installationNotes: [
          'Verifica dimensioni delle celle (173,7 × 71,7 × 207,2 mm), protocollo inverter e percorso cavi prima del montaggio.',
          'Lascia spazio adeguato per le ruote, il raggio di curvatura dei cavi e la ventilazione.',
          'Inserisci le lastre isolanti epossidiche fornite tra celle e pareti metalliche.',
        ],
        procurementNotes: [
          'Condividi capacità target, modello celle, inverter e paese di destinazione per verifica tecnica.',
          'Per ordini multipli o OEM richiedi un preventivo scritto dedicato.',
        ],
      },
      faqs: [
        {
          question: 'Le celle batteria sono incluse nel kit JKESS con ruote?',
          answer: 'No. Il prezzo copre solo il contenitore in lamiera d’acciaio zincato e l’elettronica della variante scelta (LCD/BMS/CCS). Le celle LiFePO4 280Ah–320Ah si acquistano separatamente.',
        },
        {
          question: 'Qual è la differenza tra JKLR015D, JKLR010D e JKLR020D?',
          answer: 'JKLR015D è solo il box ($300), JKLR010D include LCD 4,3" e BMS JK-PB V19 ($400), mentre JKLR020D aggiunge il sistema busbar CCS integrato ($599).',
        },
        {
          question: 'La spedizione in Italia e nell’UE è gratuita?',
          answer: 'Sì, gli indirizzi di consegna nell’UE beneficiano della spedizione standard gratuita (1–3 giorni lavorativi preparazione + 7–35 giorni transito) con cambio EUR bloccato al checkout.',
        },
        {
          question: 'Potete confermare la compatibilità con il mio inverter?',
          answer: 'Sì, inviaci marca, modello e firmware dell’inverter per verificare la comunicazione CAN 2.0 o RS485.',
        },
      ],
      purchaseNotice: {
        title: 'Le celle batteria non sono incluse',
        description:
          'L’offerta include solo il contenitore e l’hardware BMS/LCD/CCS specificato per la variante scelta. Le celle LiFePO4 compatibili devono essere acquistate separatamente.',
        schemaValue: 'No — le celle batteria LiFePO4 compatibili sono vendute separatamente',
        metadataSentence: 'Le celle batteria non sono incluse.',
      },
      shippingMetadataSentence: IT_SHIPPING_SENTENCE,
    },
    '6u-battery-kit': {
      product: {
        name: 'Kit batteria JKESS 6U (Rack 19 pollici)',
        categoryLabel: 'Contenitore rack batteria 6U',
        tagline: 'Box rack 19 pollici 6U (JKLU010D/015D/020D) per LiFePO4 51,2V con BMS e LCD opzionali',
        description:
          'Il kit batteria JKESS 6U (serie JKLU010D / JKLU015D / JKLU020D) è un contenitore rack 19 pollici in lamiera d’acciaio zincato per assemblare un modulo LiFePO4 51,2 V 16S compatto (15 kWh con celle compatibili 280Ah–320Ah). Scegli Solo box, Box + LCD + BMS o Versione CCS. Le celle non sono incluse.',
        included: [
          'Contenitore rack 6U in lamiera d’acciaio zincato per armadi standard 19 pollici',
          'Parti meccaniche interne e fissaggi secondo il pacchetto scelto',
          'Display LCD touch 4,3 pollici e BMS JK-PB V19 con Box + LCD + BMS (JKLU010D) o Versione CCS (JKLU020D)',
          'Busbar integrata CCS e tappetino riscaldante solo nella Versione CCS (JKLU020D)',
          'Packing list standard e documentazione tecnica',
        ],
        notIncluded: [
          'Celle batteria LiFePO4',
          'Armadio rack esterno 19 pollici, inverter, caricabatterie e cablaggio esterno',
          'Assemblaggio, installazione e messa in servizio in loco',
          'Componenti non indicati nella packing list finale',
        ],
        features: [
          'Formato rack 6U standard 19 pollici per armadi accumulo e sale apparati',
          'Progettato per moduli assemblati 51,2 V 15 kWh (16S 280Ah–320Ah)',
          'Struttura in lamiera d’acciaio zincato (IP20 per interni)',
          'BMS JK-PB V19 opzionale (200A / bilanciamento attivo 2A) e LCD 4,3 pollici',
          'Comunicazione CAN 2.0 / RS485 con inverter ibridi compatibili',
          'Espansione modulare in parallelo su più unità rack',
          'Accesso frontale per manutenzione, morsetti di potenza e indirizzamento',
          'Garanzia di 1 anno sull’hardware JKESS fornito',
        ],
        specs: [
          { key: 'Modello', value: 'JKLU010D (LCD + BMS) / JKLU015D (Solo box) / JKLU020D (CCS)' },
          { key: 'Tipo prodotto', value: 'Kit contenitore batteria rack 6U e hardware di montaggio' },
          { key: 'Capacità assemblata supportata', value: '15 kWh dopo installazione celle compatibili' },
          { key: 'Celle batteria incluse', value: 'No' },
          { key: 'Tensione nominale', value: '51,2 V (configurazione assemblata 16S LiFePO4)' },
          { key: 'Opzioni kit', value: 'Solo box / Box + LCD + BMS / Versione CCS' },
          { key: 'Formato', value: 'Montaggio rack 6U, 19 pollici' },
          { key: 'Chimica compatibile', value: 'LiFePO4 (280 Ah a 320 Ah)' },
          { key: 'Opzione BMS', value: 'JK-PB V19 BMS (200 A / bilanciamento attivo 2 A, CAN 2.0 / RS485)' },
          { key: 'Comunicazione', value: 'CAN 2.0 / RS485 con opzione BMS compatibile' },
          { key: 'Display', value: 'Display touch LCD da 4,3 pollici opzionale' },
          { key: 'Temperatura operativa', value: '-20 °C a +60 °C (dipendente dai componenti)' },
          { key: 'Contenitore e protezione', value: 'Lamiera d’acciaio zincato, IP20 da interno' },
          { key: 'Dimensioni', value: '715 × 472 × 270 mm' },
          { key: 'Peso', value: 'ca. 23–25 kg vuoto secondo variante' },
          { key: 'Garanzia', value: '1 anno sull’hardware fornito' },
        ],
      },
      useCases: {
        applications: [
          'Accumulo solare residenziale e commerciale in rack 19 pollici',
          'Backup telecomunicazioni e sale apparati',
          'Sistemi off-grid o ibridi con espansione modulare',
        ],
        compatibleSystems: [
          'Armadi e rack standard da 19 pollici',
          'Piattaforme di accumulo LiFePO4 da 51,2 V',
          'Inverter e monitoraggio CAN 2.0 / RS485',
        ],
        selectionNotes: [
          'Scegli Box + LCD + BMS (JKLU010D) per elettronica integrata.',
          'Scegli Solo box (JKLU015D) per integrare un BMS fornito separatamente.',
          'La capacità di 15 kWh richiede celle LiFePO4 compatibili installate separatamente.',
        ],
      },
      seoContent: {
        projectFit:
          'Il kit batteria 6U JKESS è un contenitore rack 19 pollici in lamiera d’acciaio zincato progettato per moduli LiFePO4 51,2 V compatti e scalabili.',
        installationNotes: [
          'Verifica profondità dell’armadio, portata delle guide, flusso d’aria e accesso frontale.',
          'Pianifica indirizzamento in parallelo, interruttori DC e sezioni cavi.',
          'Verifica il protocollo CAN o RS485 con l’inverter in fase di messa in servizio.',
        ],
        procurementNotes: [
          'Fornisci layout del rack, numero di moduli, inverter e specifica celle.',
          'Scegli la Versione CCS (JKLU020D) per un cablaggio celle integrato.',
        ],
      },
      faqs: [
        {
          question: 'Le celle LiFePO4 sono incluse nel kit 6U?',
          answer: 'No. I 15 kWh si riferiscono al modulo completo dopo l’installazione di celle 280Ah–320Ah acquistate separatamente.',
        },
        {
          question: 'L’armadio rack 19 pollici è compreso nel kit?',
          answer: 'No. Il kit comprende il contenitore 6U e l’elettronica della variante selezionata.',
        },
        {
          question: 'Posso collegare più moduli 6U in parallelo?',
          answer: 'Sì, con celle compatibili e BMS JK-PB è possibile espandere il sistema in parallelo secondo le specifiche di inverter e protezioni.',
        },
        {
          question: 'Quali sono i prezzi delle versioni 6U?',
          answer: 'Solo box (JKLU015D) $280, Box + LCD + BMS (JKLU010D) $499 e Versione CCS (JKLU020D) $599, con spedizione standard UE gratuita.',
        },
      ],
      purchaseNotice: {
        title: 'Le celle batteria non sono incluse',
        description:
          'Questa offerta riguarda solo il contenitore 6U e l’hardware BMS/LCD/CCS della variante scelta. Le celle LiFePO4 sono vendute separatamente.',
        schemaValue: 'No — le celle batteria LiFePO4 compatibili sono vendute separatamente',
        metadataSentence: 'Le celle batteria non sono incluse.',
      },
      shippingMetadataSentence: IT_SHIPPING_SENTENCE,
    },
    'high-voltage-kit': {
      product: {
        name: 'Kit BMS ad alta tensione JKESS (BCU e BMU)',
        categoryLabel: 'Hardware BMS ad alta tensione',
        tagline: 'Centraline master BCU-B3 (HV-BC150/HV-BC250) e slave BMU-H5-16 (HV-B6U) per ESS',
        description:
          'Il kit ad alta tensione JKESS comprende hardware BMS modulare per sistemi commerciali di accumulo. Seleziona una singola centralina master BCU da 100A o 200A (HV-BC150 / HV-BC250) oppure una centralina slave BMU (HV-B6U). Il prezzo riguarda esclusivamente l’unità selezionata. Celle, moduli, rack, PCS ed EMS non sono inclusi.',
        included: [
          'La singola centralina master BCU 100A/200A (HV-BC150 / HV-BC250) o slave BMU (HV-B6U) scelta',
          'Hardware di misura, controllo e comunicazione integrato nel modello selezionato',
          'Accessori standard e documentazione secondo la packing list del modello',
          'Supporto di configurazione basato sui dati tecnici del progetto',
        ],
        notIncluded: [
          'Celle batteria, moduli batteria e pacchi batteria completi',
          'Ulteriori unità master o slave non selezionate nell’ordine',
          'Rack, cavi alta tensione, contattori, PCS, EMS e inverter',
          'Ingegneria di sistema, installazione e messa in servizio salvo preventivo',
        ],
        features: [
          'Master BCU-B3 orientata a ISO 26262 con rilevamento fino a 1500V',
          'Slave BMU-H5-16 con precisione ±5mV e bilanciamento attivo bidirezionale da 2A',
          'Stima SOC / SOH / SOP basata sul modello batteria',
          'Campionamento da 9 a 16 celle in serie e 8 canali temperatura per slave',
          'Supporto OTA remoto e monitoraggio IoT secondo l’architettura finale',
          'Monitoraggio isolamento ≥20 MΩ e circuito di interblocco alta tensione (HVIL)',
          'Interfacce CAN ×2, RS485 ×4 e isoSPI daisy-chain per PCS ed EMS',
          'Compatibile con chimiche LFP, NMC, LMO e LTO',
        ],
        specs: [
          { key: 'Serie modelli', value: 'HV-BC150 (Master 100A) / HV-BC250 (Master 200A) / HV-B6U (Slave)' },
          { key: 'Tipo prodotto', value: 'Hardware di controllo BMS ad alta tensione' },
          { key: 'Ambito ordine', value: 'Una singola unità master o slave selezionata per pezzo' },
          { key: 'Batteria inclusa', value: 'No' },
          { key: 'Controllo master', value: 'BCU-B3 — design orientato ISO 26262, rilevamento 1500V' },
          { key: 'Controllo slave', value: 'BMU-H5-16 — 16 celle, bilanciamento attivo 2A' },
          { key: 'Precisione tensione', value: '±5 mV (BMU) / ≤1 % tensione totale BCU' },
          { key: 'Rilevamento corrente', value: '-300 A a +300 A, precisione ≤1 %' },
          { key: 'Isolamento', value: '≥20 MΩ, interblocco alta tensione (HVIL)' },
          { key: 'Comunicazione', value: 'CAN ×2 / RS485 ×4 / isoSPI daisy-chain' },
          { key: 'Peso', value: '18,1 kg (HV-BC150) / 22,9 kg (HV-BC250) / 19,7 kg (HV-B6U)' },
          { key: 'Temperatura operativa', value: '-25 °C a +85 °C' },
        ],
      },
      useCases: {
        applications: [
          'Sistemi commerciali e industriali di accumulo ad alta tensione',
          'Rack batteria integrati con PCS ed EMS tramite coordinamento BCU/BMU',
          'Cluster ad alta tensione con bilanciamento attivo 2A e telecontrollo',
        ],
        compatibleSystems: [
          'Architetture BMS alta tensione da 100A o 200A',
          'Sistemi PCS/EMS con CAN, RS485 o isoSPI',
          'Sistemi LFP, NMC, LMO e LTO',
        ],
        selectionNotes: [
          'Ogni prezzo si riferisce alla singola centralina master o slave selezionata.',
          'Conferma le quantità di BCU e BMU in base alla topologia del rack.',
          'Celle, rack, PCS ed EMS non sono inclusi.',
        ],
      },
      seoContent: {
        projectFit:
          'Il kit BMS ad alta tensione JKESS è progettato per integratori che realizzano rack batteria commerciali con architettura master BCU-B3 e slave BMU-H5-16.',
        installationNotes: [
          'Conferma tensione totale, celle in serie, corrente e numero di unità BCU/BMU prima dell’ordine.',
          'Predisponi percorsi cavi isolati per alta tensione, comunicazione e circuito HVIL.',
          'Allinea i protocolli CAN, RS485 o isoSPI con PCS ed EMS.',
        ],
        procurementNotes: [
          'Scegli 100A (HV-BC150) per correnti moderate o 200A (HV-BC250) per potenze più elevate.',
          'Invia schema unifilare e modello PCS per verifica ingegneristica.',
        ],
      },
      faqs: [
        {
          question: 'Cosa è incluso nel prezzo del kit alta tensione?',
          answer: 'Solo la centralina master BCU 100A/200A ($1.020 / $1.180) o slave BMU ($390 / $420) scelta. Celle, rack, PCS ed EMS sono esclusi.',
        },
        {
          question: 'Quante unità BCU e BMU servono per un rack?',
          answer: 'Di norma una master BCU per rack e più slave BMU in funzione delle celle in serie e dei moduli.',
        },
        {
          question: 'Come scegliere tra 100A e 200A?',
          answer: 'In base a corrente continua e di picco, tensione di sistema, potenza PCS, termica e protezioni elettriche.',
        },
        {
          question: 'JKESS verifica la compatibilità PCS/EMS prima dell’acquisto?',
          answer: 'Sì, condividi modello PCS/EMS e protocollo per verificare interfacce CAN, RS485 o isoSPI.',
        },
      ],
      purchaseNotice: {
        title: 'Celle e pacchi batteria non inclusi',
        description:
          'Questa offerta copre solo la centralina BMS ad alta tensione selezionata (BCU master o BMU slave). Celle, moduli e pacchi completi sono venduti separatamente.',
        schemaValue: 'No — celle, moduli e pacchi batteria completi sono venduti separatamente',
        metadataSentence: 'Celle e pacchi batteria non inclusi.',
      },
      shippingMetadataSentence: IT_SHIPPING_SENTENCE,
    },
    'tness-ci-ess-cabinet': {
      product: {
        name: 'Armadio ESS C&I ad alta tensione',
        categoryLabel: 'Armadio ESS C&I configurabile',
        tagline: 'Armadio di accumulo configurato su progetto per applicazioni commerciali e industriali (64,3–261 kWh)',
        description:
          'L’armadio ESS C&I ad alta tensione JKESS è una piattaforma outdoor IP55 configurabile da circa 64,3 kWh a 261 kWh con raffreddamento ad aria o a liquido. Il preventivo firmato definisce esattamente moduli batteria, BMS, PCS, EMS, raffreddamento, antincendio e servizi inclusi.',
        included: [
          'Armadio ESS e componenti integrati in fabbrica elencati nel preventivo di progetto',
          'Moduli batteria, BMS, PCS, EMS, raffreddamento, antincendio e monitoraggio secondo preventivo',
          'Assemblaggio e collaudo in fabbrica per la configurazione scelta',
          'Documentazione tecnica e supporto remoto indicati in offerta',
        ],
        notIncluded: [
          'Opere civili, fondazioni, gru e preparazione sito salvo preventivo',
          'Cablaggio AC/DC di sito, quadri, trasformatore e connessione rete salvo preventivo',
          'Installazione in loco, commissioning e formazione salvo preventivo',
          'Trasporto, dazi, tasse o certificazioni non incluse nel preventivo scritto',
        ],
        features: [
          'Configurazioni di capacità da circa 64,3 kWh a 261 kWh per armadio',
          'Architettura modulare con moduli batteria a connessione rapida',
          'BMS alta tensione integrato con bilanciamento attivo dove applicabile',
          'Raffreddamento intelligente ad aria o a liquido',
          'Armadio da esterno IP55 con protezione anticorrosione fino a C4',
          'Protezione elettrica multilivello per reti industriali',
          'Opzioni antincendio a livello di modulo e di armadio',
          'Monitoraggio tramite WiFi, 4G, LAN, CAN, RS485 ed Ethernet',
        ],
        specs: [
          { key: 'Tipo prodotto', value: 'Armadio ESS C&I configurato su commessa' },
          { key: 'Ambito di fornitura', value: 'Definito dal preventivo di progetto firmato' },
          { key: 'Gamma capacità', value: '64,3 / 80,4 / 100,3 / 112,5 / 120,57 / 215,04 / 241 / 261 kWh' },
          { key: 'Opzioni raffreddamento', value: 'Raffreddamento intelligente ad aria / a liquido' },
          { key: 'Chimica batteria', value: 'Celle LFP 3,2 V 280 Ah / 314 Ah (secondo configurazione)' },
          { key: 'Potenza AC', value: '30 kW a 125 kW' },
          { key: 'Ingresso PV', value: '45,5 kW a 200 kW max. (secondo configurazione)' },
          { key: 'Tensione DC', value: '165,5 V a 949 V (secondo configurazione)' },
          { key: 'Efficienza di ciclo', value: '≥88 % (secondo configurazione)' },
          { key: 'Grado di protezione', value: 'Armadio esterno IP55, anticorrosione fino a C4' },
          { key: 'Comunicazione', value: 'WiFi / 4G / LAN / CAN / RS485 / Ethernet' },
          { key: 'Temperatura operativa', value: '-20 °C a +55 °C' },
          { key: 'Dimensioni', value: '1050 × 1150 × 1820 mm a 1200 × 1490 × 2472 mm' },
          { key: 'Peso', value: '≤850 kg fino a ca. 2700 kg (secondo configurazione)' },
        ],
      },
      useCases: {
        applications: [
          'Peak shaving e ottimizzazione dei costi energetici aziendali',
          'Backup per stabilimenti, ospedali, hotel e centri commerciali',
          'Autoconsumo fotovoltaico e supporto a stazioni di ricarica EV',
        ],
        compatibleSystems: [
          'Impianti commerciali e industriali da 30 kW a 125 kW AC',
          'Installazioni esterne IP55 raffreddate ad aria o a liquido',
          'Piattaforme EMS via WiFi, 4G, LAN, CAN, RS485 o Ethernet',
        ],
        selectionNotes: [
          'Richiedi un preventivo definendo capacità, potenza AC, raffreddamento e condizioni del sito.',
          'Il preventivo firmato definisce in modo vincolante fornitura e servizi.',
          'Verifica anticipatamente requisiti antincendio, connessione rete e certificazioni.',
        ],
      },
      seoContent: {
        projectFit:
          'L’armadio ESS C&I ad alta tensione offre una soluzione integrata da 64,3 a 261 kWh per EPC, aziende e sviluppatori di progetti di accumulo.',
        installationNotes: [
          'Verifica posa esterna, platea, spazi di ventilazione, temperatura ambiente e antincendio.',
          'Seleziona aria o liquido in base a densità di potenza, cicli giornalieri e clima.',
          'Coordina PCS, EMS, rete e monitoraggio durante la progettazione.',
        ],
        procurementNotes: [
          'Invia capacità target, potenza AC, standard di rete, paese e foto sito.',
          'Il preventivo confermerà moduli, PCS, EMS, raffreddamento, documentazione e Incoterm.',
        ],
      },
      faqs: [
        {
          question: 'Perché l’armadio ESS C&I non ha un prezzo fisso online?',
          answer: 'Capacità (64,3–261 kWh), potenza PCS, raffreddamento, documentazione e logistica variano per ogni progetto; la fornitura avviene quindi solo su preventivo.',
        },
        {
          question: 'Può essere configurato per progetti commerciali in Italia ed Europa?',
          answer: 'Sì. Condividi paese, requisiti di rete, capacità target, potenza AC e certificazioni richieste.',
        },
        {
          question: 'Quali dati servono per accelerare il preventivo?',
          answer: 'Capacità utile, potenza AC, profilo di carico, paese, preferenza di raffreddamento, requisiti antincendio e resa desiderata.',
        },
        {
          question: 'Trasporto e installazione sono inclusi?',
          answer: 'Solo se espressamente inclusi nel preventivo scritto firmato.',
        },
      ],
      purchaseNotice: null,
    },
  },
  pl: {
    'battery-kit': {
      product: {
        name: 'Zestaw obudowy baterii JKESS z kółkami',
        categoryLabel: 'Obudowa baterii LiFePO4 z kółkami',
        tagline: 'Mobilna obudowa LiFePO4 51,2V (JKLR010D/015D/020D) z opcjonalnym BMS i LCD',
        description:
          'Zestaw baterii JKESS z kółkami (seria JKLR010D / JKLR015D / JKLR020D) to solidna obudowa z blachy stalowej ocynkowanej do budowy mobilnego magazynu energii LiFePO4 51,2 V 16S. Obsługuje ogniwa 280 Ah do 320 Ah i konfiguracje 15 kWh lub 16 kWh po montażu. Wybierz Samą obudowę, Obudowę + LCD + BMS lub Wersję CCS. Ogniwa baterii nie są zawarte w zestawie.',
        included: [
          'Solidna obudowa z blachy stalowej ocynkowanej (IP54) z 4 wytrzymałymi kółkami (2 z hamulcem)',
          'Wewnętrzne elementy mechaniczne, przekładki izolacyjne i osprzęt zgodnie z wybranym wariantem',
          'Ekran dotykowy LCD 4,3 cala i BMS JK-PB V19 (200A / aktywny balanser 2A) w opcji Obudowa + LCD + BMS lub CCS',
          'Zintegrowana szyna zbiorcza CCS i mata grzewcza wyłącznie w Wersji CCS (JKLR020D)',
          'Standardowa lista pakowania i dokumentacja techniczna',
        ],
        notIncluded: [
          'Ogniwa baterii LiFePO4 (należy zakupić osobno)',
          'Falownik, ładowarka, zewnętrzny wyłącznik i okablowanie zewnętrzne',
          'Montaż, instalacja i uruchomienie na miejscu',
          'Elementy niewymienione w wybranej opcji ani na liście pakowania',
        ],
        features: [
          'Cztery wytrzymałe kółka (dwa z blokadą) ułatwiające przestawianie magazynu energii',
          'Obudowa z blachy stalowej ocynkowanej o klasie ochrony IP54',
          'Kompatybilność z ogniwami pryzmatycznymi LiFePO4 3,2V 16S (280Ah, 304Ah, 314Ah, 320Ah)',
          'Opcjonalny BMS JK-PB V19 (200A / aktywne balansowanie 2A) i ekran dotykowy LCD 4,3"',
          'Komunikacja CAN 2.0 i RS485 z falownikami przy wyborze pakietu z BMS',
          'Przeznaczony do zestawów 51,2 V o pojemności 15 kWh lub 16 kWh po montażu ogniw',
          'Możliwość skalowania równoległego zgodnie z projektem falownika i zabezpieczeń',
          '1 rok gwarancji na sprzęt dostarczony przez JKESS',
        ],
        specs: [
          { key: 'Seria modeli', value: 'JKLR010D (LCD + BMS) / JKLR015D (Sama obudowa) / JKLR020D (CCS)' },
          { key: 'Typ produktu', value: 'Zestaw obudowy baterii i osprzętu montażowego' },
          { key: 'Napięcie nominalne', value: '51,2 V (konfiguracja 16S LiFePO4 po montażu)' },
          { key: 'Obsługiwana pojemność', value: '15 kWh / 16 kWh po zamontowaniu kompatybilnych ogniw' },
          { key: 'Ogniwa w zestawie', value: 'Nie' },
          { key: 'Opcje zestawu', value: 'Sama obudowa / Obudowa + LCD + BMS / Wersja CCS' },
          { key: 'Kompatybilne ogniwa', value: 'LFP (LiFePO4) 280 Ah do 320 Ah' },
          { key: 'Opcja BMS', value: 'JK-PB V19 BMS (200 A / aktywny balanser 2 A, CAN 2.0 / RS485)' },
          { key: 'Materiał obudowy', value: 'Blacha stalowa ocynkowana, konstrukcja IP54' },
          { key: 'Wymiary', value: '835 × 400 × 280 mm' },
          { key: 'Waga', value: 'ok. 27–29 kg brutto (pusta, zależnie od wariantu)' },
          { key: 'Mobilność', value: '4 kółka przemysłowe, 2 z hamulcem' },
          { key: 'Komunikacja', value: 'CAN 2.0 / RS485 z kompatybilną opcją BMS' },
          { key: 'Gwarancja', value: '1 rok na dostarczony sprzęt' },
        ],
      },
      useCases: {
        applications: [
          'Domowe magazyny energii PV i zasilanie awaryjne 51,2 V LiFePO4 w Polsce i UE',
          'Mobilne systemy bateryjne dla warsztatów, domków i małych firm',
          'Instalacje wymagające łatwego ustawienia na podłodze dzięki kółkom',
        ],
        compatibleSystems: [
          'Niskonapięciowe systemy LiFePO4 51,2 V (16S)',
          'Falowniki hybrydowe z komunikacją CAN 2.0 lub RS485',
          'Pryzmatyczne ogniwa LFP 280 Ah do 320 Ah',
        ],
        selectionNotes: [
          'Wybierz Obudowa + LCD + BMS (JKLR010D), jeśli potrzebujesz zintegrowanej elektroniki.',
          'Wybierz Sama obudowa (JKLR015D), gdy BMS kupujesz oddzielnie.',
          'Ogniwa baterii nie są zawarte w żadnym wariancie.',
        ],
      },
      seoContent: {
        projectFit:
          'Zestaw obudowy z kółkami z blachy stalowej ocynkowanej przeznaczony jest dla instalatorów i użytkowników DIY budujących magazyny 51,2 V LiFePO4 (15–16 kWh).',
        installationNotes: [
          'Przed montażem sprawdź wymiary ogniw (173,7 × 71,7 × 207,2 mm), protokół falownika i prowadzenie przewodów.',
          'Zapewnij odpowiednią nośność podłoża, wentylację i promień gięcia przewodów.',
          'Zastosuj dołączone płyty izolacyjne epoksydowe między ogniwami a obudową.',
        ],
        procurementNotes: [
          'Podaj docelową pojemność, model ogniw, falownik i kraj dostawy w celu weryfikacji.',
          'Przy zamówieniach hurtowych lub OEM przygotowujemy indywidualną wycenę.',
        ],
      },
      faqs: [
        {
          question: 'Czy zestaw obudowy JKESS z kółkami zawiera ogniwa baterii?',
          answer: 'Nie. Cena dotyczy wyłącznie obudowy z blachy stalowej ocynkowanej oraz elektroniki wybranego wariantu (LCD/BMS/CCS). Ogniwa LiFePO4 280Ah–320Ah należy kupić osobno.',
        },
        {
          question: 'Czym różnią się modele JKLR015D, JKLR010D i JKLR020D?',
          answer: 'JKLR015D to sama obudowa ($300), JKLR010D zawiera dodatkowo ekran LCD 4,3" i BMS JK-PB V19 ($400), a JKLR020D dodaje zintegrowany system szyn CCS ($599).',
        },
        {
          question: 'Czy wysyłka do Polski i krajów UE jest bezpłatna?',
          answer: 'Tak. Adresy dostawy w UE objęte są bezpłatną wysyłką standardową (1–3 dni robocze przygotowania + 7–35 dni dostawy) z przeliczeniem EUR według bieżącego kursu przy kasie.',
        },
        {
          question: 'Czy mogę potwierdzić kompatybilność z moim falownikiem?',
          answer: 'Tak, prześlij markę, model i wersję oprogramowania falownika w celu potwierdzenia protokołu CAN 2.0 lub RS485.',
        },
      ],
      purchaseNotice: {
        title: 'Ogniwa baterii nie są zawarte',
        description:
          'Oferta obejmuje wyłącznie obudowę oraz sprzęt BMS/LCD/CCS wskazany dla wybranej opcji. Kompatybilne ogniwa LiFePO4 należy dokupić oddzielnie.',
        schemaValue: 'Nie — kompatybilne ogniwa LiFePO4 sprzedawane są osobno',
        metadataSentence: 'Ogniwa baterii nie są zawarte.',
      },
      shippingMetadataSentence: PL_SHIPPING_SENTENCE,
    },
    '6u-battery-kit': {
      product: {
        name: 'Zestaw baterii JKESS 6U (Rack 19 cali)',
        categoryLabel: 'Obudowa baterii rack 6U',
        tagline: 'Obudowa rack 19 cali 6U (JKLU010D/015D/020D) dla LiFePO4 51,2V z opcjonalnym BMS i LCD',
        description:
          'Zestaw baterii JKESS 6U (seria JKLU010D / JKLU015D / JKLU020D) to obudowa rack 19 cali z blachy stalowej ocynkowanej do budowy kompaktowego modułu LiFePO4 51,2 V 16S (15 kWh po montażu kompatybilnych ogniw 280Ah–320Ah). Wybierz Samą obudowę, Obudowę + LCD + BMS lub Wersję CCS. Ogniwa nie są zawarte.',
        included: [
          'Obudowa rack 6U z blachy stalowej ocynkowanej do standardowych szaf 19-calowych',
          'Wewnętrzne elementy mechaniczne i akcesoria montażowe według wariantu',
          'Ekran dotykowy LCD 4,3" i BMS JK-PB V19 w wariancie Obudowa + LCD + BMS (JKLU010D) lub CCS (JKLU020D)',
          'Zintegrowana szyna CCS i mata grzewcza wyłącznie w Wersji CCS (JKLU020D)',
          'Standardowa lista pakowania i dokumentacja techniczna',
        ],
        notIncluded: [
          'Ogniwa baterii LiFePO4',
          'Zewnętrzna szafa rack 19 cali, falownik, ładowarka, zabezpieczenia i przewody zewnętrzne',
          'Montaż, instalacja i uruchomienie na miejscu',
          'Elementy spoza listy pakowania',
        ],
        features: [
          'Standardowy format rack 6U 19 cali do szaf energetycznych i serwerowni',
          'Obsługa złożonego modułu 51,2 V 15 kWh (16S 280Ah–320Ah)',
          'Wytrzymała obudowa z blachy stalowej ocynkowanej (IP20 do wnętrz)',
          'Opcjonalny BMS JK-PB V19 (200A / aktywny balanser 2A) i ekran dotykowy LCD 4,3"',
          'Komunikacja CAN 2.0 / RS485 ze zgodnymi falownikami hybrydowymi',
          'Modułowa konstrukcja gotowa na rozbudowę równoległą',
          'Wygodny dostęp serwisowy z przodu obudowy',
          '1 rok gwarancji na dostarczony sprzęt JKESS',
        ],
        specs: [
          { key: 'Model', value: 'JKLU010D (LCD + BMS) / JKLU015D (Sama obudowa) / JKLU020D (CCS)' },
          { key: 'Typ produktu', value: 'Obudowa baterii rack 6U i zestaw montażowy' },
          { key: 'Obsługiwana pojemność', value: '15 kWh po zamontowaniu kompatybilnych ogniw' },
          { key: 'Ogniwa w zestawie', value: 'Nie' },
          { key: 'Napięcie nominalne', value: '51,2 V (konfiguracja 16S LiFePO4)' },
          { key: 'Opcje zestawu', value: 'Sama obudowa / Obudowa + LCD + BMS / Wersja CCS' },
          { key: 'Format', value: 'Montaż rack 6U, 19 cali' },
          { key: 'Chemia ogniw', value: 'LiFePO4 (280 Ah do 320 Ah)' },
          { key: 'Opcja BMS', value: 'JK-PB V19 BMS (200 A / aktywny balanser 2 A, CAN 2.0 / RS485)' },
          { key: 'Komunikacja', value: 'CAN 2.0 / RS485 z kompatybilnym BMS' },
          { key: 'Wyświetlacz', value: 'Opcjonalny ekran dotykowy LCD 4,3 cala' },
          { key: 'Temperatura pracy', value: '-20 °C do +60 °C (zależnie od podzespołów)' },
          { key: 'Obudowa i ochrona', value: 'Blacha stalowa ocynkowana, IP20 do wnętrz' },
          { key: 'Wymiary', value: '715 × 472 × 270 mm' },
          { key: 'Waga', value: 'ok. 23–25 kg pusta zależnie od wariantu' },
          { key: 'Gwarancja', value: '1 rok na dostarczony sprzęt' },
        ],
      },
      useCases: {
        applications: [
          'Domowe i firmowe magazyny energii PV w szafach 19-calowych',
          'Zasilanie awaryjne telekomunikacji i pomieszczeń technicznych',
          'Systemy off-grid i hybrydowe z rozbudową modułową',
        ],
        compatibleSystems: [
          'Standardowe szafy i stelaże 19-calowe',
          'Platformy magazynowania LiFePO4 51,2 V',
          'Falowniki i monitoring CAN 2.0 / RS485',
        ],
        selectionNotes: [
          'Wybierz Obudowa + LCD + BMS (JKLU010D) dla gotowej elektroniki.',
          'Wybierz Sama obudowa (JKLU015D), jeśli BMS dostarczasz osobno.',
          'Deklarowana pojemność 15 kWh wymaga osobnego zakupu ogniw LiFePO4.',
        ],
      },
      seoContent: {
        projectFit:
          'Zestaw baterii JKESS 6U to profesjonalna obudowa rack 19 cali z blachy stalowej ocynkowanej do budowy skalowalnych modułów LiFePO4 51,2 V.',
        installationNotes: [
          'Sprawdź głębokość szafy, nośność szyn, chłodzenie oraz dostęp serwisowy z przodu.',
          'Zaplanuj adresację równoległą, zabezpieczenia DC i przekroje przewodów.',
          'Potwierdź protokół CAN lub RS485 z falownikiem przed uruchomieniem.',
        ],
        procurementNotes: [
          'Podaj układ szafy, liczbę modułów, model falownika i specyfikację ogniw.',
          'Wybierz Wersję CCS (JKLU020D), aby przyspieszyć montaż dzięki zintegrowanym szynom.',
        ],
      },
      faqs: [
        {
          question: 'Czy zestaw 6U zawiera ogniwa LiFePO4?',
          answer: 'Nie. Pojemność 15 kWh dotyczy złożonego modułu po instalacji ogniw 280Ah–320Ah kupionych oddzielnie.',
        },
        {
          question: 'Czy szafa rack 19 cali jest w zestawie?',
          answer: 'Nie. Zestaw obejmuje obudowę 6U oraz wybraną elektronikę (LCD/BMS/CCS).',
        },
        {
          question: 'Czy można łączyć kilka modułów 6U równolegle?',
          answer: 'Tak, po złożeniu z kompatybilnymi ogniwami i BMS JK-PB moduły można łączyć równolegle zgodnie z wymogami falownika.',
        },
        {
          question: 'Jakie są ceny poszczególnych wersji 6U?',
          answer: 'Sama obudowa (JKLU015D) $280, Obudowa + LCD + BMS (JKLU010D) $499 oraz Wersja CCS (JKLU020D) $599 z darmową wysyłką w UE.',
        },
      ],
      purchaseNotice: {
        title: 'Ogniwa baterii nie są zawarte',
        description:
          'Oferta obejmuje wyłącznie obudowę 6U oraz sprzęt BMS/LCD/CCS określony dla wybranej opcji. Ogniwa LiFePO4 sprzedawane są oddzielnie.',
        schemaValue: 'Nie — kompatybilne ogniwa LiFePO4 sprzedawane są osobno',
        metadataSentence: 'Ogniwa baterii nie są zawarte.',
      },
      shippingMetadataSentence: PL_SHIPPING_SENTENCE,
    },
    'high-voltage-kit': {
      product: {
        name: 'Zestaw BMS wysokiego napięcia JKESS (BCU i BMU)',
        categoryLabel: 'Sprzęt BMS wysokiego napięcia',
        tagline: 'Sterowniki master BCU-B3 (HV-BC150/HV-BC250) i slave BMU-H5-16 (HV-B6U) dla ESS',
        description:
          'Zestaw wysokiego napięcia JKESS dostarcza modułowy sprzęt sterujący BMS do komercyjnych magazynów energii. Wybierz pojedynczą skrzynkę master BCU 100A lub 200A (HV-BC150 / HV-BC250) albo skrzynkę slave BMU (HV-B6U). Podana cena dotyczy wyłącznie wybranej skrzynki. Ogniwa, moduły, szafy, PCS i EMS nie są zawarte.',
        included: [
          'Wybrana pojedyncza skrzynka master BCU 100A/200A (HV-BC150 / HV-BC250) lub slave BMU (HV-B6U)',
          'Wbudowana elektronika pomiarowa, sterująca i komunikacyjna dla wybranego modelu',
          'Standardowe akcesoria i dokumentacja zgodnie z listą pakowania',
          'Wsparcie konfiguracyjne na podstawie przekazanych danych projektu',
        ],
        notIncluded: [
          'Ogniwa baterii, moduły bateryjne i kompletne pakiety baterii',
          'Dodatkowe skrzynki master lub slave niewybrane w zamówieniu',
          'Szafy rack, przewody WN, styczniki, PCS, EMS i falownik',
          'Inżynieria systemu, montaż i uruchomienie na miejscu bez osobnej wyceny',
        ],
        features: [
          'Sterownik master BCU-B3 o konstrukcji zorientowanej na ISO 26262 i detekcji 1500V',
          'Sterownik slave BMU-H5-16 o dokładności ±5mV z dwukierunkowym aktywnym balanserem 2A',
          'Estymacja SOC / SOH / SOP dla komercyjnych racków wysokonapięciowych',
          'Pomiar od 9 do 16 ogniw szeregowo i 8 kanałów temperatury na moduł slave',
          'Obsługa zdalnych aktualizacji OTA i monitoringu IoT zależnie od architektury',
          'Kontrola izolacji ≥20 MΩ i obwód blokady wysokiego napięcia (HVIL)',
          'Interfejsy CAN ×2, RS485 ×4 i isoSPI daisy-chain dla PCS i EMS',
          'Obsługa chemii ogniw LFP, NMC, LMO oraz LTO',
        ],
        specs: [
          { key: 'Seria modeli', value: 'HV-BC150 (Master 100A) / HV-BC250 (Master 200A) / HV-B6U (Slave)' },
          { key: 'Typ produktu', value: 'Sprzęt sterujący BMS wysokiego napięcia' },
          { key: 'Zakres zamówienia', value: 'Jedna wybrana skrzynka master lub slave na zamówioną sztukę' },
          { key: 'Bateria w zestawie', value: 'Nie' },
          { key: 'Sterownik master', value: 'BCU-B3 — konstrukcja zorientowana na ISO 26262, detekcja 1500V' },
          { key: 'Sterownik slave', value: 'BMU-H5-16 — 16 ogniw, aktywne balansowanie 2A' },
          { key: 'Dokładność napięcia', value: '±5 mV (BMU) / ≤1 % napięcia całkowitego BCU' },
          { key: 'Pomiar prądu', value: '-300 A do +300 A, dokładność ≤1 %' },
          { key: 'Izolacja', value: '≥20 MΩ, blokada wysokiego napięcia (HVIL)' },
          { key: 'Komunikacja', value: 'CAN ×2 / RS485 ×4 / isoSPI daisy-chain' },
          { key: 'Waga', value: '18,1 kg (HV-BC150) / 22,9 kg (HV-BC250) / 19,7 kg (HV-B6U)' },
          { key: 'Temperatura pracy', value: '-25 °C do +85 °C' },
        ],
      },
      useCases: {
        applications: [
          'Komercyjne i przemysłowe wysokonapięciowe magazyny energii (C&I ESS)',
          'Racki bateryjne współpracujące z PCS i EMS w architekturze BCU/BMU',
          'Klastry wysokonapięciowe z aktywnym balansowaniem 2A i nadzorem zdalnym',
        ],
        compatibleSystems: [
          'Architektury sterowania wysokiego napięcia 100A i 200A',
          'Systemy PCS/EMS z interfejsem CAN, RS485 lub isoSPI',
          'Systemy bateryjne LFP, NMC, LMO i LTO',
        ],
        selectionNotes: [
          'Każda podana cena dotyczy wyłącznie jednej wybranej skrzynki master lub slave.',
          'Potwierdź liczbę modułów BCU i BMU na podstawie topologii racka.',
          'Ogniwa, szafy, PCS i EMS nie są zawarte w zestawie.',
        ],
      },
      seoContent: {
        projectFit:
          'Zestaw BMS wysokiego napięcia JKESS jest przeznaczony dla integratorów projektujących komercyjne racki bateryjne w architekturze master BCU-B3 i slave BMU-H5-16.',
        installationNotes: [
          'Potwierdź napięcie całkowite, liczbę ogniw, prąd i liczbę skrzynek BCU/BMU przed zamówieniem.',
          'Wydziel izolowane trasy kablowe dla pomiaru WN, komunikacji i pętli HVIL.',
          'Uzgodnij protokoły CAN, RS485 lub isoSPI z producentem PCS i EMS.',
        ],
        procurementNotes: [
          'Wybierz 100A (HV-BC150) dla umiarkowanych prądów lub 200A (HV-BC250) dla wyższych mocy.',
          'Prześlij schemat jednokreskowy i model PCS do weryfikacji inżynieryjnej.',
        ],
      },
      faqs: [
        {
          question: 'Co obejmuje cena zestawu wysokiego napięcia?',
          answer: 'Wyłącznie wybraną skrzynkę master BCU 100A/200A ($1 020 / $1 180) lub slave BMU ($390 / $420). Ogniwa, racki, PCS i EMS nie są zawarte.',
        },
        {
          question: 'Ile skrzynek BCU i BMU wymaga jeden rack?',
          answer: 'Zwykle jeden sterownik master BCU na rack oraz odpowiednia liczba modułów slave BMU zależna od liczby ogniw szeregowo.',
        },
        {
          question: 'Jak wybrać między wariantem 100A a 200A?',
          answer: 'Decydują prąd ciągły i szczytowy, napięcie pakietu, moc PCS, warunki termiczne oraz dobór zabezpieczeń.',
        },
        {
          question: 'Czy JKESS sprawdza zgodność z PCS/EMS przed zakupem?',
          answer: 'Tak, prześlij model PCS/EMS i wymagany protokół w celu weryfikacji interfejsów CAN, RS485 lub isoSPI.',
        },
      ],
      purchaseNotice: {
        title: 'Ogniwa i pakiety baterii nie są zawarte',
        description:
          'Oferta obejmuje wyłącznie wybraną skrzynkę sterującą BMS wysokiego napięcia (BCU master lub BMU slave). Ogniwa, moduły i kompletne pakiety sprzedawane są osobno.',
        schemaValue: 'Nie — ogniwa, moduły i kompletne pakiety baterii sprzedawane są osobno',
        metadataSentence: 'Ogniwa i pakiety baterii nie są zawarte.',
      },
      shippingMetadataSentence: PL_SHIPPING_SENTENCE,
    },
    'tness-ci-ess-cabinet': {
      product: {
        name: 'Szafa ESS C&I wysokiego napięcia',
        categoryLabel: 'Konfigurowalna szafa ESS C&I',
        tagline: 'Szafa magazynowania energii konfigurowana na projekt dla firm i przemysłu (64,3–261 kWh)',
        description:
          'Szafa ESS C&I wysokiego napięcia JKESS to konfigurowalna platforma zewnętrzna IP55 o pojemności od ok. 64,3 kWh do 261 kWh z chłodzeniem powietrzem lub cieczą. Podpisana oferta projektowa określa dokładny zakres modułów bateryjnych, BMS, PCS, EMS, chłodzenia, ochrony przeciwpożarowej oraz usług.',
        included: [
          'Szafa ESS i fabrycznie zintegrowane komponenty określone w ofercie projektowej',
          'Wybrane moduły bateryjne, BMS, PCS, EMS, układ chłodzenia, ppoż. i monitoring według oferty',
          'Fabryczny montaż i testy dla zamówionej konfiguracji',
          'Dokumentacja techniczna oraz zdalne wsparcie zgodnie z zakresem oferty',
        ],
        notIncluded: [
          'Prace budowlane, fundament, dźwig i przygotowanie terenu bez osobnej wyceny',
          'Okablowanie AC/DC na obiekcie, rozdzielnice, transformator i przyłącze sieciowe bez wyceny',
          'Montaż na miejscu, uruchomienie i szkolenie bez osobnej wyceny',
          'Transport, cła, podatki i certyfikacje niewymienione w pisemnej ofercie',
        ],
        features: [
          'Konfiguracje pojemności od ok. 64,3 kWh do 261 kWh w jednej szafie',
          'Modułowa architektura z szybkozłącznymi modułami bateryjnymi',
          'Zintegrowany BMS wysokiego napięcia z aktywnym balansowaniem',
          'Inteligentne chłodzenie powietrzem lub chłodzenie cieczą',
          'Zewnętrzna obudowa IP55 z ochroną antykorozyjną do klasy C4',
          'Wielopoziomowa ochrona elektryczna dla sieci przemysłowych',
          'Opcje ochrony przeciwpożarowej na poziomie modułu i całej szafy',
          'Monitoring przez WiFi, 4G, LAN, CAN, RS485 oraz Ethernet',
        ],
        specs: [
          { key: 'Typ produktu', value: 'Szafa magazynu energii C&I konfigurowana na zamówienie' },
          { key: 'Zakres dostawy', value: 'Określony w podpisanej ofercie projektowej' },
          { key: 'Zakres pojemności', value: '64,3 / 80,4 / 100,3 / 112,5 / 120,57 / 215,04 / 241 / 261 kWh' },
          { key: 'Opcje chłodzenia', value: 'Inteligentne chłodzenie powietrzem / chłodzenie cieczą' },
          { key: 'Chemia ogniw', value: 'LFP 3,2 V 280 Ah / 314 Ah (zależnie od konfiguracji)' },
          { key: 'Zakres mocy AC', value: '30 kW do 125 kW' },
          { key: 'Wejście PV', value: '45,5 kW do 200 kW maks. (zależnie od konfiguracji)' },
          { key: 'Zakres napięcia DC', value: '165,5 V do 949 V (zależnie od konfiguracji)' },
          { key: 'Sprawność cyklu', value: '≥88 % (zależnie od konfiguracji)' },
          { key: 'Stopień ochrony', value: 'Szafa zewnętrzna IP55, ochrona antykorozyjna do C4' },
          { key: 'Komunikacja', value: 'WiFi / 4G / LAN / CAN / RS485 / Ethernet' },
          { key: 'Temperatura pracy', value: '-20 °C do +55 °C' },
          { key: 'Wymiary', value: '1050 × 1150 × 1820 mm do 1200 × 1490 × 2472 mm' },
          { key: 'Waga', value: '≤850 kg do ok. 2700 kg (zależnie od konfiguracji)' },
        ],
      },
      useCases: {
        applications: [
          'Redukcja szczytów mocy (peak shaving) i optymalizacja taryf dla firm',
          'Zasilanie rezerwowe fabryk, szpitali, hoteli i centrów handlowych',
          'Autokonsumpcja z instalacji PV oraz wsparcie stacji ładowania EV',
        ],
        compatibleSystems: [
          'Projekty komercyjne i przemysłowe 30 kW do 125 kW AC',
          'Instalacje zewnętrzne IP55 chłodzone powietrzem lub cieczą',
          'Systemy EMS przez WiFi, 4G, LAN, CAN, RS485 lub Ethernet',
        ],
        selectionNotes: [
          'Poproś o ofertę projektową po określeniu pojemności, mocy AC i warunków lokalizacji.',
          'Podpisana oferta jest dokumentem wiążącym w zakresie dostawy i usług.',
          'Uzgodnij wymagania ppoż., sieciowe i dokumentację na etapie projektu.',
        ],
      },
      seoContent: {
        projectFit:
          'Szafa ESS C&I wysokiego napięcia to zintegrowana platforma 64,3–261 kWh dla firm EPC, zakładów produkcyjnych i inwestorów OZE.',
        installationNotes: [
          'Potwierdź posadowienie zewnętrzne, fundament, odstępy wentylacyjne oraz wymagania ppoż.',
          'Dobierz chłodzenie powietrzem lub cieczą do profilu obciążeń i klimatu.',
          'Uzgodnij interfejsy PCS, EMS, przyłącza sieciowego i monitoringu na etapie projektu.',
        ],
        procurementNotes: [
          'Prześlij docelową pojemność, moc AC, standard sieci, kraj oraz warunki dojazdu.',
          'Oferta określi moduły, PCS, EMS, chłodzenie, dokumentację i warunki Incoterms.',
        ],
      },
      faqs: [
        {
          question: 'Dlaczego szafa ESS C&I nie ma stałej ceny online?',
          answer: 'Pojemność (64,3–261 kWh), moc PCS, rodzaj chłodzenia, certyfikacja i logistyka zależą od konkretnego projektu, dlatego wycena jest zawsze indywidualna.',
        },
        {
          question: 'Czy szafę można skonfigurować pod projekty w Polsce i UE?',
          answer: 'Tak. Prześlij kraj, wymagania sieciowe, pojemność, moc AC oraz wymaganą dokumentację.',
        },
        {
          question: 'Jakie dane przyspieszają przygotowanie wyceny?',
          answer: 'Docelowa pojemność, moc AC, profil obciążenia, kraj lokalizacji, preferowane chłodzenie, wymagania ppoż. i warunki dostawy.',
        },
        {
          question: 'Czy transport i montaż są zawarte w cenie?',
          answer: 'Wyłącznie wtedy, gdy zostaną wyraźnie ujęte w podpisanej pisemnej ofercie.',
        },
      ],
      purchaseNotice: null,
    },
  },
}
