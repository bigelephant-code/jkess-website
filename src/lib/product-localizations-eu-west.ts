import type { ProductFaq, ProductSeoContent, ProductSpec, ProductUseCases } from '@/lib/products'
import type { LocalizedPurchaseNotice } from '@/lib/product-localizations'

export type FullLocalizedProductEntry = {
  product: {
    name: string
    categoryLabel: string
    tagline: string
    description: string
    included: string[]
    notIncluded: string[]
    features: string[]
    specs: ProductSpec[]
  }
  useCases: ProductUseCases
  seoContent: ProductSeoContent
  faqs: ProductFaq[]
  purchaseNotice: LocalizedPurchaseNotice | null
  shippingMetadataSentence?: string
}

const DE_SHIPPING_SENTENCE =
  ' Lieferadressen in der EU erhalten kostenlosen Standardversand; für ausgewählte Ziele außerhalb der EU gilt eine feste Versandpauschale von 150 US-Dollar pro Bestellung.'
const NL_SHIPPING_SENTENCE =
  ' EU-leveringsadressen ontvangen gratis standaardverzending; voor geselecteerde bestemmingen buiten de EU geldt een vast tarief van 150 USD per bestelling.'
const FR_SHIPPING_SENTENCE =
  ' Les adresses de livraison dans l’UE bénéficient de la livraison standard gratuite ; certaines destinations hors UE sont soumises à un forfait de 150 $ US par commande.'

export const euWestProductLocalizations: Record<'de' | 'nl' | 'fr', Record<string, FullLocalizedProductEntry>> = {
  de: {
    'battery-kit': {
      product: {
        name: 'JKESS Batteriegehäuse-Bausatz mit Rollen',
        categoryLabel: 'Batteriegehäuse-Bausatz mit Rollen',
        tagline: 'Mobiler 51,2V LiFePO4-Batteriegehäuse-Bausatz (JKLR010D/015D/020D) mit optionalem BMS und LCD',
        description:
          'Der JKESS Batteriegehäuse-Bausatz mit Rollen (Modellreihe JKLR010D / JKLR015D / JKLR020D) ist ein stabiles Gehäuse- und Montageset aus verzinktem Stahlblech zum Aufbau eines mobilen 51,2-V-16S-LiFePO4-Speichers. Er unterstützt 280-Ah- bis 320-Ah-Zellen für 15 kWh oder 16 kWh nach dem Einbau kompatibler Zellen. Wählen Sie Nur Gehäuse, Gehäuse + LCD + BMS oder die CCS-Version. Batteriezellen sind nicht enthalten.',
        included: [
          'Stabiles Gehäuse aus verzinktem Stahlblech (IP54) mit 4 Schwerlastrollen (2 mit Bremse)',
          'Interne mechanische Teile, Isolierplatten und Verbindungsmaterial gemäß gewählter Variante',
          '4,3-Zoll-LCD-Display und JK-PB V19 BMS (200A / 2A aktives Balancing) bei Gehäuse + LCD + BMS oder CCS-Version',
          'Integrierte CCS-Sammelschiene und Heizmatte ausschließlich bei der CCS-Version (JKLR020D)',
          'Standard-Packliste und zugehörige Produktdokumentation',
        ],
        notIncluded: [
          'LiFePO4-Batteriezellen (müssen separat gekauft werden)',
          'Wechselrichter, Ladegerät, externer Leistungsschalter und externe Verkabelung',
          'Montage, Installation und Inbetriebnahme vor Ort',
          'Komponenten, die nicht in der gewählten Variante oder endgültigen Packliste aufgeführt sind',
        ],
        features: [
          'Vier Schwerlastrollen (zwei feststellbar) für einfaches Positionieren im Haus- oder Gewerbespeicher',
          'Gehäuse aus verzinktem Stahlblech mit Schutzart IP54',
          'Kompatibel mit 16S prismatischen 3,2V LiFePO4-Zellen (280Ah, 304Ah, 314Ah, 320Ah)',
          'Optionales JK-PB V19 BMS (200A, 2A aktives Balancing) und 4,3-Zoll-Touchdisplay',
          'CAN 2.0 und RS485 Wechselrichter-Kommunikation mit kompatibler BMS-Option',
          'Ausgelegt für 51,2V 15kWh oder 16kWh montierte Speicherkonfigurationen',
          'Erweiterbare Parallelplanung abhängig von Wechselrichter, BMS, Sicherung und Verkabelung',
          '1 Jahr Hardware-Garantie auf alle von JKESS gelieferten Komponenten',
        ],
        specs: [
          { key: 'Modellreihe', value: 'JKLR010D (LCD + BMS) / JKLR015D (Nur Gehäuse) / JKLR020D (CCS)' },
          { key: 'Produkttyp', value: 'Batteriegehäuse- und Montagehardware-Bausatz' },
          { key: 'Nennspannung', value: '51,2 V (16S LiFePO4 im montierten Zustand)' },
          { key: 'Unterstützte montierte Kapazität', value: '15 kWh / 16 kWh nach Einbau kompatibler Zellen' },
          { key: 'Batteriezellen enthalten', value: 'Nein' },
          { key: 'Varianten', value: 'Nur Gehäuse / Gehäuse + LCD + BMS / CCS-Version' },
          { key: 'Kompatible Zellen', value: '280 Ah bis 320 Ah LFP (LiFePO4, 3,2 V prismatisch)' },
          { key: 'BMS-Option', value: 'JK-PB V19 BMS (200 A / 2 A aktives Balancing, CAN 2.0 / RS485)' },
          { key: 'Gehäusematerial', value: 'Verzinktes Stahlblech, Schutzart IP54' },
          { key: 'Abmessungen', value: '835 × 400 × 280 mm' },
          { key: 'Gewicht', value: 'ca. 27–29 kg brutto (leer, je nach Variante)' },
          { key: 'Mobilität', value: '4 Schwerlastrollen, 2 mit Feststellbremse' },
          { key: 'Kommunikation', value: 'CAN 2.0 / RS485 mit kompatibler BMS-Option' },
          { key: 'Garantie', value: '1 Jahr auf gelieferte Hardware' },
        ],
      },
      useCases: {
        applications: [
          'Private PV-Heimspeicher und Hausnotstrom-Projekte mit 51,2 V LiFePO4',
          'Mobile Batteriesysteme für Werkstätten, Berghütten und gewerbliche Kleinanlagen',
          'Installationsprojekte, bei denen eine flexible Bodenaufstellung auf Rollen gefragt ist',
        ],
        compatibleSystems: [
          'Niedervolt-LiFePO4-Batteriesysteme mit 51,2 V (16S)',
          'Hybrid-Wechselrichter mit CAN 2.0 oder RS485 Protokollunterstützung',
          'Prismatische 280 Ah bis 320 Ah LiFePO4-Zellkonfigurationen',
        ],
        selectionNotes: [
          'Wählen Sie Gehäuse + LCD + BMS (JKLR010D) für integrierten Schutz und lokale Überwachung.',
          'Wählen Sie Nur Gehäuse (JKLR015D), wenn BMS, Display und Elektronik separat beschafft werden.',
          'Wählen Sie die CCS-Version (JKLR020D) für vorkonfektionierte CCS-Zellerfassung und Kupfer-Sammelschienen.',
          'Batteriezellen sind bei keiner Variante enthalten und müssen separat erworben werden.',
        ],
      },
      seoContent: {
        projectFit:
          'Dieser Batteriegehäuse-Bausatz mit Rollen richtet sich an Installateure und DIY-Speicherbauer, die ein robustes Standgehäuse aus verzinktem Stahlblech mit optionaler JK-PB V19 BMS-Integration für 51,2-V-LiFePO4-Projekte (15–16 kWh) suchen.',
        installationNotes: [
          'Prüfen Sie vor dem Aufbau Zellabmessungen (typisch 173,7 × 71,7 × 207,2 mm), Wechselrichter-Protokoll und Kabelführung.',
          'Planen Sie ausreichend Bodenfreiheit für Rollenbewegung, Kabelbiegeradius und Luftzirkulation ein.',
          'Verwenden Sie die beiliegenden Epoxid-Isolierplatten zwischen Zellen und Gehäusewänden.',
        ],
        procurementNotes: [
          'Geben Sie für eine Kompatibilitätsprüfung Zielkapazität, Zellmodell, Wechselrichtermodell und Lieferland an.',
          'Bei Projektmengen oder OEM-Anforderungen erstellen wir ein individuelles Angebot inkl. Frachtprüfung.',
        ],
      },
      faqs: [
        {
          question: 'Sind im JKESS Batteriegehäuse-Bausatz mit Rollen Batteriezellen enthalten?',
          answer: 'Nein. Der Preis deckt ausschließlich das Gehäuse aus verzinktem Stahlblech sowie die je nach Variante enthaltene BMS-, LCD- oder CCS-Hardware. Kompatible 280Ah–320Ah LiFePO4-Zellen müssen separat gekauft werden.',
        },
        {
          question: 'Worin unterscheiden sich JKLR015D, JKLR010D und JKLR020D?',
          answer: 'JKLR015D ist das reine Gehäuse mit Rollen und Montagematerial ($300). JKLR010D ergänzt das 4,3-Zoll-LCD und JK-PB V19 BMS ($400). JKLR020D ist die CCS-Version mit integrierter CCS-Sammelschiene ($599).',
        },
        {
          question: 'Ist der Versand nach Deutschland und in die EU kostenlos?',
          answer: 'Ja, für EU-Lieferadressen ist der Standardversand im Direktkauf kostenlos (1–3 Werktage Bearbeitung plus 7–35 Werktage Transportzeit). An der Kasse wird der USD-Betrag automatisch zum tagesaktuellen Kurs in EUR fixiert.',
        },
        {
          question: 'Welche Wechselrichter funktionieren mit der BMS-Option?',
          answer: 'Mit der kompatiblen JK-PB V19 BMS-Option stehen CAN 2.0 und RS485 zur Verfügung. Teilen Sie uns vor dem Kauf Wechselrichtermodell und Firmware-Stand mit, um Protokoll und Pinbelegung zu bestätigen.',
        },
      ],
      purchaseNotice: {
        title: 'Batteriezellen sind nicht enthalten',
        description:
          'Dieses Angebot umfasst ausschließlich die Hardware des Batteriebausatzes. Der angezeigte Preis gilt für das Gehäuse sowie nur für die in der gewählten Option aufgeführte BMS-/LCD-/CCS-Hardware. Kompatible LiFePO4-Zellen müssen separat gekauft werden.',
        schemaValue: 'Nein — kompatible LiFePO4-Batteriezellen werden separat verkauft',
        metadataSentence: 'Batteriezellen sind nicht enthalten.',
      },
      shippingMetadataSentence: DE_SHIPPING_SENTENCE,
    },
    '6u-battery-kit': {
      product: {
        name: 'JKESS 6U Batteriegehäuse-Bausatz (19-Zoll-Rack)',
        categoryLabel: '6U Rack-Batteriegehäuse',
        tagline: '19-Zoll-6U-Rack-Gehäuse (JKLU010D/015D/020D) für 51,2V LiFePO4 mit optionalem BMS und LCD',
        description:
          'Der JKESS 6U Batteriegehäuse-Bausatz (Modellreihe JKLU010D / JKLU015D / JKLU020D) ist ein 19-Zoll-Rackgehäuse aus verzinktem Stahlblech zum Aufbau eines kompakten 51,2-V-16S-LiFePO4-Batteriemoduls (15 kWh nach Einbau kompatibler 280Ah–320Ah Zellen). Wählen Sie Nur Gehäuse, Gehäuse + LCD + BMS oder die CCS-Version. Batteriezellen sind nicht enthalten.',
        included: [
          '6U-Gehäuse aus verzinktem Stahlblech für Standard-19-Zoll-Racks inkl. Haltewinkeln und Griffen',
          'Interne mechanische Bauteile, Isolierplatten und Verbindungsmaterial nach gewählter Option',
          '4,3-Zoll-Touch-LCD und JK-PB V19 BMS bei Gehäuse + LCD + BMS (JKLU010D) oder CCS-Version (JKLU020D)',
          'Integrierte CCS-Sammelschiene und Heizmatte ausschließlich bei der CCS-Version (JKLU020D)',
          'Standard-Packliste und technische Produktdokumentation',
        ],
        notIncluded: [
          'LiFePO4-Batteriezellen (separat zu erwerben)',
          'Externer 19-Zoll-Serverschrank, Wechselrichter, Ladegerät, externer Schutzschalter und externe Kabel',
          'Montage, Installation und Inbetriebnahme vor Ort',
          'Nicht in der gewählten Variante oder Packliste aufgeführte Komponenten',
        ],
        features: [
          'Kompakte 6U-Bauform für Standard-19-Zoll-Batterieschränke und Technikräume',
          'Ausgelegt für 51,2 V 16S LiFePO4-Module (ca. 15 kWh mit 280Ah–320Ah Zellen)',
          'Stabiles Gehäuse aus verzinktem Stahlblech (IP20 für Innenräume)',
          'Optionales JK-PB V19 BMS (200 A / 2 A aktives Balancing) und 4,3-Zoll-LCD-Display',
          'CAN 2.0 / RS485 Kommunikation für gängige Hybrid-Wechselrichter und Parallelbetrieb',
          'Modulare Architektur für mehrstufige Kapazitätserweiterung im Rack',
          'Frontseitige Wartungszugänglichkeit mit Doppel-Leistungsklemmen',
          '1 Jahr Hardware-Garantie auf von JKESS gelieferte Komponenten',
        ],
        specs: [
          { key: 'Modell', value: 'JKLU010D (LCD + BMS) / JKLU015D (Nur Gehäuse) / JKLU020D (CCS)' },
          { key: 'Produkttyp', value: '6U-Rack-Batteriegehäuse und Montagehardware-Bausatz' },
          { key: 'Unterstützte montierte Kapazität', value: '15 kWh nach Einbau kompatibler Zellen' },
          { key: 'Batteriezellen enthalten', value: 'Nein' },
          { key: 'Nennspannung', value: '51,2 V (16S LiFePO4 im montierten Zustand)' },
          { key: 'Varianten', value: 'Nur Gehäuse / Gehäuse + LCD + BMS / CCS-Version' },
          { key: 'Bauform', value: '6U-Rackmontage, 19 Zoll' },
          { key: 'Kompatible Zellchemie', value: 'LiFePO4 (280 Ah bis 320 Ah prismatisch)' },
          { key: 'BMS-Option', value: 'JK-PB V19 BMS (200 A / 2 A aktives Balancing, CAN 2.0 / RS485)' },
          { key: 'Kommunikation', value: 'CAN 2.0 / RS485 mit kompatibler BMS-Option' },
          { key: 'Display', value: 'Optionales 4,3-Zoll-LCD-Touchdisplay' },
          { key: 'Betriebstemperatur', value: '-20 °C bis +60 °C (komponentenabhängig)' },
          { key: 'Gehäuse & Schutzart', value: 'Verzinktes Stahlblech, IP20 Innenraumausführung' },
          { key: 'Abmessungen', value: '715 × 472 × 270 mm (735 × 420 × 270 mm lt. 6U-Spezifikation)' },
          { key: 'Gewicht', value: 'ca. 23–25 kg leer (je nach Variante)' },
          { key: 'Garantie', value: '1 Jahr auf gelieferte Hardware' },
        ],
      },
      useCases: {
        applications: [
          '19-Zoll-Rack-Solarspeicher für Privathaushalte und kleine Gewerbebetriebe',
          'Telekommunikations-Backup und unterbrechungsfreie Technikraum-Versorgung',
          'Insel- und Hybrid-Wechselrichtersysteme mit modularer Rack-Erweiterung',
        ],
        compatibleSystems: [
          'Standard-19-Zoll-Netzwerk- und Batterieschränke mit ausreichender Tiefe',
          '51,2-V-16S-LiFePO4-Speicherplattformen',
          'Wechselrichter- und Monitoring-Systeme mit CAN 2.0 oder RS485',
        ],
        selectionNotes: [
          'Wählen Sie Gehäuse + LCD + BMS (JKLU010D) für integrierte Elektronik und 4,3-Zoll-Display.',
          'Wählen Sie Nur Gehäuse (JKLU015D) bei separat beschafftem BMS.',
          'Die angegebene Kapazität von 15 kWh gilt erst nach dem Einbau kompatibler Zellen.',
        ],
      },
      seoContent: {
        projectFit:
          'Das JKESS 6U-Batterie-Kit ist ein modulares 19-Zoll-Rackgehäuse aus verzinktem Stahlblech für kompakte 51,2-V-LiFePO4-Module in PV-Heimspeichern, Telekom-Räumen und kleinen Gewerbeanlagen.',
        installationNotes: [
          'Prüfen Sie vorab Schranktiefe, Traglast der Rack-Schienen, Frontzugang und Belüftung.',
          'Planen Sie Parallel-Adressierung (DIP-Schalter), DC-Absicherung und Kabelquerschnitte bei mehreren 6U-Modulen.',
          'Bestätigen Sie das CAN- oder RS485-Wechselrichterprotokoll vor der Inbetriebnahme.',
        ],
        procurementNotes: [
          'Nennen Sie bei Projektanfragen Rack-Layout, gewünschte Modulzahl, Wechselrichtermodell, Zelltyp und Lieferland.',
          'Wählen Sie die CCS-Version (JKLU020D), wenn eine vorkonfektionierte CCS-Zellerfassung gewünscht ist.',
        ],
      },
      faqs: [
        {
          question: 'Sind beim 6U-Batteriebausatz LiFePO4-Zellen enthalten?',
          answer: 'Nein. Die angegebene Kapazität von 15 kWh bezieht sich auf das fertig bestückte Modul. Batteriezellen (280Ah–320Ah) müssen separat gekauft werden.',
        },
        {
          question: 'Ist der 19-Zoll-Schrank im Lieferumfang des 6U-Kits enthalten?',
          answer: 'Nein. Geliefert wird das 6U-Batteriegehäuse mit Montagehardware (plus LCD/BMS/CCS je nach Variante). Der externe 19-Zoll-Schrank, Zellen, Wechselrichter und externe Kabel sind nicht enthalten.',
        },
        {
          question: 'Lassen sich mehrere JKESS 6U-Module parallel schalten?',
          answer: 'Ja. Nach Bestückung mit kompatiblen Zellen und JK-PB BMS lassen sich mehrere Module parallel betreiben, sofern Wechselrichter, Busbars, Sicherungen und Adressierung entsprechend ausgelegt sind.',
        },
        {
          question: 'Welche Preise gelten für die drei 6U-Varianten?',
          answer: 'Nur Gehäuse (JKLU015D) kostet $280, Gehäuse + LCD + BMS (JKLU010D) $499 und die CCS-Version (JKLU020D) $599 — jeweils mit kostenlosem EU-Standardversand.',
        },
      ],
      purchaseNotice: {
        title: 'Batteriezellen sind nicht enthalten',
        description:
          'Dieses Angebot gilt ausschließlich für das 6U-Batteriegehäuse und die in der gewählten Variante genannte BMS-/LCD-/CCS-Hardware. Kompatible LiFePO4-Zellen müssen separat gekauft werden.',
        schemaValue: 'Nein — kompatible LiFePO4-Batteriezellen werden separat verkauft',
        metadataSentence: 'Batteriezellen sind nicht enthalten.',
      },
      shippingMetadataSentence: DE_SHIPPING_SENTENCE,
    },
    'high-voltage-kit': {
      product: {
        name: 'JKESS Hochvolt-BMS-Steuerkit (BCU & BMU)',
        categoryLabel: 'Hochvolt-BMS-Steuerhardware',
        tagline: 'BCU-B3 Master- (HV-BC150/HV-BC250) und BMU-H5-16 Slave-Boxen (HV-B6U) für Hochvolt-ESS',
        description:
          'Das JKESS Hochvolt-Kit bietet modulare BMS-Steuerhardware für gewerbliche und industrielle Hochvolt-Batteriespeicher. Kunden wählen gezielt eine 100A- oder 200A-BCU-Master-Steuerbox (HV-BC150 / HV-BC250) oder eine BMU-Slave-Steuerbox (HV-B6U). Der angezeigte Preis gilt ausschließlich für diese einzelne Steuerbox. Batteriezellen, Module, Racks, PCS und EMS sind nicht enthalten.',
        included: [
          'Die ausgewählte 100A- oder 200A-BCU-Master-Steuerbox (HV-BC150 / HV-BC250) oder BMU-Slave-Box (HV-B6U)',
          'Integrierte Steuer-, Mess- und Kommunikationshardware des gewählten Modells',
          'Standardzubehör und Dokumentation gemäß Modell-Packliste',
          'Technische Konfigurationsberatung anhand Ihrer Projektdaten',
        ],
        notIncluded: [
          'Batteriezellen, Batteriemodule und komplette Batteriepacks',
          'Weitere nicht ausgewählte Master- oder Slave-Steuerboxen',
          'Batterierack, Hochvoltkabel, Schütze, PCS, EMS und Wechselrichter',
          'Systemplanung, Vor-Ort-Installation und Inbetriebnahme (sofern nicht separat angeboten)',
        ],
        features: [
          'BCU-B3 Master-Steuerung mit an ISO 26262 orientiertem Sicherheitskonzept und 1500V-Erkennung',
          'BMU-H5-16 Slave-Steuerung mit ±5mV Messgenauigkeit und 2A bidirektionalem aktivem Balancing',
          'Präzise SOC- / SOH- / SOP-Berechnung für Hochvolt-Batterieracks',
          'Überwachung von 9 bis 16 seriellen Zellen und 8 Temperaturkanälen pro Slave',
          'Unterstützung für Remote-OTA und IoT-Monitoring je nach Systemarchitektur',
          'Mehrstufige galvanische Isolation (≥20 MΩ) und Hochvolt-Interlock (HVIL)',
          'CAN (×2), RS485 (×4) und isoSPI-Daisy-Chain für PCS- und EMS-Integration',
          'Geeignet für LFP-, NMC-, LMO- und LTO-Hochvolt-Batteriesysteme',
        ],
        specs: [
          { key: 'Modellreihe', value: 'HV-BC150 (100A Master) / HV-BC250 (200A Master) / HV-B6U (Slave)' },
          { key: 'Produkttyp', value: 'Hochvolt-BMS-Steuerhardware' },
          { key: 'Bestellumfang', value: 'Eine ausgewählte Master- oder Slave-Steuerbox pro bestellter Einheit' },
          { key: 'Batteriezellen enthalten', value: 'Nein' },
          { key: 'Master-Steuerung', value: 'BCU-B3 — ISO 26262-orientiertes Design, 1500V-Erfassung' },
          { key: 'Slave-Steuerung', value: 'BMU-H5-16 — 16 Zellen, 2A aktives Balancing' },
          { key: 'Spannungsgenauigkeit', value: '±5 mV (BMU) / ≤1 % BCU-Gesamtspannung' },
          { key: 'Strommessung', value: '-300 A bis +300 A, Genauigkeit ≤1 %' },
          { key: 'Isolationsüberwachung', value: '≥20 MΩ, Hochvolt-Interlock (HVIL)' },
          { key: 'Kommunikation', value: 'CAN ×2 / RS485 ×4 / isoSPI Daisy-Chain' },
          { key: 'Gewicht', value: '18,1 kg (HV-BC150) / 22,9 kg (HV-BC250) / 19,7 kg (HV-B6U)' },
          { key: 'Betriebstemperatur', value: '-25 °C bis +85 °C' },
        ],
      },
      useCases: {
        applications: [
          'Gewerbliche und industrielle Hochvolt-Energiespeicher (C&I ESS)',
          'PCS- und EMS-integrierte Hochvolt-Batterieracks mit Master-Slave-Architektur',
          'Hochvolt-Cluster mit aktivem 2A-Balancing und Fernüberwachung',
        ],
        compatibleSystems: [
          '100A- und 200A-Hochvolt-Batteriesteuerarchitekturen (bis 1000 V / 1500 V Erkennung)',
          'PCS- und EMS-Systeme mit CAN-, RS485- oder isoSPI-Anbindung',
          'LFP-, NMC-, LMO- und LTO-Zellchemien',
        ],
        selectionNotes: [
          'Jeder Listenpreis gilt nur für die einzelne gewählte Master- oder Slave-Box.',
          'Stimmen Sie die benötigte Anzahl an Master- und Slave-Boxen vorab anhand Ihrer Strangtopologie ab.',
          'Batteriezellen, Racks, PCS und EMS sind nicht enthalten.',
        ],
      },
      seoContent: {
        projectFit:
          'Das JKESS Hochvolt-BMS-Steuerkit richtet sich an Systemintegratoren, die gewerbliche Hochvolt-Batterieracks mit BCU-B3 Master- und BMU-H5-16 Slave-Architektur realisieren.',
        installationNotes: [
          'Bestätigen Sie Gesamtspannung, Zellenzahl, Dauer-/Spitzenstrom und benötigte Master-/Slave-Stückzahlen vor der Bestellung.',
          'Verlegen Sie Hochvolt-Mess-, Kommunikations- und Interlock-Leitungen strikt isoliert.',
          'Gleichen Sie CAN-, RS485- oder isoSPI-Protokolle mit dem PCS- und EMS-Hersteller ab.',
        ],
        procurementNotes: [
          'Wählen Sie 100A (HV-BC150) für moderate Rackströme und 200A (HV-BC250) für höhere Leistungsdichten.',
          'Senden Sie uns Einliniendiagramm, Pack-Konfiguration und PCS-Modell für eine technische Vorprüfung.',
        ],
      },
      faqs: [
        {
          question: 'Was ist im Preis des Hochvolt-Kits enthalten?',
          answer: 'Der ausgewiesene Preis gilt ausschließlich für eine ausgewählte 100A- oder 200A-BCU-Master-Steuerbox ($1.020 / $1.180) oder eine BMU-Slave-Box ($390 / $420). Zellen, Module, Racks, PCS und EMS sind nicht enthalten.',
        },
        {
          question: 'Wie viele BCU- und BMU-Boxen benötigt ein Hochvolt-Rack?',
          answer: 'Typischerweise steuert eine BCU-Master-Box ein Rack, während die Anzahl der BMU-Slave-Boxen von der seriellen Zellenzahl und Modulaufteilung abhängt. Senden Sie uns Ihre Rack-Topologie zur genauen Auslegung.',
        },
        {
          question: 'Wie wähle ich zwischen 100A und 200A?',
          answer: 'Maßgeblich sind Dauer- und Spitzenstrom, Systemspannung, PCS-Leistung, thermische Auslegung, Schütze und Sicherungen im gesamten Strompfad.',
        },
        {
          question: 'Prüft JKESS vorab die PCS- und EMS-Kompatibilität?',
          answer: 'Ja. Teilen Sie uns PCS-/EMS-Modell, Protokollanforderung und Spannungsfenster mit, damit wir CAN-, RS485- oder isoSPI-Schnittstellen vor Bestellung verifizieren.',
        },
      ],
      purchaseNotice: {
        title: 'Batteriezellen und Batteriepacks sind nicht enthalten',
        description:
          'Dieses Angebot umfasst ausschließlich die ausgewählte Hochvolt-BMS-Steuerhardware (BCU-Master-Box oder BMU-Slave-Box). Batteriezellen, Module und komplette Packs müssen separat beschafft werden.',
        schemaValue: 'Nein — Batteriezellen, Module und komplette Batteriepacks werden separat verkauft',
        metadataSentence: 'Batteriezellen und Batteriepacks sind nicht enthalten.',
      },
      shippingMetadataSentence: DE_SHIPPING_SENTENCE,
    },
    'tness-ci-ess-cabinet': {
      product: {
        name: 'C&I Hochvolt-ESS-Speicherschrank',
        categoryLabel: 'Konfigurierbarer C&I ESS-Schrank',
        tagline: 'Projektbezogen konfigurierter Gewerbe- und Industriespeicherschrank (64,3–261 kWh)',
        description:
          'Der JKESS C&I Hochvolt-ESS-Schrank ist eine konfigurierbare Outdoor-Plattform für gewerbliche und industrielle Energiespeicherprojekte von ca. 64,3 kWh bis 261 kWh mit intelligenter Luft- oder Flüssigkeitskühlung. Der endgültige Lieferumfang (Batteriemodule, BMS, PCS, EMS, Kühlung, Brandschutz und Services) wird verbindlich im Projektangebot festgelegt.',
        included: [
          'Der im Projektangebot definierte ESS-Schrank inkl. werkseitig integrierter Komponenten',
          'Ausgewählte Batteriemodule, BMS, PCS, EMS, Kühlsystem, Brandschutz und Monitoring laut Angebot',
          'Werkseitige Montage und Funktionsprüfung der angebotenen Konfiguration',
          'Technische Dokumentation und Remote-Support gemäß Angebotsumfang',
        ],
        notIncluded: [
          'Tiefbau, Fundament, Kranarbeiten und Standortvorbereitung (sofern nicht angeboten)',
          'Standortseitige AC/DC-Verkabelung, Schaltanlagen, Trafo und Netzanschluss (sofern nicht angeboten)',
          'Vor-Ort-Installation, Inbetriebnahme, Reisekosten und Schulungen (sofern nicht angeboten)',
          'Fracht, Zölle, Steuern oder Zertifizierungsleistungen außerhalb des schriftlichen Angebots',
        ],
        features: [
          'Kapazitätsklassen von ca. 64,3 kWh bis 261 kWh pro Schrank',
          'Modulare Schrankarchitektur mit Schnellsteck-Batteriemodulen',
          'Integriertes Hochvolt-BMS mit aktivem Balancing je nach Konfiguration',
          'Wahlweise intelligente Luftkühlung oder Flüssigkeitskühlung',
          'Outdoor-Schutzart IP55 mit Korrosionsschutz bis Klasse C4',
          'Mehrstufiges elektrisches Schutzkonzept für Gewerbe- und Industrienetze',
          'Brandschutzoptionen auf Pack- und Schrankebene',
          'Monitoring über WiFi, 4G, LAN, CAN, RS485 und Ethernet',
        ],
        specs: [
          { key: 'Produkttyp', value: 'Auftragsbezogen konfigurierter C&I-Energiespeicherschrank' },
          { key: 'Verbindlicher Lieferumfang', value: 'Festgelegt im unterzeichneten Projektangebot' },
          { key: 'Kapazitätsbereich', value: '64,3 / 80,4 / 100,3 / 112,5 / 120,57 / 215,04 / 241 / 261 kWh' },
          { key: 'Kühloptionen', value: 'Intelligente Luftkühlung / Flüssigkeitskühlung' },
          { key: 'Zellchemie', value: 'LFP 3,2 V 280 Ah / 314 Ah Zellen (konfigurationsabhängig)' },
          { key: 'AC-Leistungsbereich', value: '30 kW bis 125 kW' },
          { key: 'PV-Eingangsbereich', value: '45,5 kW bis 200 kW max. (konfigurationsabhängig)' },
          { key: 'DC-Spannungsbereich', value: '165,5 V bis 949 V (konfigurationsabhängig)' },
          { key: 'Systemwirkungsgrad', value: '≥88 % (konfigurationsabhängig)' },
          { key: 'Schutzart', value: 'IP55 Außenschrank, bis Korrosionsschutzklasse C4' },
          { key: 'Kommunikation', value: 'WiFi / 4G / LAN / CAN / RS485 / Ethernet' },
          { key: 'Betriebstemperatur', value: '-20 °C bis +55 °C' },
          { key: 'Abmessungen', value: '1050 × 1150 × 1820 mm bis 1200 × 1490 × 2472 mm' },
          { key: 'Gewicht', value: '≤850 kg bis ca. 2700 kg (konfigurationsabhängig)' },
        ],
      },
      useCases: {
        applications: [
          'Lastspitzenkappung (Peak Shaving) und Netzentgeltoptimierung in Industrie und Gewerbe',
          'Notstromversorgung für Produktionsstätten, Hotels, Kliniken und Gewerbezentren',
          'PV-Eigenverbrauchsoptimierung und Ladeinfrastruktur-Pufferung',
        ],
        compatibleSystems: [
          'Gewerbe- und Industrieprojekte im AC-Leistungsbereich 30 kW bis 125 kW',
          'Outdoor-IP55-Anlagen mit Luft- oder Flüssigkeitskühlung',
          'EMS- und Fernüberwachungsumgebungen über CAN, RS485, LAN, WiFi oder 4G',
        ],
        selectionNotes: [
          'Fordern Sie ein individuelles Angebot an, sobald Zielkapazität, AC-Leistung und Standortbedingungen vorliegen.',
          'Der genaue Lieferumfang wird ausschließlich durch das schriftliche Projektangebot definiert.',
          'Stimmen Sie Brandschutz, Korrosionsschutz, Netzanschluss und Zertifikatsumfang frühzeitig ab.',
        ],
      },
      seoContent: {
        projectFit:
          'Der C&I Hochvolt-ESS-Schrank eignet sich für Unternehmen, EPCs und Projektentwickler, die einen koordinierten Gewerbespeicher (64,3–261 kWh) für Peak Shaving, PV-Eigenverbrauch oder Notstrom anfragen.',
        installationNotes: [
          'Prüfen Sie Außenaufstellung, Fundamenttraglast, Lüftungsabstände, Umgebungstemperatur und Brandschutzauflagen.',
          'Wählen Sie Luft- oder Flüssigkeitskühlung anhand von Leistungsdichte, Zyklenzahl und Klima.',
          'Koordinieren Sie PCS-, EMS-, Netzanschluss- und Monitoring-Schnittstellen bereits in der Planungsphase.',
        ],
        procurementNotes: [
          'Übermitteln Sie Zielkapazität, AC-Leistung, PV-Anbindung, Netzstandard, Standortland und Zufahrtsbedingungen.',
          'Das Projektangebot bestätigt Batteriemodule, PCS, EMS, Kühlung, Brandschutz, Fracht und Dokumentation.',
        ],
      },
      faqs: [
        {
          question: 'Warum gibt es für den C&I ESS-Schrank keinen festen Online-Kaufpreis?',
          answer: 'Kapazität (64,3–261 kWh), PCS-Leistung, Luft- oder Flüssigkeitskühlung, Zertifizierungen, Fracht und Standortbedingungen variieren je Projekt, weshalb ausschließlich auf Basis eines Projektangebots geliefert wird.',
        },
        {
          question: 'Ist der C&I ESS-Schrank für europäische Gewerbeprojekte konfigurierbar?',
          answer: 'Ja. Senden Sie uns Lieferland, Netzanschlussanforderungen, Zielkapazität, AC-Leistung und gewünschte Nachweise für eine projektspezifische Auslegung.',
        },
        {
          question: 'Welche Angaben beschleunigen das Projektangebot?',
          answer: 'Lastprofil bzw. Zielkapazität, AC-Leistung, gewünschte Überbrückungsdauer, Einsatzland, Kühlpräferenz, Brandschutzanforderungen und Lieferumfang (Incoterm).',
        },
        {
          question: 'Sind Fracht, Zölle oder Vor-Ort-Montage automatisch enthalten?',
          answer: 'Nur wenn diese Positionen ausdrücklich im unterzeichneten schriftlichen Projektangebot aufgeführt sind.',
        },
      ],
      purchaseNotice: null,
    },
  },
  nl: {
    'battery-kit': {
      product: {
        name: 'JKESS Batterijbehuizing Kit met Wielen',
        categoryLabel: 'LiFePO4 Batterijbehuizing met Wielen',
        tagline: 'Mobiele 51,2V LiFePO4-batterijbehuizing (JKLR010D/015D/020D) met optionele BMS en LCD',
        description:
          'De JKESS batterijbehuizing kit met wielen (modelreeks JKLR010D / JKLR015D / JKLR020D) is een robuuste behuizing van gegalvaniseerd staalplaat voor het bouwen van een mobiel 51,2V 16S LiFePO4-opslagsysteem. Geschikt voor 280Ah–320Ah cellen voor 15 kWh of 16 kWh na assemblage. Kies Alleen behuizing, Behuizing + LCD + BMS of CCS-versie. Batterijcellen zijn niet inbegrepen.',
        included: [
          'Robuuste behuizing van gegalvaniseerd staalplaat (IP54) met 4 zware zwenkwielen (2 met rem)',
          'Interne mechanische onderdelen, isolatieplaten en verbindingsmateriaal volgens gekozen optie',
          '4,3-inch touchscreen LCD en JK-PB V19 BMS (200A / 2A actief balanceren) bij +LCD+BMS of CCS-versie',
          'Geïntegreerde CCS-busbar en verwarmingsmat uitsluitend bij de CCS-versie (JKLR020D)',
          'Standaard paklijst en bijbehorende technische documentatie',
        ],
        notIncluded: [
          'LiFePO4 batterijcellen (afzonderlijk aan te schaffen)',
          'Omvormer, lader, externe automaat en externe bekabeling',
          'Assemblage, installatie en inbedrijfstelling op locatie',
          'Onderdelen die niet in de gekozen variant of definitieve paklijst staan',
        ],
        features: [
          'Vier zware zwenkwielen (twee met rem) voor eenvoudig verplaatsen en positioneren',
          'Gegalvaniseerd staalplaat behuizing met IP54-beschermingsontwerp',
          'Geschikt voor 16S prismatische 3,2V LiFePO4-cellen (280Ah, 304Ah, 314Ah, 320Ah)',
          'Optioneel JK-PB V19 BMS (200A / 2A actief balanceren) en 4,3-inch LCD-display',
          'CAN 2.0 / RS485 omvormercommunicatie met compatibele BMS-optie',
          'Ontworpen voor 51,2V 15 kWh of 16 kWh geassembleerde thuis- of bedrijfsopslag',
          'Schaalbaar projectontwerp afhankelijk van omvormer, BMS, zekeringen en bekabeling',
          '1 jaar fabrieksgarantie op geleverde JKESS-hardware',
        ],
        specs: [
          { key: 'Modelreeks', value: 'JKLR010D (LCD + BMS) / JKLR015D (Alleen behuizing) / JKLR020D (CCS)' },
          { key: 'Producttype', value: 'Batterijbehuizing en montagehardware-kit' },
          { key: 'Nominale spanning', value: '51,2 V (16S LiFePO4 geassembleerd)' },
          { key: 'Ondersteunde capaciteit', value: '15 kWh / 16 kWh na montage van compatibele cellen' },
          { key: 'Batterijcellen inbegrepen', value: 'Nee' },
          { key: 'Pakketopties', value: 'Alleen behuizing / Behuizing + LCD + BMS / CCS-versie' },
          { key: 'Compatibele cellen', value: '280 Ah tot 320 Ah LFP (LiFePO4)' },
          { key: 'BMS-optie', value: 'JK-PB V19 BMS (200 A / 2 A actief balanceren, CAN 2.0 / RS485)' },
          { key: 'Behuizingsmateriaal', value: 'Gegalvaniseerd staalplaat, IP54-ontwerp' },
          { key: 'Afmetingen', value: '835 × 400 × 280 mm' },
          { key: 'Gewicht', value: 'ca. 27–29 kg bruto (leeg, afhankelijk van variant)' },
          { key: 'Mobiliteit', value: '4 zware zwenkwielen, 2 met rem' },
          { key: 'Communicatie', value: 'CAN 2.0 / RS485 met compatibele BMS-optie' },
          { key: 'Garantie', value: '1 jaar op geleverde hardware' },
        ],
      },
      useCases: {
        applications: [
          'Zelfbouw thuisbatterij (15–16 kWh) en noodstroom voor zonnepanelen in NL en BE',
          'Mobiele batterijopslag voor werkplaatsen, schuren en kleinzakelijke toepassingen',
          'Projecten waar een verrijdbare staande batterijbox praktischer is dan een 19-inch rack',
        ],
        compatibleSystems: [
          '51,2V (16S) laagspannings LiFePO4-batterijsystemen',
          'Hybride omvormers met CAN 2.0 of RS485 communicatie (bijv. Victron, Deye, Growatt)',
          '280Ah tot 320Ah prismatische LiFePO4-cellen',
        ],
        selectionNotes: [
          'Kies Behuizing + LCD + BMS (JKLR010D) voor geïntegreerde beveiliging en lokale monitoring.',
          'Kies Alleen behuizing (JKLR015D) als u uw eigen BMS en elektronica gebruikt.',
          'Batterijcellen zijn bij geen enkele optie inbegrepen.',
        ],
      },
      seoContent: {
        projectFit:
          'Deze verrijdbare LiFePO4-batterijbehuizing is ontwikkeld voor installateurs en gevorderde zelfbouwers die een duurzame 51,2V 15–16 kWh behuizing uit gegalvaniseerd staalplaat zoeken.',
        installationNotes: [
          'Controleer vooraf de exacte celafmetingen (ca. 173,7 × 71,7 × 207,2 mm), omvormerprotocol en kabelgeleiding.',
          'Zorg voor voldoende vloerruimte, ventilatie en draagkracht voor het geassembleerde gewicht.',
          'Gebruik de meegeleverde epoxy-isolatieplaten tussen cellen en behuizing.',
        ],
        procurementNotes: [
          'Deel uw beoogde capaciteit, celtype, omvormermodel en land van bestemming voor compatibiliteitscontrole.',
          'Voor grotere aantallen of wederverkoop bieden wij een zakelijke offerte op maat.',
        ],
      },
      faqs: [
        {
          question: 'Zijn batterijcellen inbegrepen bij de JKESS batterijbehuizing met wielen?',
          answer: 'Nee. U bestelt uitsluitend de behuizing en eventueel het LCD, BMS of CCS-pakket van de gekozen variant. Compatibele 280Ah–320Ah LiFePO4-cellen koopt u apart.',
        },
        {
          question: 'Wat is het verschil tussen JKLR015D, JKLR010D en JKLR020D?',
          answer: 'JKLR015D is alleen de behuizing ($300), JKLR010D bevat tevens het 4,3-inch LCD en JK-PB V19 BMS ($400), en JKLR020D voegt het geïntegreerde CCS-busbarsysteem toe ($599).',
        },
        {
          question: 'Is verzending naar Nederland en België gratis?',
          answer: 'Ja. Alle EU-afleveradressen krijgen gratis standaardverzending (1–3 werkdagen verwerking + 7–35 werkdagen transport). Bij het afrekenen wordt het USD-bedrag direct tegen de dagkoers in EUR vastgezet.',
        },
        {
          question: 'Kan ik vooraf de compatibiliteit met mijn omvormer laten controleren?',
          answer: 'Ja, stuur uw omvormermodel, firmwareversie en gekozen BMS-optie door zodat wij het CAN- of RS485-protocol kunnen bevestigen.',
        },
      ],
      purchaseNotice: {
        title: 'Batterijcellen zijn niet inbegrepen',
        description:
          'Deze aanbieding omvat alleen de behuizing en de BMS-/LCD-/CCS-hardware van de geselecteerde optie. Compatibele LiFePO4-cellen moeten afzonderlijk worden gekocht.',
        schemaValue: 'Nee — compatibele LiFePO4-batterijcellen worden afzonderlijk verkocht',
        metadataSentence: 'Batterijcellen zijn niet inbegrepen.',
      },
      shippingMetadataSentence: NL_SHIPPING_SENTENCE,
    },
    '6u-battery-kit': {
      product: {
        name: 'JKESS 6U Batterijset (19-inch Rack)',
        categoryLabel: '6U Rack-Batterijbehuizing',
        tagline: '19-inch 6U LiFePO4-rackbehuizing (JKLU010D/015D/020D) met optionele BMS en LCD',
        description:
          'De JKESS 6U batterijset (modelreeks JKLU010D / JKLU015D / JKLU020D) is een 19-inch rackbehuizing van gegalvaniseerd staalplaat voor een compacte 51,2V 16S LiFePO4-batterijmodule (15 kWh na montage van compatibele 280Ah–320Ah cellen). Kies Alleen behuizing, Behuizing + LCD + BMS of CCS-versie. Batterijcellen zijn niet inbegrepen.',
        included: [
          '6U rackbehuizing van gegalvaniseerd staalplaat voor standaard 19-inch kasten',
          'Interne mechanische onderdelen en montagemateriaal volgens gekozen pakket',
          '4,3-inch LCD en JK-PB V19 BMS bij Behuizing + LCD + BMS (JKLU010D) of CCS-versie (JKLU020D)',
          'Geïntegreerde CCS-busbar en verwarmingsmat uitsluitend bij de CCS-versie (JKLU020D)',
          'Standaard paklijst en technische documentatie',
        ],
        notIncluded: [
          'LiFePO4 batterijcellen',
          'Externe 19-inch serverkast, omvormer, lader, externe automaat en bekabeling',
          'Assemblage, installatie en inbedrijfstelling op locatie',
          'Alle componenten die niet op de paklijst staan',
        ],
        features: [
          'Standaard 6U 19-inch rackformaat voor serverkasten en technische ruimtes',
          'Geschikt voor 51,2V 15 kWh geassembleerde 16S LiFePO4-modules',
          'Behuizing van gegalvaniseerd staalplaat (IP20 binnentoepassing)',
          'Optioneel JK-PB V19 BMS (200A / 2A actief balanceren) en 4,3-inch LCD-touchscreen',
          'CAN 2.0 / RS485 communicatie voor hybride omvormers en parallelle schakeling',
          'Modulair uitbreidbaar in meerdere parallelle rackmodules',
          'Eenvoudige bediening en onderhoud aan de voorzijde',
          '1 jaar garantie op geleverde JKESS-hardware',
        ],
        specs: [
          { key: 'Model', value: 'JKLU010D (LCD + BMS) / JKLU015D (Alleen behuizing) / JKLU020D (CCS)' },
          { key: 'Producttype', value: '6U rack-batterijbehuizing en montagekit' },
          { key: 'Ondersteunde capaciteit', value: '15 kWh na montage van compatibele cellen' },
          { key: 'Batterijcellen inbegrepen', value: 'Nee' },
          { key: 'Nominale spanning', value: '51,2 V (16S LiFePO4 geassembleerd)' },
          { key: 'Pakketopties', value: 'Alleen behuizing / Behuizing + LCD + BMS / CCS-versie' },
          { key: 'Formaat', value: '6U rack-mount, 19 inch' },
          { key: 'Celchemie', value: 'LiFePO4 compatibel (280 Ah tot 320 Ah)' },
          { key: 'BMS-optie', value: 'JK-PB V19 BMS (200 A / 2 A actief balanceren, CAN 2.0 / RS485)' },
          { key: 'Communicatie', value: 'CAN 2.0 / RS485 met compatibele BMS-optie' },
          { key: 'Display', value: 'Optioneel 4,3-inch LCD-touchscreen' },
          { key: 'Bedrijfstemperatuur', value: '-20 °C tot +60 °C (componentafhankelijk)' },
          { key: 'Behuizing & bescherming', value: 'Gegalvaniseerd staalplaat, IP20 binnenbehuizing' },
          { key: 'Afmetingen', value: '715 × 472 × 270 mm' },
          { key: 'Gewicht', value: 'ca. 23–25 kg leeg (afhankelijk van variant)' },
          { key: 'Garantie', value: '1 jaar op geleverde hardware' },
        ],
      },
      useCases: {
        applications: [
          '19-inch rack zonne-energieopslag voor woningen en mkb',
          'Telecom noodstroom en apparatuurruimtes',
          'Off-grid en hybride omvormersystemen met modulaire uitbreiding',
        ],
        compatibleSystems: [
          'Standaard 19-inch batterijkasten en racks',
          '51,2V LiFePO4 opslagplatforms',
          'Omvormer- en monitoringsystemen met CAN 2.0 of RS485',
        ],
        selectionNotes: [
          'Kies Behuizing + LCD + BMS (JKLU010D) voor een complete elektronica-oplossing.',
          'Kies Alleen behuizing (JKLU015D) wanneer u zelf een BMS levert.',
          'De vermelde 15 kWh capaciteit vereist afzonderlijk gemonteerde LiFePO4-cellen.',
        ],
      },
      seoContent: {
        projectFit:
          'De JKESS 6U batterijset biedt een compacte 19-inch rackoplossing van gegalvaniseerd staalplaat voor professionele en zelfbouw 51,2V LiFePO4-projecten.',
        installationNotes: [
          'Controleer rackdiepte, draagvermogen, koeling en vrije ruimte aan de voorzijde.',
          'Plan parallelle adressering, beveiligingsautomaten en kabeldiktes voor meerdere modules.',
          'Verifieer CAN- of RS485-compatibiliteit met de omvormer tijdens inbedrijfstelling.',
        ],
        procurementNotes: [
          'Vermeld gewenste capaciteit, aantal modules, omvormermodel en celtype bij projectaanvragen.',
          'Kies de CCS-versie (JKLU020D) voor snellere montage met geïntegreerde busbars.',
        ],
      },
      faqs: [
        {
          question: 'Zijn batterijcellen inbegrepen bij de 6U batterijset?',
          answer: 'Nee. De 15 kWh capaciteit geldt na montage van compatibele 280Ah–320Ah LiFePO4-cellen, die afzonderlijk moeten worden aangeschaft.',
        },
        {
          question: 'Wordt de 19-inch kast meegeleverd?',
          answer: 'Nee. De set bestaat uit de 6U batterijbehuizing en de geselecteerde elektronica (LCD/BMS/CCS). Externe kasten, cellen en omvormers zijn uitgesloten.',
        },
        {
          question: 'Kan ik meerdere 6U modules parallel gebruiken?',
          answer: 'Ja, met compatibele cellen en JK-PB BMS kunnen meerdere modules parallel worden geschakeld volgens het omvormer- en beveiligingsontwerp.',
        },
        {
          question: 'Wat zijn de prijzen van de 6U-varianten?',
          answer: 'Alleen behuizing (JKLU015D) $280, Behuizing + LCD + BMS (JKLU010D) $499 en CCS-versie (JKLU020D) $599, inclusief gratis standaardverzending binnen de EU.',
        },
      ],
      purchaseNotice: {
        title: 'Batterijcellen zijn niet inbegrepen',
        description:
          'Deze aanbieding omvat alleen de 6U rackbehuizing en de BMS-/LCD-/CCS-hardware van de gekozen variant. Compatibele LiFePO4-cellen worden apart verkocht.',
        schemaValue: 'Nee — compatibele LiFePO4-batterijcellen worden afzonderlijk verkocht',
        metadataSentence: 'Batterijcellen zijn niet inbegrepen.',
      },
      shippingMetadataSentence: NL_SHIPPING_SENTENCE,
    },
    'high-voltage-kit': {
      product: {
        name: 'JKESS Hoogspannings-BMS-Kit (BCU & BMU)',
        categoryLabel: 'Hoogspannings-BMS Hardware',
        tagline: 'BCU-B3 masterboxen (HV-BC150/HV-BC250) en BMU-H5-16 slaveboxen (HV-B6U) voor ESS',
        description:
          'De JKESS hoogspanningskit levert modulaire BMS-besturingshardware voor commerciële hoogspannings-energieopslag. U selecteert een afzonderlijke 100A of 200A BCU-masterbox (HV-BC150 / HV-BC250) of BMU-slavebox (HV-B6U). De getoonde prijs geldt uitsluitend voor die gekozen box. Cellen, modules, racks, PCS en EMS zijn niet inbegrepen.',
        included: [
          'De gekozen 100A of 200A BCU-masterbox (HV-BC150 / HV-BC250) of BMU-slavebox (HV-B6U)',
          'Geïntegreerde meet-, besturings- en communicatiehardware voor het gekozen model',
          'Standaard accessoires en documentatie volgens paklijst',
          'Configuratieondersteuning op basis van uw projectgegevens',
        ],
        notIncluded: [
          'Batterijcellen, batterijmodules en complete batterijpakketten',
          'Extra niet-geselecteerde master- of slaveboxen',
          'Batterijrack, hoogspanningskabels, contactoren, PCS, EMS en omvormer',
          'Systeemengineering, installatie en inbedrijfstelling op locatie tenzij apart geoffreerd',
        ],
        features: [
          'BCU-B3 masterbesturing met op ISO 26262 gericht veiligheidsontwerp en 1500V-detectie',
          'BMU-H5-16 slavebesturing met ±5mV nauwkeurigheid en 2A bidirectioneel actief balanceren',
          'SOC / SOH / SOP-berekening voor commerciële hoogspanningsracks',
          'Meting van 9 tot 16 serieschakelingscellen en 8 temperatuurkanalen per slave',
          'Ondersteuning voor Remote OTA en IoT-monitoring afhankelijk van systeemarchitectuur',
          'Meervoudige isolatiebewaking (≥20 MΩ) en hoogspannings-interlock (HVIL)',
          'CAN (×2), RS485 (×4) en isoSPI daisy-chain voor PCS- en EMS-koppeling',
          'Geschikt voor LFP, NMC, LMO en LTO batterijchemie',
        ],
        specs: [
          { key: 'Modelreeks', value: 'HV-BC150 (100A Master) / HV-BC250 (200A Master) / HV-B6U (Slave)' },
          { key: 'Producttype', value: 'Hoogspannings-BMS besturingshardware' },
          { key: 'Bestelomvang', value: 'Eén geselecteerde master- of slavebox per bestelde eenheid' },
          { key: 'Batterijcellen inbegrepen', value: 'Nee' },
          { key: 'Masterbesturing', value: 'BCU-B3 — ISO 26262-gericht ontwerp, 1500V-detectie' },
          { key: 'Slavebesturing', value: 'BMU-H5-16 — 16 cellen, 2A actief balanceren' },
          { key: 'Spanningsnauwkeurigheid', value: '±5 mV (BMU) / ≤1 % BCU-totaalspanning' },
          { key: 'Stroomdetectie', value: '-300 A tot +300 A, ≤1 % nauwkeurigheid' },
          { key: 'Isolatie', value: '≥20 MΩ, hoogspannings-interlock (HVIL)' },
          { key: 'Communicatie', value: 'CAN ×2 / RS485 ×4 / isoSPI daisy-chain' },
          { key: 'Gewicht', value: '18,1 kg (HV-BC150) / 22,9 kg (HV-BC250) / 19,7 kg (HV-B6U)' },
          { key: 'Bedrijfstemperatuur', value: '-25 °C tot +85 °C' },
        ],
      },
      useCases: {
        applications: [
          'Commerciële en industriële hoogspannings-energieopslagsystemen',
          'PCS- en EMS-geïntegreerde batterijracks met BCU/BMU-coördinatie',
          'Hoogspanningsclusters met actief balanceren en bewaking op afstand',
        ],
        compatibleSystems: [
          '100A en 200A hoogspannings-BMS architecturen',
          'PCS/EMS-systemen met CAN, RS485 of isoSPI communicatie',
          'LFP, NMC, LMO en LTO batterijsystemen',
        ],
        selectionNotes: [
          'Elke getoonde prijs geldt voor één gekozen master- of slavebox.',
          'Stem de aantallen master- en slaveboxen af op basis van celtopologie en EMS-ontwerp.',
          'Batterijcellen, racks, PCS en EMS zijn niet inbegrepen.',
        ],
      },
      seoContent: {
        projectFit:
          'De JKESS hoogspannings-BMS-kit is bedoeld voor integratoren die commerciële hoogspanningsracks ontwerpen met BCU-B3 master- en BMU-H5-16 slavehardware.',
        installationNotes: [
          'Bevestig totaalspanning, celaantal, stroomklasse en aantal master/slave-boxen voor bestelling.',
          'Voorzie geïsoleerde kabeltrajecten voor hoogspanningsdetectie, communicatie en HVIL.',
          'Stem CAN-, RS485- of isoSPI-protocollen af met de PCS- en EMS-leverancier.',
        ],
        procurementNotes: [
          'Kies 100A (HV-BC150) voor gemiddelde stromen of 200A (HV-BC250) voor zwaardere racks.',
          'Deel uw enkelvoudig schema en PCS-model voor een technische controle.',
        ],
      },
      faqs: [
        {
          question: 'Wat is inbegrepen in de prijs van de hoogspanningskit?',
          answer: 'Alleen de gekozen 100A of 200A BCU-masterbox ($1.020 / $1.180) of BMU-slavebox ($390 / $420). Cellen, modules, racks, PCS en EMS zijn niet inbegrepen.',
        },
        {
          question: 'Hoeveel BCU- en BMU-boxen zijn nodig per rack?',
          answer: 'Meestal één BCU-master per rack en meerdere BMU-slaves afhankelijk van het aantal serieschakelingscellen en de module-indeling.',
        },
        {
          question: 'Hoe kies ik tussen 100A en 200A?',
          answer: 'Baseer de keuze op continu- en piekstroom, packspanning, PCS-vermogen, thermisch ontwerp en beveiligingscomponenten.',
        },
        {
          question: 'Kan JKESS de PCS/EMS-compatibiliteit vooraf beoordelen?',
          answer: 'Ja, stuur uw PCS/EMS-model en protocolvereisten in voor beoordeling van CAN, RS485 of isoSPI.',
        },
      ],
      purchaseNotice: {
        title: 'Batterijcellen en packs zijn niet inbegrepen',
        description:
          'Deze aanbieding omvat alleen de geselecteerde hoogspannings-BMS-besturingsbox (BCU master of BMU slave). Batterijcellen, modules en complete packs worden afzonderlijk verkocht.',
        schemaValue: 'Nee — batterijcellen, modules en complete packs worden afzonderlijk verkocht',
        metadataSentence: 'Batterijcellen en packs zijn niet inbegrepen.',
      },
      shippingMetadataSentence: NL_SHIPPING_SENTENCE,
    },
    'tness-ci-ess-cabinet': {
      product: {
        name: 'C&I Hoogspannings-ESS-Kast',
        categoryLabel: 'Configureerbare C&I ESS-Kast',
        tagline: 'Projectmatig geconfigureerde zakelijke en industriële energieopslagkast (64,3–261 kWh)',
        description:
          'De JKESS C&I hoogspannings-ESS-kast is een configureerbaar buitenplatform voor commerciële en industriële energieopslag van circa 64,3 kWh tot 261 kWh met lucht- of vloeistofkoeling. De definitieve projectofferte bepaalt de exacte batterijmodules, BMS, PCS, EMS, koeling, brandbeveiliging en diensten.',
        included: [
          'De in de projectofferte gespecificeerde ESS-kast met fabrieksmatig geïntegreerde componenten',
          'Geselecteerde batterijmodules, BMS, PCS, EMS, koeling, brandbeveiliging en monitoring volgens offerte',
          'Fabrieksassemblage en functionele test van de geoffreerde configuratie',
          'Technische documentatie en ondersteuning op afstand zoals overeengekomen',
        ],
        notIncluded: [
          'Civiele werken, fundering, kraanwerk en terreinvoorbereiding tenzij geoffreerd',
          'AC/DC-terreinkabels, schakelinstallaties, transformator en netaansluiting tenzij geoffreerd',
          'Installatie en inbedrijfstelling op locatie tenzij geoffreerd',
          'Vracht, invoerrechten, belastingen of certificeringen buiten de schriftelijke offerte',
        ],
        features: [
          'Capaciteitsconfiguraties van circa 64,3 kWh tot 261 kWh per kast',
          'Modulaire kastarchitectuur met snelkoppel-batterijmodules',
          'Geïntegreerd hoogspannings-BMS met actief balanceren waar van toepassing',
          'Keuze uit intelligente luchtkoeling of vloeistofkoeling',
          'IP55 buitenbehuizing met tot C4 corrosiebescherming',
          'Meervoudige elektrische beveiliging voor zakelijke netten',
          'Brandbeveiligingsopties op pack- en kastniveau',
          'Monitoring via WiFi, 4G, LAN, CAN, RS485 en Ethernet',
        ],
        specs: [
          { key: 'Producttype', value: 'Op projectbasis geconfigureerde C&I-energieopslagkast' },
          { key: 'Leveringsomvang', value: 'Vastgelegd in de ondertekende projectofferte' },
          { key: 'Capaciteitsbereik', value: '64,3 / 80,4 / 100,3 / 112,5 / 120,57 / 215,04 / 241 / 261 kWh' },
          { key: 'Koelopties', value: 'Intelligente luchtkoeling / vloeistofkoeling' },
          { key: 'Batterijchemie', value: 'LFP 3,2 V 280 Ah / 314 Ah cellen (configuratieafhankelijk)' },
          { key: 'AC-vermogensbereik', value: '30 kW tot 125 kW' },
          { key: 'PV-ingangsbereik', value: '45,5 kW tot 200 kW max. (configuratieafhankelijk)' },
          { key: 'DC-spanningsbereik', value: '165,5 V tot 949 V (configuratieafhankelijk)' },
          { key: 'Rendement', value: '≥88 % (configuratieafhankelijk)' },
          { key: 'Beschermingsklasse', value: 'IP55 buitenkast, tot C4 corrosiebescherming' },
          { key: 'Communicatie', value: 'WiFi / 4G / LAN / CAN / RS485 / Ethernet' },
          { key: 'Bedrijfstemperatuur', value: '-20 °C tot +55 °C' },
          { key: 'Afmetingen', value: '1050 × 1150 × 1820 mm tot 1200 × 1490 × 2472 mm' },
          { key: 'Gewicht', value: '≤850 kg tot ca. 2700 kg (configuratieafhankelijk)' },
        ],
      },
      useCases: {
        applications: [
          'Peak shaving en netcongestiebeheer voor bedrijven en logistieke centra',
          'Noodstroomvoorziening voor fabrieken, ziekenhuizen, hotels en winkelcentra',
          'Zelfconsumptie van zonne-energie en ondersteuning van EV-laadpleinen',
        ],
        compatibleSystems: [
          'Commerciële projecten met 30 kW tot 125 kW AC-vermogen',
          'Buitenopstelling (IP55) met lucht- of vloeistofkoeling',
          'EMS- en cloudmonitoring via CAN, RS485, LAN, WiFi of 4G',
        ],
        selectionNotes: [
          'Vraag een projectofferte aan zodra capaciteit, AC-vermogen, koelmethode en locatie bekend zijn.',
          'De getekende offerte is leidend voor alle meegeleverde apparatuur en diensten.',
          'Stem brandbeveiliging, netaansluiting en documentatievereisten vooraf af.',
        ],
      },
      seoContent: {
        projectFit:
          'De C&I hoogspannings-ESS-kast is ontworpen voor zakelijke eindklanten, EPC’s en installateurs die een volledig afgestemde 64,3–261 kWh opslagkast zoeken.',
        installationNotes: [
          'Beoordeel buitenlocatie, fundering, ventilatieruimte, omgevingstemperatuur en brandveiligheid.',
          'Kies lucht- of vloeistofkoeling op basis van vermogensdichtheid en dagelijkse cycli.',
          'Coördineer PCS, EMS, netkoppeling en monitoring tijdens het projectontwerp.',
        ],
        procurementNotes: [
          'Deel doelcapaciteit, AC-vermogen, PV-aansluiting, netstandaard en bestemmingsland.',
          'De definitieve offerte bevestigt modules, PCS, EMS, koeling, brandbeveiliging en leveringscondities.',
        ],
      },
      faqs: [
        {
          question: 'Waarom heeft de C&I ESS-kast geen vaste online verkoopprijs?',
          answer: 'Capaciteit (64,3–261 kWh), PCS-vermogen, koeling, brandbeveiliging, documentatie en transport verschillen per project; daarom leveren wij uitsluitend op basis van een projectofferte.',
        },
        {
          question: 'Is deze ESS-kast geschikt voor Europese netcongestie- en peak-shavingprojecten?',
          answer: 'Ja. Stuur uw land, netvereisten, gewenste capaciteit, AC-vermogen en benodigde certificeringsdocumenten voor een offertebeoordeling.',
        },
        {
          question: 'Welke projectgegevens zijn nodig voor een snelle offerte?',
          answer: 'Doelcapaciteit, AC-vermogen, belastingprofiel, land van bestemming, koelvoorkeur, brandbeveiligingseisen en gewenste Incoterm.',
        },
        {
          question: 'Zijn transport en installatie standaard inbegrepen?',
          answer: 'Alleen wanneer deze expliciet in de ondertekende projectofferte zijn opgenomen.',
        },
      ],
      purchaseNotice: null,
    },
  },
  fr: {
    'battery-kit': {
      product: {
        name: 'Kit de boîtier de batterie JKESS sur roulettes',
        categoryLabel: 'Kit de boîtier de batterie sur roulettes',
        tagline: 'Kit boîtier LiFePO4 51,2V mobile (JKLR010D/015D/020D) avec BMS et écran LCD en option',
        description:
          'Le kit batterie JKESS sur roulettes (série JKLR010D / JKLR015D / JKLR020D) est un ensemble robuste en tôle d’acier galvanisé destiné à assembler un système de stockage LiFePO4 51,2 V 16S mobile. Il accepte des cellules de 280 Ah à 320 Ah pour des configurations assemblées de 15 kWh ou 16 kWh. Choisissez Boîtier seul, Boîtier + LCD + BMS ou Version CCS. Les cellules de batterie ne sont pas incluses.',
        included: [
          'Boîtier robuste en tôle d’acier galvanisé (IP54) avec 4 roulettes renforcées (2 avec frein)',
          'Éléments mécaniques internes, plaques isolantes et matériel de connexion selon l’option choisie',
          'Écran tactile LCD 4,3 pouces et BMS JK-PB V19 (200A / équilibrage actif 2A) avec Boîtier + LCD + BMS ou Version CCS',
          'Jeu de barres CCS intégré et tapis chauffant uniquement avec la Version CCS (JKLR020D)',
          'Liste de colisage standard et documentation produit applicable',
        ],
        notIncluded: [
          'Cellules de batterie LiFePO4 (vendues séparément)',
          'Onduleur, chargeur, disjoncteur externe et câblage externe',
          'Assemblage, installation et mise en service sur site',
          'Tout composant non indiqué dans la variante sélectionnée ou la liste de colisage finale',
        ],
        features: [
          'Quatre roulettes robustes (dont deux avec frein) facilitant le déplacement et le positionnement',
          'Boîtier en tôle d’acier galvanisé conçu selon la protection IP54',
          'Compatible avec des cellules prismatiques LiFePO4 3,2V 16S (280Ah, 304Ah, 314Ah, 320Ah)',
          'Ensemble BMS JK-PB V19 (200A / équilibrage actif 2A) et écran LCD 4,3 pouces en option',
          'Communication onduleur CAN 2.0 et RS485 avec l’option BMS compatible',
          'Conçu pour des batteries assemblées 51,2 V de 15 kWh ou 16 kWh',
          'Conception évolutive en parallèle selon l’onduleur, le BMS, les protections et le câblage',
          'Garantie d’un an sur le matériel JKESS fourni',
        ],
        specs: [
          { key: 'Série de modèles', value: 'JKLR010D (LCD + BMS) / JKLR015D (Boîtier seul) / JKLR020D (CCS)' },
          { key: 'Type de produit', value: 'Kit de boîtier de batterie et de matériel d’assemblage' },
          { key: 'Tension nominale', value: '51,2 V (configuration assemblée 16S LiFePO4)' },
          { key: 'Capacité assemblée prise en charge', value: '15 kWh / 16 kWh après installation de cellules compatibles' },
          { key: 'Cellules de batterie incluses', value: 'Non' },
          { key: 'Options du kit', value: 'Boîtier seul / Boîtier + LCD + BMS / Version CCS' },
          { key: 'Cellules compatibles', value: 'LFP (LiFePO4) de 280 Ah à 320 Ah' },
          { key: 'Option BMS', value: 'JK-PB V19 BMS (200 A / équilibrage actif 2 A, CAN 2.0 / RS485)' },
          { key: 'Matériau du boîtier', value: 'Tôle d’acier galvanisé, conception IP54' },
          { key: 'Dimensions', value: '835 × 400 × 280 mm' },
          { key: 'Poids', value: 'Environ 27–29 kg brut à vide, selon la variante' },
          { key: 'Mobilité', value: '4 roulettes robustes, dont 2 avec frein' },
          { key: 'Communication', value: 'CAN 2.0 / RS485 avec l’option BMS compatible' },
          { key: 'Garantie', value: '1 an sur le matériel fourni' },
        ],
      },
      useCases: {
        applications: [
          'Alimentation de secours résidentielle et stockage solaire domestique 51,2 V',
          'Systèmes de batterie mobiles pour ateliers, chalets et petits sites commerciaux',
          'Projets d’assemblage nécessitant un déplacement et un positionnement faciles au sol',
        ],
        compatibleSystems: [
          'Systèmes de batterie LiFePO4 basse tension 51,2 V (16S)',
          'Onduleurs hybrides utilisant les protocoles CAN 2.0 ou RS485',
          'Configurations de cellules prismatiques LFP de 280 Ah à 320 Ah',
        ],
        selectionNotes: [
          'Choisissez Boîtier + LCD + BMS (JKLR010D) pour une protection et une surveillance intégrées.',
          'Choisissez Boîtier seul (JKLR015D) lorsque le BMS et l’électronique sont fournis séparément.',
          'Les cellules de batterie doivent être achetées séparément pour toutes les variantes.',
        ],
      },
      seoContent: {
        projectFit:
          'Ce kit de boîtier sur roulettes en tôle d’acier galvanisé s’adresse aux installateurs et assembleurs réalisant des batteries 51,2 V LiFePO4 (15–16 kWh) avec BMS JK-PB V19 en option.',
        installationNotes: [
          'Vérifiez les dimensions des cellules (173,7 × 71,7 × 207,2 mm), le protocole de l’onduleur et le cheminement des câbles avant l’assemblage.',
          'Prévoyez un dégagement suffisant pour les roulettes, le rayon de courbure des câbles et la ventilation.',
          'Installez les plaques isolantes époxy fournies entre les cellules et la structure métallique.',
        ],
        procurementNotes: [
          'Indiquez la capacité visée, le modèle de cellules, l’onduleur et le pays de destination pour confirmation.',
          'Pour les commandes en volume ou OEM, demandez un devis écrit personnalisé.',
        ],
      },
      faqs: [
        {
          question: 'Les cellules de batterie sont-elles incluses avec le kit sur roulettes ?',
          answer: 'Non. Le kit fournit le boîtier en tôle d’acier galvanisé ainsi que le LCD, le BMS ou le CCS selon l’option choisie. Les cellules LiFePO4 280Ah–320Ah sont vendues séparément.',
        },
        {
          question: 'Quelle est la différence entre JKLR015D, JKLR010D et JKLR020D ?',
          answer: 'JKLR015D est le boîtier seul ($300), JKLR010D inclut l’écran LCD 4,3" et le BMS JK-PB V19 ($400), et JKLR020D ajoute le jeu de barres CCS intégré ($599).',
        },
        {
          question: 'La livraison vers la France et l’Union européenne est-elle gratuite ?',
          answer: 'Oui, la livraison standard dans l’UE est gratuite en commande directe (1–3 jours ouvrés de préparation + 7–35 jours ouvrés de transport) avec conversion EUR au taux du jour au paiement.',
        },
        {
          question: 'JKESS peut-il confirmer la compatibilité avec mon onduleur ?',
          answer: 'Oui. Communiquez la marque, le modèle et le firmware de l’onduleur pour valider la communication CAN 2.0 ou RS485.',
        },
      ],
      purchaseNotice: {
        title: 'Les cellules de batterie ne sont pas incluses',
        description:
          'Cette offre couvre uniquement le matériel du kit batterie (boîtier et électronique prévue dans la variante choisie). Les cellules LiFePO4 compatibles doivent être achetées séparément.',
        schemaValue: 'Non — les cellules de batterie LiFePO4 compatibles sont vendues séparément',
        metadataSentence: 'Les cellules de batterie ne sont pas incluses.',
      },
      shippingMetadataSentence: FR_SHIPPING_SENTENCE,
    },
    '6u-battery-kit': {
      product: {
        name: 'Kit batterie JKESS 6U (Rack 19 pouces)',
        categoryLabel: 'Boîtier batterie rack 6U',
        tagline: 'Boîtier rack 19 pouces 6U (JKLU010D/015D/020D) pour LiFePO4 51,2V avec BMS et LCD en option',
        description:
          'Le kit batterie JKESS 6U (série JKLU010D / JKLU015D / JKLU020D) est un boîtier rack 19 pouces en tôle d’acier galvanisé pour assembler un module LiFePO4 51,2 V 16S compact (15 kWh après installation de cellules 280Ah–320Ah compatibles). Choisissez Boîtier seul, Boîtier + LCD + BMS ou Version CCS. Les cellules ne sont pas incluses.',
        included: [
          'Boîtier rack 6U en tôle d’acier galvanisé pour baies standard 19 pouces',
          'Pièces mécaniques internes et visserie selon la variante sélectionnée',
          'Écran tactile LCD 4,3 pouces et BMS JK-PB V19 avec Boîtier + LCD + BMS (JKLU010D) ou Version CCS (JKLU020D)',
          'Jeu de barres CCS intégré et tapis chauffant uniquement avec la Version CCS (JKLU020D)',
          'Liste de colisage standard et documentation technique',
        ],
        notIncluded: [
          'Cellules de batterie LiFePO4',
          'Baie rack 19 pouces externe, onduleur, chargeur, disjoncteur externe et câbles externes',
          'Assemblage, installation et mise en service sur site',
          'Tout composant non mentionné sur la liste de colisage',
        ],
        features: [
          'Format rack 6U standard 19 pouces pour baies solaires et locaux techniques',
          'Conçu pour un module assemblé LiFePO4 51,2 V 15 kWh (16S 280Ah–320Ah)',
          'Structure robuste en tôle d’acier galvanisé (IP20 intérieur)',
          'Option BMS JK-PB V19 (200A / équilibrage actif 2A) et écran LCD tactile 4,3 pouces',
          'Communication CAN 2.0 / RS485 avec onduleurs compatibles',
          'Architecture modulaire prévue pour l’extension en parallèle',
          'Accès frontal pour câblage, adressage DIP et maintenance',
          'Garantie d’un an sur le matériel JKESS fourni',
        ],
        specs: [
          { key: 'Modèle', value: 'JKLU010D (LCD + BMS) / JKLU015D (Boîtier seul) / JKLU020D (CCS)' },
          { key: 'Type de produit', value: 'Kit boîtier batterie rack 6U et matériel d’assemblage' },
          { key: 'Capacité assemblée prise en charge', value: '15 kWh après installation de cellules compatibles' },
          { key: 'Cellules de batterie incluses', value: 'Non' },
          { key: 'Tension nominale', value: '51,2 V (configuration assemblée 16S LiFePO4)' },
          { key: 'Options du kit', value: 'Boîtier seul / Boîtier + LCD + BMS / Version CCS' },
          { key: 'Format', value: 'Montage rack 6U, 19 pouces' },
          { key: 'Chimie compatible', value: 'LiFePO4 (280 Ah à 320 Ah)' },
          { key: 'Option BMS', value: 'JK-PB V19 BMS (200 A / équilibrage actif 2 A, CAN 2.0 / RS485)' },
          { key: 'Communication', value: 'CAN 2.0 / RS485 avec option BMS compatible' },
          { key: 'Écran', value: 'Écran tactile LCD 4,3 pouces en option' },
          { key: 'Température de fonctionnement', value: '-20 °C à +60 °C (selon composants)' },
          { key: 'Boîtier & protection', value: 'Tôle d’acier galvanisé, IP20 intérieur' },
          { key: 'Dimensions', value: '715 × 472 × 270 mm' },
          { key: 'Poids', value: 'Environ 23–25 kg à vide selon variante' },
          { key: 'Garantie', value: '1 an sur le matériel fourni' },
        ],
      },
      useCases: {
        applications: [
          'Stockage solaire résidentiel et tertiaire en baie 19 pouces',
          'Alimentation de secours télécom et salles d’équipements',
          'Systèmes hybrides ou autonomes nécessitant une extension modulaire',
        ],
        compatibleSystems: [
          'Baies et racks 19 pouces standard',
          'Plateformes de stockage LiFePO4 51,2 V',
          'Onduleurs et systèmes de supervision CAN 2.0 / RS485',
        ],
        selectionNotes: [
          'Choisissez Boîtier + LCD + BMS (JKLU010D) pour l’électronique intégrée.',
          'Choisissez Boîtier seul (JKLU015D) si le BMS est fourni séparément.',
          'La capacité de 15 kWh nécessite l’installation séparée de cellules LiFePO4 compatibles.',
        ],
      },
      seoContent: {
        projectFit:
          'Le kit batterie 6U JKESS fournit une enveloppe rack 19 pouces en tôle d’acier galvanisé conçue pour les modules LiFePO4 51,2 V résidentiels, télécoms et tertiaires.',
        installationNotes: [
          'Vérifiez la profondeur de baie, la capacité de charge des rails et la ventilation.',
          'Planifiez l’adressage parallèle, les disjoncteurs DC et les câbles de puissance.',
          'Validez le protocole CAN ou RS485 avec l’onduleur lors de la mise en service.',
        ],
        procurementNotes: [
          'Indiquez la disposition de baie, le nombre de modules, l’onduleur et le type de cellules.',
          'Optez pour la Version CCS (JKLU020D) pour un câblage interne intégré.',
        ],
      },
      faqs: [
        {
          question: 'Les cellules LiFePO4 sont-elles incluses avec le kit 6U ?',
          answer: 'Non. La capacité annoncée de 15 kWh suppose l’installation séparée de cellules LiFePO4 280Ah–320Ah compatibles.',
        },
        {
          question: 'La baie rack 19 pouces est-elle incluse ?',
          answer: 'Non. Le produit concerne uniquement le boîtier 6U et l’électronique prévue par la variante choisie.',
        },
        {
          question: 'Peut-on installer plusieurs kits 6U en parallèle ?',
          answer: 'Oui, après installation de cellules compatibles et du BMS JK-PB, plusieurs modules peuvent fonctionner en parallèle selon la configuration de l’onduleur.',
        },
        {
          question: 'Quels sont les tarifs des trois versions 6U ?',
          answer: 'Boîtier seul (JKLU015D) $280, Boîtier + LCD + BMS (JKLU010D) $499 et Version CCS (JKLU020D) $599, avec livraison standard UE gratuite.',
        },
      ],
      purchaseNotice: {
        title: 'Les cellules de batterie ne sont pas incluses',
        description:
          'Cette offre couvre uniquement le boîtier 6U et le matériel BMS/LCD/CCS indiqué pour l’option choisie. Les cellules LiFePO4 compatibles sont vendues séparément.',
        schemaValue: 'Non — les cellules de batterie LiFePO4 compatibles sont vendues séparément',
        metadataSentence: 'Les cellules de batterie ne sont pas incluses.',
      },
      shippingMetadataSentence: FR_SHIPPING_SENTENCE,
    },
    'high-voltage-kit': {
      product: {
        name: 'Kit BMS haute tension JKESS (BCU & BMU)',
        categoryLabel: 'Matériel BMS haute tension',
        tagline: 'Boîtiers maître BCU-B3 (HV-BC150/HV-BC250) et esclave BMU-H5-16 (HV-B6U) pour ESS haute tension',
        description:
          'Le kit haute tension JKESS fournit du matériel de contrôle BMS modulaire pour les systèmes de stockage haute tension. Sélectionnez un boîtier maître BCU 100A ou 200A (HV-BC150 / HV-BC250) ou un boîtier esclave BMU (HV-B6U). Le prix affiché s’applique uniquement au boîtier sélectionné. Cellules, modules, racks, PCS et EMS non inclus.',
        included: [
          'Le boîtier maître BCU 100A/200A (HV-BC150 / HV-BC250) ou esclave BMU (HV-B6U) sélectionné',
          'L’électronique embarquée de mesure, contrôle et communication du modèle choisi',
          'Accessoires standard et documentation selon la liste de colisage du modèle',
          'Accompagnement de configuration à partir des données techniques de votre projet',
        ],
        notIncluded: [
          'Cellules, modules et packs batterie complets',
          'Autres boîtiers maître ou esclave non sélectionnés dans la commande',
          'Baies, câbles haute tension, contacteurs, PCS, EMS et onduleur',
          'Ingénierie système, installation et mise en service sur site sauf devis spécifique',
        ],
        features: [
          'Maître BCU-B3 de conception orientée ISO 26262 avec détection 1500V',
          'Esclave BMU-H5-16 avec précision ±5mV et équilibrage actif bidirectionnel 2A',
          'Estimation SOC / SOH / SOP basée sur le modèle de batterie',
          'Surveillance de 9 à 16 cellules en série et 8 voies de température par esclave',
          'Prise en charge OTA à distance et supervision IoT selon l’architecture finale',
          'Surveillance d’isolement ≥20 MΩ et boucle de verrouillage haute tension (HVIL)',
          'Interfaces CAN ×2, RS485 ×4 et isoSPI en guirlande pour PCS et EMS',
          'Compatible avec les architectures LFP, NMC, LMO et LTO',
        ],
        specs: [
          { key: 'Série de modèles', value: 'HV-BC150 (Maître 100A) / HV-BC250 (Maître 200A) / HV-B6U (Esclave)' },
          { key: 'Type de produit', value: 'Matériel de contrôle BMS haute tension' },
          { key: 'Portée de commande', value: 'Un boîtier maître ou esclave sélectionné par unité commandée' },
          { key: 'Batterie incluse', value: 'Non' },
          { key: 'Contrôleur maître', value: 'BCU-B3 — conception orientée ISO 26262, détection 1500V' },
          { key: 'Contrôleur esclave', value: 'BMU-H5-16 — 16 cellules, équilibrage actif 2A' },
          { key: 'Précision de tension', value: '±5 mV (BMU) / ≤1 % tension totale BCU' },
          { key: 'Détection de courant', value: '-300 A à +300 A, précision ≤1 %' },
          { key: 'Isolement', value: '≥20 MΩ, verrouillage haute tension (HVIL)' },
          { key: 'Communication', value: 'CAN ×2 / RS485 ×4 / isoSPI en chaîne' },
          { key: 'Poids', value: '18,1 kg (HV-BC150) / 22,9 kg (HV-BC250) / 19,7 kg (HV-B6U)' },
          { key: 'Température de fonctionnement', value: '-25 °C à +85 °C' },
        ],
      },
      useCases: {
        applications: [
          'Systèmes de stockage d’énergie haute tension commerciaux et industriels',
          'Baies batteries couplées PCS/EMS exigeant une coordination BCU et BMU',
          'Clusters haute tension avec équilibrage actif 2A et supervision distante',
        ],
        compatibleSystems: [
          'Architectures de contrôle haute tension 100A ou 200A',
          'Équipements PCS et EMS en CAN, RS485 ou isoSPI',
          'Batteries LFP, NMC, LMO et LTO',
        ],
        selectionNotes: [
          'Chaque prix concerne uniquement le boîtier maître ou esclave sélectionné.',
          'Confirmez le nombre de boîtiers maître et esclave selon la topologie du rack.',
          'Les cellules, racks, PCS et EMS ne sont pas inclus.',
        ],
      },
      seoContent: {
        projectFit:
          'Le kit BMS haute tension JKESS est conçu pour les intégrateurs développant des baies haute tension autour de l’architecture maître BCU-B3 et esclave BMU-H5-16.',
        installationNotes: [
          'Validez la tension totale, le nombre de cellules, le courant nominal et les quantités BCU/BMU avant commande.',
          'Prévoyez des chemins de câbles isolés pour la haute tension, la communication et la boucle HVIL.',
          'Vérifiez les protocoles CAN, RS485 ou isoSPI avec le fabricant du PCS et de l’EMS.',
        ],
        procurementNotes: [
          'Sélectionnez 100A (HV-BC150) pour des courants modérés ou 200A (HV-BC250) pour des puissances supérieures.',
          'Transmettez votre schéma unifilaire et votre modèle de PCS pour validation technique.',
        ],
      },
      faqs: [
        {
          question: 'Que couvre le prix du kit haute tension ?',
          answer: 'Uniquement le boîtier maître BCU 100A/200A ($1 020 / $1 180) ou le boîtier esclave BMU ($390 / $420) sélectionné. Cellules, racks, PCS et EMS sont exclus.',
        },
        {
          question: 'Combien de boîtiers BCU et BMU faut-il pour un rack ?',
          answer: 'Généralement un maître BCU par rack et plusieurs esclaves BMU selon le nombre de cellules en série et la disposition des modules.',
        },
        {
          question: 'Comment choisir entre 100A et 200A ?',
          answer: 'Le choix dépend du courant continu et crête, de la tension du rack, de la puissance du PCS, des conditions thermiques et des organes de protection.',
        },
        {
          question: 'JKESS vérifie-t-il la compatibilité PCS/EMS avant commande ?',
          answer: 'Oui. Envoyez la référence du PCS/EMS et le protocole attendu pour vérifier les interfaces CAN, RS485 ou isoSPI.',
        },
      ],
      purchaseNotice: {
        title: 'Cellules et packs batterie non inclus',
        description:
          'Cette offre couvre uniquement le boîtier de contrôle BMS haute tension sélectionné (BCU maître ou BMU esclave). Les cellules, modules et packs complets sont vendus séparément.',
        schemaValue: 'Non — les cellules, modules et packs batterie complets sont vendus séparément',
        metadataSentence: 'Cellules et packs batterie non inclus.',
      },
      shippingMetadataSentence: FR_SHIPPING_SENTENCE,
    },
    'tness-ci-ess-cabinet': {
      product: {
        name: 'Armoire ESS C&I haute tension',
        categoryLabel: 'Armoire ESS C&I configurable',
        tagline: 'Armoire de stockage d’énergie configurée sur projet pour sites commerciaux et industriels (64,3–261 kWh)',
        description:
          'L’armoire ESS C&I haute tension JKESS est une plateforme extérieure IP55 configurable de 64,3 kWh à 261 kWh avec refroidissement par air ou par liquide. Le devis de projet signé définit précisément les modules batterie, le BMS, le PCS, l’EMS, le refroidissement, la protection incendie et les prestations incluses.',
        included: [
          'L’armoire ESS et les composants intégrés en usine listés dans le devis de projet',
          'Modules batterie, BMS, PCS, EMS, refroidissement, protection incendie et supervision selon devis',
          'Assemblage et essais en usine pour la configuration retenue',
          'Documentation technique et assistance à distance prévues au devis',
        ],
        notIncluded: [
          'Génie civil, fondations, grutage et préparation de site sauf mention au devis',
          'Câblage AC/DC de site, cellules HTA/BT, transformateur et raccordement réseau sauf devis',
          'Installation sur site, mise en service et formation sauf devis',
          'Fret, droits de douane, taxes ou certifications non mentionnés dans le devis écrit',
        ],
        features: [
          'Configurations de capacité de 64,3 kWh à 261 kWh par armoire',
          'Architecture modulaire à modules batterie à connexion rapide',
          'BMS haute tension intégré avec équilibrage actif selon configuration',
          'Refroidissement intelligent par air ou refroidissement liquide',
          'Armoire extérieure IP55 avec protection anticorrosion jusqu’à C4',
          'Protection électrique multiniveau pour réseaux tertiaires et industriels',
          'Options de détection et d’extinction incendie niveau pack et armoire',
          'Supervision WiFi, 4G, LAN, CAN, RS485 et Ethernet',
        ],
        specs: [
          { key: 'Type de produit', value: 'Armoire de stockage d’énergie C&I configurée sur mesure' },
          { key: 'Périmètre de fourniture', value: 'Défini par le devis de projet signé' },
          { key: 'Plage de capacité', value: '64,3 / 80,4 / 100,3 / 112,5 / 120,57 / 215,04 / 241 / 261 kWh' },
          { key: 'Options de refroidissement', value: 'Refroidissement par air intelligent / refroidissement liquide' },
          { key: 'Chimie batterie', value: 'LFP 3,2 V 280 Ah / 314 Ah (selon configuration)' },
          { key: 'Plage de puissance AC', value: '30 kW à 125 kW' },
          { key: 'Plage d’entrée PV', value: '45,5 kW à 200 kW max. (selon configuration)' },
          { key: 'Plage de tension DC', value: '165,5 V à 949 V (selon configuration)' },
          { key: 'Rendement aller-retour', value: '≥88 % (selon configuration)' },
          { key: 'Indice de protection', value: 'Armoire extérieure IP55, anticorrosion jusqu’à C4' },
          { key: 'Communication', value: 'WiFi / 4G / LAN / CAN / RS485 / Ethernet' },
          { key: 'Température de service', value: '-20 °C à +55 °C' },
          { key: 'Dimensions', value: '1050 × 1150 × 1820 mm à 1200 × 1490 × 2472 mm' },
          { key: 'Poids', value: '≤850 kg à environ 2700 kg (selon configuration)' },
        ],
      },
      useCases: {
        applications: [
          'Écrêtage de pointe (peak shaving) et gestion de la puissance souscrite',
          'Alimentation de secours pour usines, hôpitaux, hôtels et centres commerciaux',
          'Autoconsommation photovoltaïque et stations de recharge VE',
        ],
        compatibleSystems: [
          'Projets tertiaires et industriels de 30 kW à 125 kW AC',
          'Installations extérieures IP55 refroidies par air ou par liquide',
          'Supervision EMS via WiFi, 4G, LAN, CAN, RS485 ou Ethernet',
        ],
        selectionNotes: [
          'Demandez un devis dès que la capacité, la puissance AC et les contraintes du site sont définies.',
          'Le devis signé fait foi pour l’ensemble des matériels et services fournis.',
          'Confirmez dès la conception les exigences incendie, réseau et certification.',
        ],
      },
      seoContent: {
        projectFit:
          'L’armoire ESS C&I haute tension répond aux besoins des industriels, EPC et développeurs recherchant une solution de stockage configurée de 64,3 à 261 kWh.',
        installationNotes: [
          'Validez l’implantation extérieure, la dalle, les dégagements de ventilation et les règles incendie.',
          'Choisissez air ou liquide selon la densité de puissance, les cycles quotidiens et le climat.',
          'Alignez PCS, EMS, raccordement réseau et supervision dès l’étude projet.',
        ],
        procurementNotes: [
          'Communiquez capacité cible, puissance AC, entrée PV, standard réseau et pays de livraison.',
          'Le devis précisera modules, PCS, EMS, refroidissement, protection incendie et Incoterm.',
        ],
      },
      faqs: [
        {
          question: 'Pourquoi l’armoire ESS C&I n’a-t-elle pas de prix fixe en ligne ?',
          answer: 'Chaque projet exige une configuration spécifique de capacité (64,3–261 kWh), PCS, refroidissement, normes locales et logistique ; la vente s’effectue donc uniquement sur devis.',
        },
        {
          question: 'L’armoire ESS C&I peut-elle être configurée pour des projets européens ?',
          answer: 'Oui. Transmettez le pays, les exigences réseau, la capacité visée et la documentation demandée pour étude.',
        },
        {
          question: 'Quelles informations fournir pour obtenir un devis rapidement ?',
          answer: 'Capacité utile, puissance AC, profil de charge, pays du site, type de refroidissement, protection incendie et périmètre logistique souhaité.',
        },
        {
          question: 'Le transport et l’installation sur site sont-ils inclus ?',
          answer: 'Uniquement lorsqu’ils sont explicitement listés dans le devis écrit signé.',
        },
      ],
      purchaseNotice: null,
    },
  },
}
