import type { NonBrandLandingPage } from '@/lib/non-brand-pages'
import type { TechnicalGuide } from '@/lib/technical-guides'

export type FlagshipLocale = 'de' | 'nl' | 'fr' | 'es' | 'it' | 'pl'

export type LocalizedManualCheckoutCopy = {
  eyebrow: string
  heading: string
  metaNote: string
  casterName: string
  casterSummary: string
  rackName: string
  rackSummary: string
  cardFooter: string
}

export type FlagshipNonBrandOverride = Omit<NonBrandLandingPage, 'path' | 'kind' | 'image'>
export type FlagshipGuideOverride = Omit<
  TechnicalGuide,
  'slug' | 'image' | 'datePublished' | 'dateModified' | 'relatedProducts'
>

export type FlagshipLocaleBundle = {
  manualCheckoutStrip: LocalizedManualCheckoutCopy
  nonBrandPages: {
    'battery-box-manual': FlagshipNonBrandOverride
    'battery-enclosures': FlagshipNonBrandOverride
    'commercial-ess-cabinet-manufacturer': FlagshipNonBrandOverride
  }
  specificationPages: {
    'battery-enclosures/16kwh-lifepo4': FlagshipNonBrandOverride
  }
  guides: {
    'bcu-vs-bmu': FlagshipGuideOverride
  }
}

export const euWestFlagshipLocalizations: Record<'de' | 'nl' | 'fr', FlagshipLocaleBundle> = {
  de: {
    manualCheckoutStrip: {
      eyebrow: 'Direktbestellbare Hardware',
      heading: 'JKESS 51,2V LiFePO4 Batteriegehäuse-Bausätze direkt bestellen',
      metaNote: 'Batteriezellen nicht enthalten · Kostenloser EU-Standardversand',
      casterName: 'Batteriegehäuse mit Rollen (51,2V 15kWh/16kWh · JKLR)',
      casterSummary: 'Nur Gehäuse ($300) · +LCD & BMS ($400) · CCS-Version ($599)',
      rackName: '6U Rack-Batteriegehäuse (51,2V 15kWh/16kWh · JKLU)',
      rackSummary: 'Nur Gehäuse ($280) · +LCD & BMS ($499) · CCS-Version ($599)',
      cardFooter: 'Batteriezellen nicht enthalten · Kostenloser EU-Versand · EUR-Kurs beim Checkout',
    },
    nonBrandPages: {
      'battery-box-manual': {
        eyebrow: 'JKESS Batteriegehäuse-Dokumentation',
        title: 'JKESS Batteriebox Handbuch, 6U & Rollen-Bausatz Downloads',
        seoTitle: 'JKESS Batteriebox Handbuch & 51,2V 6U/Rollen Downloads',
        description:
          'Offizielle JKESS Batteriebox Handbücher, JKLR/JKLU 51,2V 15kWh/16kWh Spezifikationen und JK-PB V19 BMS-/LCD-Anleitungen herunterladen oder Bausätze versandkostenfrei in die EU bestellen.',
        intro:
          'Installateure und DIY-Speicherbauer benötigen vor Montage, Verkabelung oder Angebotsprüfung das passende JKESS Handbuch. Diese Übersicht führt direkt zu den aktuellen Downloads für Rollengehäuse (JKLR010D/015D/020D), 6U-Rackgehäuse (JKLU010D/015D/020D) sowie JK-PB V19 BMS- und LCD-Dokumenten.',
        highlights: [
          { label: 'Suchfokus', value: 'JKESS Batteriebox Handbuch' },
          { label: 'Abgedeckte Modelle', value: 'JKLR010D/015D/020D & JKLU010D/015D/020D' },
          { label: 'Plattform & BMS', value: '51,2V 16S LiFePO4 · JK-PB V19 BMS' },
          { label: 'Nächster Schritt', value: 'Handbücher laden oder Bausatz bestellen' },
        ],
        sections: [
          {
            title: 'Welches Handbuch passt zu welchem JKESS Batteriegehäuse?',
            paragraphs: [
              'Für den stehenden Batteriegehäuse-Bausatz mit Rollen aus verzinktem Stahlblech (JKLR010D mit 4,3-Zoll-LCD + JK-PB V19 BMS, JKLR015D Nur Gehäuse, JKLR020D CCS-Version) nutzen Sie das Roller-Lithium-Batteriegehäuse-Handbuch. Für den 19-Zoll-6U-Rack-Bausatz (JKLU010D, JKLU015D, JKLU020D) nutzen Sie die 6U-Spezifikation.',
              'Wenn Ihr Projekt zusätzlich 4,3-Zoll-Touchdisplays, JK-PB V19 BMS-Kommunikationseinstellungen (CAN 2.0 / RS485) oder Hochvolt-Steuerboxen BCU-B3 / BMU-H5-16 (HV-BC150 / HV-BC250 / HV-B6U) umfasst, prüfen Sie bitte die Zubehör- und Hochvolt-Dokumente gemeinsam mit der Produktseite.',
            ],
            bullets: [
              'Modellcode vor dem Download abgleichen: JKLR010D/015D/020D (Rollengehäuse, IP54) oder JKLU010D/015D/020D (6U-Rack, IP20).',
              'Zellmaße (16S 280Ah–320Ah prismatische LiFePO4-Zellen), JK-PB V19 BMS-Option, Wechselrichter-CAN/RS485-Protokoll und Kabelführung vor der Montage prüfen.',
              'Batteriezellen sind in keinem JKESS Gehäuse-Bausatz enthalten; alle Dokumente stehen im Download-Bereich bereit.',
            ],
          },
          {
            title: 'Wann JKESS vor dem Aufbau kontaktieren?',
            paragraphs: [
              'Ein Handbuch ersetzt keine projektspezifische Freigabe. Senden Sie Zelltyp, Wechselrichtermodell, BMS-Option, Stückzahl und Lieferland, wenn das Gehäuse für Kundenanlagen, Wiederverkauf oder Parallelbetrieb eingesetzt wird. EU-Standardversand ist kostenlos; im Checkout wird der tagesaktuelle EUR-Wechselkurs fixiert.',
            ],
          },
        ],
        products: [
          {
            slug: 'battery-kit',
            label: 'JKESS Batteriegehäuse-Bausatz mit Rollen (JKLR)',
            description: 'Mobiles 51,2V 15kWh/16kWh Gehäuse aus verzinktem Stahlblech ($300–$599, ohne Zellen).',
          },
          {
            slug: '6u-battery-kit',
            label: 'JKESS 6U Rack-Batteriegehäuse (JKLU)',
            description: '19-Zoll 6U Rackgehäuse für 51,2V 16S LiFePO4 Module ($280–$599, ohne Zellen).',
          },
        ],
        faqs: [
          {
            question: 'Wo finde ich das offizielle JKESS Batteriebox Handbuch?',
            answer: 'Öffnen Sie die Download-Seite und wählen Sie die Kategorie Kits für das Rollengehäuse-Handbuch (JKLR) und die 6U-Rack-Spezifikation (JKLU).',
          },
          {
            question: 'Reicht das Handbuch allein für die Zellkompatibilität aus?',
            answer: 'Nein. Prüfen Sie stets die exakten Zellabmessungen (280Ah–320Ah), Polabstände, Stromschienen, BMS-Option und das Wechselrichter-Protokoll vor dem Kauf.',
          },
          {
            question: 'Stellt JKESS auch Handbücher für JK-PB V19 BMS und 4,3-Zoll-LCD bereit?',
            answer: 'Ja. Alle verfügbaren Dokumente zu BMS, Display, Zubehör und Hochvolt-Steuerboxen sind in der technischen Download-Bibliothek gebündelt.',
          },
        ],
        related: [
          {
            href: '/downloads',
            label: 'JKESS Download-Bibliothek',
            description: 'Alle Handbücher, Datenblätter, BMS-Leitfäden, LCD-Anleitungen und Hochvolt-Dokumente.',
          },
          {
            href: '/battery-enclosures',
            label: 'LiFePO4 Batteriegehäuse Auswahlratgeber',
            description: 'Rollengehäuse (JKLR) und 6U-Rackgehäuse (JKLU) vor dem Aufbau vergleichen.',
          },
          {
            href: '/battery-enclosures/16kwh-lifepo4',
            label: '16kWh LiFePO4 Batteriegehäuse',
            description: 'Planungsleitfaden für 51,2V 16S 314Ah/320Ah Zellkonfigurationen.',
          },
        ],
      },
      'battery-enclosures': {
        eyebrow: 'Batteriegehäuse-Auswahl',
        title: 'LiFePO4 Batteriegehäuse & 51,2V 15kWh/16kWh DIY-Bausätze',
        seoTitle: '51,2V LiFePO4 Batteriegehäuse Bausätze (15kWh/16kWh)',
        description:
          'JKESS 51,2V 15kWh/16kWh LiFePO4 Batteriegehäuse aus verzinktem Stahlblech für 280Ah–320Ah Zellen. Rollen ($300–$599) & 6U-Rack ($280–$599), EU-Gratisversand. Ohne Zellen.',
        intro:
          'Ein Batteriegehäuse-Bausatz liefert die mechanische Struktur aus verzinktem Stahlblech sowie ausgewählte Integrationshardware für den Aufbau eines 51,2-V-LiFePO4-Speichers. JKESS Bausätze richten sich an Installateure und Systemintegratoren, die kompatible 280Ah- bis 320Ah-Zellen separat beschaffen.',
        highlights: [
          { label: 'Systemspannung', value: '51,2V 16S Niedervolt-LiFePO4' },
          { label: 'Kompatible Zellen', value: '280Ah bis 320Ah prismatische LFP' },
          { label: 'Montierte Kapazität', value: '15kWh oder 16kWh nach Zellaufbau' },
          { label: 'Varianten', value: 'Nur Gehäuse, +LCD & BMS oder CCS' },
        ],
        sections: [
          {
            title: 'Was ist in einem JKESS Batteriegehäuse-Bausatz enthalten?',
            paragraphs: [
              'Der Lieferumfang richtet sich nach der gewählten Variante: Nur Gehäuse (JKLR015D / JKLU015D) umfasst das Gehäuse aus verzinktem Stahlblech samt mechanischem Montagematerial. Gehäuse + LCD + BMS (JKLR010D / JKLU010D) ergänzt das 4,3-Zoll-LCD und JK-PB V19 BMS (200A / 2A aktives Balancing); die CCS-Version (JKLR020D / JKLU020D) enthält zusätzlich die integrierte CCS-Sammelschiene.',
              'Batteriezellen sind nicht enthalten. Wechselrichter, Ladegeräte, externe Leistungsschalter, externe Kabel sowie Montage und Inbetriebnahme vor Ort gehören nicht zum Standardpaket.',
            ],
          },
          {
            title: 'Rollengehäuse (JKLR) vs. 6U-Rackgehäuse (JKLU) richtig wählen',
            paragraphs: [
              'Beginnen Sie immer mit den exakten Zellabmessungen, der Terminal-Geometrie und dem Aufstellort statt allein mit der Nennkapazität. Beide Serien unterstützen 16S 280Ah–320Ah LiFePO4-Zellen, bedienen aber unterschiedliche Montagekonzepte.',
            ],
            bullets: [
              'Rollengehäuse JKLR (835 × 400 × 280 mm, IP54, $300 / $400 / $599 CCS): ideal für flexible Bodenaufstellung im Hauswirtschaftsraum, Keller oder Werkstatt.',
              '6U-Rackgehäuse JKLU (735 × 420 × 270 mm, IP20, $280 / $499 / $599 CCS): konzipiert für 19-Zoll-Serverschränke und modulare Mehrfach-Stapelung.',
              'Wechselrichter-Kommunikation (CAN 2.0 / RS485), Kabelbiegeradius, Belüftung und Bodenbelastung vor Bestellung prüfen.',
            ],
          },
          {
            title: 'Typische Einsatzbereiche & EU-Direktversand',
            paragraphs: [
              'JKESS Gehäuse werden in privaten PV-Heimspeichern, Notstromlösungen, Werkstätten, Telekom-Racks und kleinen Gewerbespeichern eingesetzt. Für Lieferadressen in 26 EU-Ländern ist der Standardversand kostenlos (ca. 8–38 Werktage inkl. Bearbeitung); im Checkout wird der Preis transparent in EUR zum Tageskurs gesperrt.',
            ],
          },
        ],
        products: [
          {
            slug: 'battery-kit',
            label: 'JKESS Batteriegehäuse mit Rollen (JKLR)',
            description: 'Mobiles IP54-Gehäuse aus verzinktem Stahlblech für 51,2V 15kWh/16kWh LiFePO4 Projekte ($300–$599, ohne Zellen).',
          },
          {
            slug: '6u-battery-kit',
            label: 'JKESS 6U Rack-Batteriegehäuse (JKLU)',
            description: 'Kompaktes 19-Zoll 6U Rackgehäuse für 51,2V 16S LiFePO4 Module ($280–$599, ohne Zellen).',
          },
        ],
        faqs: [
          {
            question: 'Sind in den JKESS Batteriegehäusen LiFePO4-Zellen enthalten?',
            answer: 'Nein. Alle JKESS Gehäuse-Bausätze werden ohne Batteriezellen geliefert. Kompatible 280Ah–320Ah LiFePO4-Zellen müssen separat beschafft werden.',
          },
          {
            question: 'Welches Material verwendet JKESS für die Gehäuse?',
            answer: 'Sowohl die Rollen-Serie JKLR als auch die 6U-Rack-Serie JKLU bestehen aus robustem verzinktem Stahlblech.',
          },
          {
            question: 'Wie unterscheiden sich die Varianten Nur Gehäuse, +LCD & BMS und CCS?',
            answer: 'Nur Gehäuse enthält das Blechgehäuse samt Mechanik; +LCD & BMS ergänzt 4,3-Zoll-Display und JK-PB V19 BMS; die CCS-Version beinhaltet zusätzlich die integrierte CCS-Sammelschiene.',
          },
        ],
        related: [
          {
            href: '/battery-enclosures/16kwh-lifepo4',
            label: '16kWh LiFePO4 Batteriegehäuse Leitfaden',
            description: 'Auslegung für 51,2V 16S 314Ah–320Ah Zellen mit Rollen- oder Rack-Option.',
          },
          {
            href: '/battery-box-manual',
            label: 'JKESS Batteriebox Handbuch & Downloads',
            description: 'Offizielle JKLR/JKLU Handbücher, Maßzeichnungen und BMS-Anleitungen.',
          },
          {
            href: '/europe/germany-lifepo4-battery-kit',
            label: 'LiFePO4 Batteriebausatz Versand nach Deutschland',
            description: 'EU-Gratisversand, Checkout-Ablauf und Angebotsprüfung für Deutschland.',
          },
        ],
      },
      'commercial-ess-cabinet-manufacturer': {
        eyebrow: 'Gewerbliche C&I ESS Beschaffung',
        title: 'Hersteller für gewerbliche C&I ESS-Schränke & B2B-Projektbeschaffung',
        seoTitle: 'C&I ESS-Schrank Hersteller & B2B-Speicherbeschaffung',
        description:
          'Direkt vom Hersteller: Konfigurierbare C&I Hochvolt-ESS-Schränke (64,3–261 kWh, Luft-/Flüssigkeitskühlung, PCS, EMS, BMS). Maßgeschneidertes B2B-Projektangebot anfragen.',
        intro:
          'Einkäufer, die einen Hersteller für gewerbliche Energiespeicherschränke (C&I ESS) suchen, benötigen mehr als eine Standard-Produktkarte. Ein belastbares Projektangebot definiert nutzbare Kapazität, AC-Leistung, PCS, EMS, BMS, Kühlkonzept, Brandschutz, Standortbedingungen, Zertifikate und Liefergrenzen.',
        highlights: [
          { label: 'Beschaffungsfokus', value: 'C&I ESS-Schrank Hersteller' },
          { label: 'Kapazitätsbereich', value: 'ca. 64,3 kWh bis 261 kWh konfigurierbar' },
          { label: 'Systemumfang', value: 'Module, PCS, EMS, BMS, Luft-/Flüssigkeitskühlung' },
          { label: 'Bestellweg', value: 'Ausschließlich auf Projektangebot' },
        ],
        sections: [
          {
            title: 'Was ein gewerbliches C&I ESS-Projektangebot definieren muss',
            paragraphs: [
              'Ein C&I ESS-Schrank wird nicht über einen pauschalen Online-Preis verkauft, sondern auf Basis einer schriftlichen Projektspezifikation. Kapazität, PCS-Leistung, Kühlung, Kommunikationsprotokolle, Sicherheitstechnik, Dokumentation und Fracht variieren je nach Standort erheblich.',
            ],
            bullets: [
              'Anwendungsfall: Lastspitzenkappung (Peak Shaving), PV-Eigenverbrauch, Notstrom, Ladeinfrastruktur oder Hybridbetrieb.',
              'Standortdaten: Land, Netzspannung, Umgebungstemperatur, Aufstellhöhe, Stellfläche, Zugang und Wartungsraum.',
              'Kommerzielle Parameter: Lieferbedingung (Incoterms), erforderliche Zertifikate, Garantie, Inbetriebnahme-Support und Stückzahl.',
            ],
          },
          {
            title: 'Wann ein Komplettschrank statt Einzelkomponenten sinnvoll ist',
            paragraphs: [
              'Ein vorkonfigurierter C&I ESS-Schrank empfiehlt sich, wenn ein abgestimmtes Gesamtsystem aus einer Hand gefragt ist. Erfahrene Systemintegratoren, die eigene Hochvolt-Racks entwickeln, können alternativ JKESS Hochvolt-BMS-Steuerboxen (HV-BC150 / HV-BC250 / HV-B6U) direkt beziehen.',
            ],
          },
          {
            title: 'Typische Gewerbe- und Industrie-Anwendungen in Europa',
            paragraphs: [
              'Zu den häufigsten Einsatzfällen zählen die Reduzierung von Leistungspreis-Spitzen in Produktionsbetrieben, die Zwischenspeicherung gewerblicher PV-Überschüsse, die Pufferung von Schnellladesäulen sowie die unterbrechungsarme Absicherung kritischer Verbraucher.',
            ],
          },
        ],
        products: [
          {
            slug: 'tness-ci-ess-cabinet',
            label: 'C&I Hochvolt-ESS-Schrank (Projektangebot)',
            description: 'Konfigurierbare Gewerbe- und Industriespeicher-Plattform von 64,3 kWh bis 261 kWh.',
          },
          {
            slug: 'high-voltage-kit',
            label: 'JKESS Hochvolt-BMS-Kit (BCU-B3 / BMU-H5-16)',
            description: '100A/200A Master- und Slave-Steuerboxen für eigene Hochvolt-ESS-Racks.',
          },
        ],
        faqs: [
          {
            question: 'Warum hat der C&I ESS-Schrank keinen festen Online-Checkout-Preis?',
            answer: 'Kapazität (64,3–261 kWh), PCS-Leistung, Luft- oder Flüssigkeitskühlung, Netzanschluss-Dokumentation, Fracht und Inbetriebnahme sind projektspezifisch und werden individuell angeboten.',
          },
          {
            question: 'Welche Angaben benötigt JKESS für eine C&I ESS-Kalkulation?',
            answer: 'Senden Sie gewünschte Kapazität, AC-Leistung, Zielland, Netzstandard, Einsatzprofil (z. B. Peak Shaving oder PV-Eigenverbrauch), bevorzugte Kühlung und gewünschte Stückzahl.',
          },
          {
            question: 'Liefert JKESS auch einzelne Hochvolt-BMS-Komponenten für eigene Schrankkonzepte?',
            answer: 'Ja. Integratoren können 100A/200A BCU-Masterboxen (HV-BC150 / HV-BC250) und BMU-Slaveboxen (HV-B6U) separat bestellen.',
          },
        ],
        related: [
          {
            href: '/guides/bcu-vs-bmu',
            label: 'BCU vs. BMU im Hochvolt-BMS',
            description: 'Architektur von Master- und Slave-Steuerungen in gewerblichen Speicherracks.',
          },
          {
            href: '/products/tness-ci-ess-cabinet',
            label: 'C&I Hochvolt-ESS-Schrank Details',
            description: 'Technische Übersicht und Anfrageformular für gewerbliche Speicherprojekte.',
          },
          {
            href: '/downloads',
            label: 'Technische Datenblätter & Downloads',
            description: 'Produktkataloge, Handbücher und Schnittstellendokumente ansehen.',
          },
        ],
      },
    },
    specificationPages: {
      'battery-enclosures/16kwh-lifepo4': {
        eyebrow: '16kWh Batteriegehäuse-Klasse',
        title: '16kWh LiFePO4 Batteriegehäuse für 280Ah bis 320Ah Zellen (51,2V)',
        seoTitle: '16kWh LiFePO4 Batteriegehäuse (51,2V 16S Bausatz)',
        description:
          '51,2V 16kWh LiFePO4 Batteriegehäuse aus verzinktem Stahlblech für 16S 280Ah–320Ah Zellen (304Ah/314Ah/320Ah). Rollen ($300–$599) oder 6U-Rack ($280–$599). Ohne Zellen.',
        intro:
          'Ein 16kWh-LiFePO4-Batteriegehäuse kommt zum Einsatz, wenn ein 51,2-V-Niedervolt-Speicherprojekt mit 16S 314Ah- oder 320Ah-Zellen maximale Nennenergie pro Einzelgehäuse erreichen soll. Die Energie speichern ausschließlich die separat verbauten Zellen; das JKESS Gehäuse liefert Struktur, Schutz und optionales JK-PB V19 BMS samt 4,3-Zoll-LCD.',
        highlights: [
          { label: 'Plattform', value: '51,2V 16S LiFePO4 Aufbau' },
          { label: 'Kapazitätsklasse', value: 'ca. 16kWh mit 314Ah/320Ah Zellen' },
          { label: 'Bauform', value: 'Rollengehäuse JKLR oder 6U-Rack JKLU' },
          { label: 'Kommunikation', value: 'CAN 2.0 / RS485 mit JK-PB V19 BMS' },
        ],
        sections: [
          {
            title: 'Wann sich eine 16kWh-Konfiguration lohnt',
            paragraphs: [
              'Eine 16kWh-Auslegung mit 16S 314Ah-Zellen (ca. 16,08 kWh nominal) eignet sich für Haushalte mit Wärmepumpe, Wallbox oder längerer Notstrom-Autarkie. Die tatsächlich nutzbare AC-Energie hängt stets von Entladetiefe, Wirkungsgrad des Wechselrichters, Sicherheitsreserve und Temperatur ab.',
            ],
          },
          {
            title: 'Zellkompatibilität immer anhand der genauen Zellmaße prüfen',
            paragraphs: [
              'Die Serien JKLR (Rollengehäuse, verzinktes Stahlblech) und JKLU (6U-Rack) sind für prismatische 280Ah- bis 320Ah-LiFePO4-Zellen ausgelegt. Dennoch können Zellen verschiedener Hersteller bei Höhe, Breite, Polabstand und Anpresskraft variieren.',
            ],
            bullets: [
              'Datenblatt bzw. Maßzeichnung der gewählten 314Ah/320Ah-Zellen vorab abgleichen.',
              'Sammelschienen-Layout (oder integrierte CCS-Sammelschiene in JKLR020D / JKLU020D), Isolierplatten und Zellkompression bestätigen.',
              'Dauer- und Spitzenstrom mit JK-PB V19 BMS (200A), Sicherungen, Kabelquerschnitten und Wechselrichter abstimmen.',
              'Batteriezellen sind nicht im Bausatz enthalten und müssen separat beschafft werden.',
            ],
          },
          {
            title: 'Aufstellung, Gewicht & Wechselrichter-Anbindung',
            paragraphs: [
              'Ein fertig bestückter 16kWh-Speicher wiegt deutlich über 130 kg (ca. 27–29 kg Leergehäuse zzgl. 16 Zellen). Prüfen Sie Bodenbelastung, Türbreiten, feststellbare Rollen (2 von 4 Rollen beim JKLR) bzw. Rack-Traglast beim JKLU sowie CAN/RS485-Pinbelegung vor der Inbetriebnahme.',
            ],
          },
        ],
        products: [
          {
            slug: 'battery-kit',
            label: 'JKESS Batteriegehäuse mit Rollen (JKLR010D/015D/020D)',
            description: 'Mobiles 51,2V 15kWh/16kWh IP54-Gehäuse mit Schwerlastrollen ($300–$599, ohne Zellen).',
          },
          {
            slug: '6u-battery-kit',
            label: 'JKESS 6U Rack-Batteriegehäuse (JKLU010D/015D/020D)',
            description: '19-Zoll 6U Rack-Alternative für strukturierte Batterieschränke ($280–$599, ohne Zellen).',
          },
        ],
        faqs: [
          {
            question: 'Welche Zellen ergeben im JKESS Gehäuse einen 16kWh-Speicher?',
            answer: '16 in Reihe geschaltete 3,2V LiFePO4-Zellen mit 314Ah ergeben ca. 16,08 kWh Nennenergie (51,2V × 314Ah). Die exakten Zellmaße sollten vor Bestellung geprüft werden.',
          },
          {
            question: 'Sind Batteriezellen im 16kWh-Gehäuse enthalten?',
            answer: 'Nein. JKESS liefert ausschließlich das Gehäuse aus verzinktem Stahlblech sowie je nach gewählter Option LCD, JK-PB V19 BMS und CCS-Sammelschiene.',
          },
          {
            question: 'Ist der Versand nach Deutschland und in die EU kostenlos?',
            answer: 'Ja. Standardversand in 26 EU-Länder ist kostenlos; die Zahlung im Checkout erfolgt transparent mit tagesaktuellem EUR-Wechselkurs.',
          },
        ],
        related: [
          {
            href: '/battery-enclosures',
            label: 'Alle LiFePO4 Batteriegehäuse vergleichen',
            description: 'Übersicht zu Rollengehäuse JKLR, 6U-Rack JKLU und Lieferumfang.',
          },
          {
            href: '/battery-box-manual',
            label: 'JKESS Batteriebox Handbuch & Downloads',
            description: 'Aufbauanleitungen, Maßblätter und BMS-Dokumente herunterladen.',
          },
        ],
      },
    },
    guides: {
      'bcu-vs-bmu': {
        eyebrow: 'Hochvolt-BMS-Architektur',
        title: 'BCU vs. BMU: Aufgaben im Hochvolt-Batteriemanagementsystem',
        seoTitle: 'BCU vs. BMU Leitfaden: Hochvolt-BMS Rollen erklärt',
        description:
          'Was unterscheidet eine BMU (Battery Monitoring Unit) von einer BCU (Master-Controller) im Hochvolt-BMS? Dimensionierung, CAN/RS485/isoSPI und JKESS HV-Kits.',
        summary:
          'Ein Hochvolt-BMS teilt die Steuerung in einen Rack-Master (BCU) und modulnahe Slave-Einheiten (BMU). Die BCU koordiniert das gesamte Batterierack und spricht mit PCS/EMS, während jede BMU Einzelzellspannungen und Temperaturen erfasst und aktives Balancing übernimmt.',
        sections: [
          {
            title: 'Aufgaben der BCU (Battery Control Unit / Master)',
            paragraphs: [
              'Die BCU ist die übergeordnete Master-Steuerung auf Rack-Ebene (z. B. JKESS BCU-B3 in HV-BC150 für 100A oder HV-BC250 für 200A). Sie bündelt alle Messdaten der untergeordneten BMUs, bewertet Gesamtspannung, Strom und Isolationswiderstand, steuert Schütze sowie Vorladung und kommuniziert über CAN oder RS485 mit PCS und EMS.',
            ],
          },
          {
            title: 'Aufgaben der BMU (Battery Monitoring Unit / Slave)',
            paragraphs: [
              'Die BMU sitzt direkt auf Modul- oder Zellgruppen-Ebene (z. B. JKESS BMU-H5-16 in der HV-B6U Slave-Box). Sie misst jede einzelne Zellspannung (±5 mV Genauigkeit) und Temperaturkanäle, führt bei unterstützter Hardware 2A aktives Balancing durch und meldet die Daten über isoSPI oder CAN an die BCU.',
            ],
          },
          {
            title: 'Warum die Unterscheidung beim Einkauf entscheidend ist',
            paragraphs: [
              'Eine einzelne „Master“- oder „Slave“-Steuerbox ist kein komplettes Hochvolt-Batteriesystem. Ein betriebsbereites Rack benötigt die exakt auf die Zell- und Modultopologie abgestimmte Kombination aus BCU, mehreren BMUs, Schützen, Sicherungen, Kabelsätzen und abgestimmter PCS/EMS-Kommunikation.',
            ],
            bullets: [
              'Gesamtzellzahl in Reihe, Modulanzahl, Rackspannung sowie Dauer- und Spitzenstrom (100A vs. 200A) festlegen.',
              'PCS- und EMS-Modell inklusive CAN/RS485-Protokolldokumentation vorab abgleichen.',
              'Isolationsüberwachung (≥20 MΩ), HV-Interlock, Not-Aus und Vorladekreis einplanen.',
            ],
          },
          {
            title: 'Typischer Kommunikationspfad (isoSPI, CAN & RS485)',
            paragraphs: [
              'BMUs kommunizieren üblicherweise über eine isolierte Daisy-Chain (isoSPI) nach oben zur BCU. Die BCU tauscht anschließend Stromgrenzen, SoC, Status und Alarme mit dem PCS oder EMS aus. Physische Steckverbinder allein garantieren keine Kompatibilität – Protokoll, Firmware, Baudrate und Pinbelegung müssen übereinstimmen.',
            ],
          },
        ],
        takeaways: [
          'BCU = Rack-Master-Steuerung (HV-BC150 / HV-BC250); BMU = Modul-Zellüberwachung (BMU-H5-16 / HV-B6U).',
          'Die benötigte BMU-Anzahl richtet sich nach serieller Zellzahl und Modultopologie, nicht allein nach kW.',
          'Eine einzelne Master- oder Slave-Box enthält keine Zellen, Module, Racks, PCS oder EMS.',
          'PCS- und EMS-Kompatibilität stets anhand von Protokolldokumenten und Firmware prüfen.',
        ],
        faqs: [
          {
            question: 'Wofür steht BMU in einem Batteriesystem?',
            answer: 'BMU steht für Battery Monitoring Unit. Diese Modul-Steuereinheit misst einzelne Zellspannungen und Temperaturen und überträgt die Werte an die übergeordnete BCU.',
          },
          {
            question: 'Was ist der Unterschied zwischen BCU und BMU?',
            answer: 'Die BCU ist der Rack-Master für Schützsteuerung, Vorladung, Isolationsprüfung und PCS/EMS-Kommunikation. Die BMU ist der Modul-Slave für Zellmessung und Balancing. Ein Rack nutzt typischerweise eine BCU und mehrere BMUs.',
          },
          {
            question: 'Wie viele BMUs benötigt ein Hochvolt-Rack?',
            answer: 'Die Anzahl ergibt sich aus der gesamten seriellen Zellanzahl, der Modulaufteilung und den Messkanälen der BMU (z. B. 16 Kanäle pro BMU-H5-16).',
          },
          {
            question: 'Ist eine BMU dasselbe wie ein vollständiges BMS?',
            answer: 'Nein. Das BMS beschreibt das gesamte Batteriemanagementsystem aus BCU, BMUs, Sensorik, Schützen, Schutzgeräten, Verkabelung und Firmware.',
          },
        ],
        relatedLinks: [
          { href: '/products/high-voltage-kit', label: 'JKESS Hochvolt-BMS-Kit (100A / 200A)' },
          { href: '/commercial-ess-cabinet-manufacturer', label: 'C&I ESS-Schrank Projektbeschaffung' },
          { href: '/downloads', label: 'Hochvolt-BMS Datenblätter & Handbücher' },
        ],
      },
    },
  },
  nl: {
    manualCheckoutStrip: {
      eyebrow: 'Direct bestelbare hardware',
      heading: 'Bestel JKESS 51,2V LiFePO4 batterijbehuizingen rechtstreeks',
      metaNote: 'Batterijcellen niet inbegrepen · Gratis EU-standaardverzending',
      casterName: 'Batterijbehuizing met wielen (51,2V 15kWh/16kWh · JKLR)',
      casterSummary: 'Alleen behuizing ($300) · +LCD & BMS ($400) · CCS-versie ($599)',
      rackName: '6U Rack-batterijbehuizing (51,2V 15kWh/16kWh · JKLU)',
      rackSummary: 'Alleen behuizing ($280) · +LCD & BMS ($499) · CCS-versie ($599)',
      cardFooter: 'Batterijcellen niet inbegrepen · Gratis EU-verzending · EUR-koers bij afrekenen',
    },
    nonBrandPages: {
      'battery-box-manual': {
        eyebrow: 'JKESS batterijbehuizing documentatie',
        title: 'JKESS Batterijbox Handleiding, 6U & Verrijdbare Kit Downloads',
        seoTitle: 'JKESS Batterijbox Handleiding & 51,2V Kit Downloads',
        description:
          'Download officiële JKESS batterijbox handleidingen, JKLR/JKLU 51,2V 15kWh/16kWh specificaties en JK-PB V19 BMS-/LCD-gidsen, of bestel met gratis EU-verzending.',
        intro:
          'Installateurs en zelfbouwers hebben vóór montage, bekabeling of offertecontrole de juiste JKESS handleiding nodig. Deze pagina verwijst direct naar de actuele downloads voor verrijdbare behuizingen (JKLR010D/015D/020D), 6U rackbehuizingen (JKLU010D/015D/020D) en JK-PB V19 BMS- en LCD-documentatie.',
        highlights: [
          { label: 'Zoekterm', value: 'JKESS batterijbox handleiding' },
          { label: 'Modellen', value: 'JKLR010D/015D/020D & JKLU010D/015D/020D' },
          { label: 'Platform & BMS', value: '51,2V 16S LiFePO4 · JK-PB V19 BMS' },
          { label: 'Volgende stap', value: 'Bestanden downloaden of kit bestellen' },
        ],
        sections: [
          {
            title: 'Welke handleiding hoort bij uw JKESS batterijbehuizing?',
            paragraphs: [
              'Gebruik de handleiding voor de verrijdbare plaatstalen lithium-batterijkit bij de staande serie met wielen (JKLR010D met 4,3-inch LCD + JK-PB V19 BMS, JKLR015D alleen behuizing, JKLR020D CCS-versie). Gebruik de 6U-specificatie voor de 19-inch rackserie (JKLU010D, JKLU015D, JKLU020D).',
              'Gebruikt uw project daarnaast 4,3-inch LCD-displays, JK-PB V19 BMS CAN/RS485-instellingen of hoogspannings-BCU-B3 / BMU-H5-16 (HV-BC150 / HV-BC250 / HV-B6U) besturingsboxen, bekijk dan de accessoire- en hoogspanningsdownloads samen met de productpagina.',
            ],
            bullets: [
              'Controleer uw modelcode vóór het downloaden: JKLR010D/015D/020D (wielen, IP54) of JKLU010D/015D/020D (6U rack, IP20).',
              'Controleer 16S 280Ah–320Ah LiFePO4 celafmetingen, BMS-keuze, omvormer CAN/RS485-protocol en kabelgeleiding vóór montage.',
              'Batterijcellen zijn nooit inbegrepen bij JKESS behuizingkits; alle handleidingen staan gratis in de downloadbibliotheek.',
            ],
          },
          {
            title: 'Wanneer JKESS raadplegen vóór assemblage?',
            paragraphs: [
              'Een handleiding vervangt geen projectbevestiging. Stuur uw celmodel, omvormertype, BMS-wens, aantal en bestemming bij klantprojecten of grotere leveringen. Standaardverzending naar Nederland, België en 24 andere EU-landen is gratis.',
            ],
          },
        ],
        products: [
          {
            slug: 'battery-kit',
            label: 'JKESS batterijbehuizing met wielen (JKLR)',
            description: 'Verrijdbare 51,2V 15kWh/16kWh gegalvaniseerde plaatstalen behuizing ($300–$599, zonder cellen).',
          },
          {
            slug: '6u-battery-kit',
            label: 'JKESS 6U rack-batterijbehuizing (JKLU)',
            description: '19-inch 6U rackbehuizing voor 51,2V 16S LiFePO4 modules ($280–$599, zonder cellen).',
          },
        ],
        faqs: [
          {
            question: 'Waar kan ik de JKESS batterijbox handleiding downloaden?',
            answer: 'Ga naar de Downloads-pagina en open de categorie Kits voor de handleiding van de verrijdbare JKLR-behuizing en de 6U JKLU-specificatie.',
          },
          {
            question: 'Is de handleiding voldoende om celcompatibiliteit te bevestigen?',
            answer: 'Nee. Controleer altijd de exacte celafmetingen (280Ah–320Ah), poolposities, busbars, BMS-hardware en omvormercommunicatie vóór aankoop.',
          },
          {
            question: 'Biedt JKESS ook handleidingen voor BMS en LCD?',
            answer: 'Ja. Documentatie voor JK-PB V19 BMS, 4,3-inch LCD en hoogspannings-BCU/BMU staat in de technische downloadbibliotheek.',
          },
        ],
        related: [
          {
            href: '/downloads',
            label: 'JKESS Downloadbibliotheek',
            description: 'Open handleidingen, datasheets, BMS-documenten en hoogspanningsbestanden.',
          },
          {
            href: '/battery-enclosures',
            label: 'Keuzegids LiFePO4 batterijbehuizingen',
            description: 'Vergelijk verrijdbare JKLR- en 6U JKLU-behuizingen vóór montage.',
          },
          {
            href: '/battery-enclosures/16kwh-lifepo4',
            label: '16kWh LiFePO4 batterijbehuizing',
            description: 'Richtlijnen voor 51,2V 16S 314Ah/320Ah thuisbatterij-projecten.',
          },
        ],
      },
      'battery-enclosures': {
        eyebrow: 'Keuze batterijbehuizing',
        title: 'LiFePO4 Batterijbehuizingen & 51,2V 15kWh/16kWh Zelfbouwkits',
        seoTitle: '51,2V LiFePO4 Batterijbehuizingen (15kWh/16kWh Kits)',
        description:
          'Bestel JKESS 51,2V 15kWh/16kWh LiFePO4 batterijbehuizingen van gegalvaniseerd plaatstaal (280Ah–320Ah). Wielen ($300–$599) & 6U rack ($280–$599), gratis EU-verzending. Zonder cellen.',
        intro:
          'Een batterijbehuizingkit levert de gegalvaniseerde plaatstalen constructie en geselecteerde integratiehardware om zelf een 51,2V LiFePO4 thuis- of bedrijfsaccu te bouwen. Ideaal voor installateurs en integratoren die compatibele 280Ah–320Ah cellen afzonderlijk inkopen.',
        highlights: [
          { label: 'Systeemspanning', value: '51,2V 16S laagspanning LiFePO4' },
          { label: 'Compatibele cellen', value: '280Ah tot 320Ah prismatisch LFP' },
          { label: 'Gemonteerde capaciteit', value: '15kWh of 16kWh na assemblage' },
          { label: 'Pakketopties', value: 'Alleen behuizing, +LCD & BMS of CCS' },
        ],
        sections: [
          {
            title: 'Wat zit er in een JKESS batterijbehuizingkit?',
            paragraphs: [
              'De inhoud hangt af van de gekozen uitvoering: Alleen behuizing (JKLR015D / JKLU015D) bevat de gegalvaniseerde stalen kast met montagehardware. Behuizing + LCD + BMS (JKLR010D / JKLU010D) voegt een 4,3-inch LCD en JK-PB V19 BMS (200A / 2A actief balanceren) toe; de CCS-versie (JKLR020D / JKLU020D) biedt bovendien een geïntegreerde CCS-busbar.',
              'Batterijcellen zijn niet inbegrepen. Omvormer, lader, externe automaat, externe bekabeling en installatie op locatie zijn uitgesloten.',
            ],
          },
          {
            title: 'Verrijdbaar (JKLR) versus 6U Rack (JKLU)',
            paragraphs: [
              'Kies op basis van exacte celafmetingen, beschikbare vloer- of kastruimte en onderhoudstoegang in plaats van alleen nominale kWh-capaciteit.',
            ],
            bullets: [
              'Verrijdbare serie JKLR (835 × 400 × 280 mm, IP54, $300 / $400 / $599 CCS): flexibel op de vloer te plaatsen met 4 zwenkwielen.',
              '6U rackserie JKLU (735 × 420 × 270 mm, IP20, $280 / $499 / $599 CCS): ontworpen voor 19-inch server- en batterijkasten.',
              'Controleer vooraf omvormer CAN 2.0 / RS485 compatibiliteit, ventilatie, kabelbuigradius en vloerbelasting.',
            ],
          },
          {
            title: 'Toepassingen en gratis EU-verzending',
            paragraphs: [
              'Veel gebruikt voor zonne-energie opslag thuis, noodstroom, werkplaatsen en kleinzakelijke opslag in Nederland en België. Gratis standaardverzending binnen 26 EU-landen met transparante EUR-wisselkoersvergrendeling bij afrekenen.',
            ],
          },
        ],
        products: [
          {
            slug: 'battery-kit',
            label: 'JKESS batterijbehuizing met wielen (JKLR)',
            description: 'Verrijdbare IP54 gegalvaniseerde stalen behuizing voor 51,2V 15kWh/16kWh ($300–$599, zonder cellen).',
          },
          {
            slug: '6u-battery-kit',
            label: 'JKESS 6U rack-batterijbehuizing (JKLU)',
            description: '19-inch 6U rackbehuizing voor compacte 51,2V 16S LiFePO4 modules ($280–$599, zonder cellen).',
          },
        ],
        faqs: [
          {
            question: 'Zijn LiFePO4-batterijcellen inbegrepen?',
            answer: 'Nee. Alle JKESS behuizingkits worden geleverd zonder batterijcellen; compatibele 280Ah–320Ah cellen koopt u afzonderlijk.',
          },
          {
            question: 'Van welk materiaal zijn de behuizingen gemaakt?',
            answer: 'Zowel de JKLR- als de JKLU-serie wordt vervaardigd uit stevig gegalvaniseerd plaatstaal.',
          },
          {
            question: 'Wat is het voordeel van de CCS-versie?',
            answer: 'De CCS-versie (JKLR020D / JKLU020D) bevat naast het 4,3-inch LCD en JK-PB V19 BMS een voorgemonteerde CCS-busbar voor snellere, uniforme celverbinding.',
          },
        ],
        related: [
          {
            href: '/battery-enclosures/16kwh-lifepo4',
            label: '16kWh LiFePO4 batterijbehuizing',
            description: 'Detailgids voor 51,2V 16S 314Ah–320Ah celprojecten.',
          },
          {
            href: '/battery-box-manual',
            label: 'JKESS Batterijbox Handleiding & Downloads',
            description: 'Officiële handleidingen, datasheets en BMS-documentatie.',
          },
          {
            href: '/europe/netherlands-lifepo4-battery-kit',
            label: 'LiFePO4 batterijkit verzending naar Nederland',
            description: 'Gratis EU-levering, afrekenen en offerte-informatie voor Nederland.',
          },
        ],
      },
      'commercial-ess-cabinet-manufacturer': {
        eyebrow: 'Zakelijke C&I ESS inkoop',
        title: 'Fabrikant van Commerciële C&I ESS-Kasten & B2B-Maatwerk',
        seoTitle: 'C&I ESS-Kast Fabrikant & Zakelijke B2B-Leverancier',
        description:
          'Rechtstreeks van de fabrikant: configureerbare C&I hoogspannings-ESS-kasten (64,3–261 kWh, lucht-/vloeistofkoeling, PCS, EMS, BMS). Vraag een B2B-projectofferte aan.',
        intro:
          'Zakelijke inkopers die zoeken naar een fabrikant van commerciële ESS-kasten hebben een volledige projectspecificatie nodig. Een deugdelijke B2B-offerte legt capaciteit, AC-vermogen, PCS, EMS, BMS, koelmethode, brandveiligheid, neteisen en leveringsgrenzen vast.',
        highlights: [
          { label: 'Inkoopfocus', value: 'Fabrikant C&I ESS-kasten' },
          { label: 'Capaciteitsbereik', value: 'ca. 64,3 kWh tot 261 kWh op maat' },
          { label: 'Systeemscope', value: 'Modules, PCS, EMS, BMS, koeling' },
          { label: 'Bestelroute', value: 'Uitsluitend op projectofferte' },
        ],
        sections: [
          {
            title: 'Wat een zakelijke C&I ESS-offerte moet vastleggen',
            paragraphs: [
              'Een commerciële ESS-kast heeft geen vaste webshopprijs omdat capaciteit, PCS-vermogen, koeling, certificering, transport en installatiegrenzen per project verschillen.',
            ],
            bullets: [
              'Toepassing: peak shaving, zonne-eigenverbruik, netcongestie-beheer, laadpleinbuffering of noodstroom.',
              'Locatiegegevens: land, netspanning, omgevingstemperatuur, opstelruimte en toegankelijkheid.',
              'Commerciële voorwaarden: Incoterms, documentatie, garantie, inbedrijfstelling en aantallen.',
            ],
          },
          {
            title: 'Complete ESS-kast versus losse hoogspannings-BMS hardware',
            paragraphs: [
              'Kies een geconfigureerde C&I ESS-kast voor een geïntegreerde totaaloplossing. Ervaren systeemintegratoren die eigen hoogspanningsracks bouwen kunnen losse JKESS BCU/BMU-besturingsboxen (HV-BC150 / HV-BC250 / HV-B6U) bestellen.',
            ],
          },
        ],
        products: [
          {
            slug: 'tness-ci-ess-cabinet',
            label: 'C&I Hoogspannings-ESS-Kast (Op offerte)',
            description: 'Configureerbaar zakelijk energieopslagplatform van 64,3 kWh tot 261 kWh.',
          },
          {
            slug: 'high-voltage-kit',
            label: 'JKESS Hoogspannings-BMS-Kit (BCU-B3 / BMU-H5-16)',
            description: '100A/200A master- en slave-besturingsboxen voor eigen ESS-racks.',
          },
        ],
        faqs: [
          {
            question: 'Waarom staat er geen vaste online prijs bij de C&I ESS-kast?',
            answer: 'Capaciteit, PCS-vermogen, lucht- of vloeistofkoeling, documentatie en vracht zijn projectafhankelijk en worden schriftelijk geoffreerd.',
          },
          {
            question: 'Welke gegevens zijn nodig voor een C&I ESS-offerte?',
            answer: 'Deel gewenste kWh-capaciteit, AC-vermogen, land, netgegevens, gebruiksdoel (zoals peak shaving of netcongestie), koelvoorkeur en aantal.',
          },
          {
            question: 'Levert JKESS ook losse hoogspannings-BMS boxen?',
            answer: 'Ja, integratoren kunnen 100A/200A BCU-masterboxen (HV-BC150 / HV-BC250) en BMU-slaveboxen (HV-B6U) rechtstreeks afnemen.',
          },
        ],
        related: [
          {
            href: '/guides/bcu-vs-bmu',
            label: 'BCU vs. BMU in hoogspannings-BMS',
            description: 'Vergelijk master- en slaverollen in commerciële batterijracks.',
          },
          {
            href: '/products/tness-ci-ess-cabinet',
            label: 'C&I Hoogspannings-ESS-Kast specificaties',
            description: 'Bekijk het platform en vraag een zakelijke offerte aan.',
          },
          {
            href: '/downloads',
            label: 'Technische downloads & catalogi',
            description: 'Bekijk datasheets, handleidingen en communicatiedocumenten.',
          },
        ],
      },
    },
    specificationPages: {
      'battery-enclosures/16kwh-lifepo4': {
        eyebrow: '16kWh batterijbehuizing-klasse',
        title: '16kWh LiFePO4 Batterijbehuizing voor 280Ah tot 320Ah Cellen (51,2V)',
        seoTitle: '16kWh LiFePO4 Batterijbehuizing (51,2V 16S Kit)',
        description:
          '51,2V 16kWh LiFePO4 behuizing van gegalvaniseerd plaatstaal voor 16S 280Ah–320Ah cellen (314Ah/320Ah). Wielen ($300–$599) of 6U rack ($280–$599). Zonder cellen.',
        intro:
          'Een 16kWh LiFePO4-behuizing wordt gekozen wanneer een 51,2V thuisbatterij- of opslagproject met 16S 314Ah- of 320Ah-cellen maximale nominale capaciteit in één kast vereist. De energie komt uit de apart gekochte cellen; JKESS levert de gegalvaniseerde plaatstalen behuizing en optionele JK-PB V19 BMS + LCD.',
        highlights: [
          { label: 'Platform', value: '51,2V 16S LiFePO4 assemblage' },
          { label: 'Capaciteitsklasse', value: 'ca. 16kWh met 314Ah/320Ah cellen' },
          { label: 'Formaat', value: 'Verrijdbare JKLR of 6U rack JKLU' },
          { label: 'Communicatie', value: 'CAN 2.0 / RS485 met JK-PB V19 BMS' },
        ],
        sections: [
          {
            title: 'Wanneer een 16kWh-configuratie kiezen?',
            paragraphs: [
              'Met 16S 314Ah-cellen (ca. 16,08 kWh nominaal) vergroot u het eigen verbruik van zonne-energie en de back-upduur ten opzichte van kleinere pakketten. De werkelijk bruikbare AC-energie hangt af van ontladingsdiepte, omvormerrendement, reservecapaciteit en temperatuur.',
            ],
          },
          {
            title: 'Controleer altijd exacte celafmetingen per merk',
            paragraphs: [
              'De JKLR- en JKLU-behuizingen ondersteunen 280Ah tot 320Ah prismatische LiFePO4-cellen, maar exacte breedte, hoogte, diepte en poolafstand verschillen per celfabrikant.',
            ],
            bullets: [
              'Controleer de maattekening van uw 314Ah/320Ah cellen vóór bestelling.',
              'Stem busbars (of de geïntegreerde CCS-busbar in JKLR020D / JKLU020D), isolatie en celcompressie af.',
              'Stem continu- en piekstroom af met JK-PB V19 BMS (200A), zekeringen, kabels en omvormer.',
              'Batterijcellen zijn niet inbegrepen en worden afzonderlijk aangeschaft.',
            ],
          },
        ],
        products: [
          {
            slug: 'battery-kit',
            label: 'JKESS batterijbehuizing met wielen (JKLR010D/015D/020D)',
            description: 'Verrijdbare 51,2V 15kWh/16kWh IP54-behuizing ($300–$599, zonder cellen).',
          },
          {
            slug: '6u-battery-kit',
            label: 'JKESS 6U rack-batterijbehuizing (JKLU010D/015D/020D)',
            description: '19-inch 6U rackalternatief voor modulaire batterijkasten ($280–$599, zonder cellen).',
          },
        ],
        faqs: [
          {
            question: 'Welke cellen vormen samen een 16kWh batterij?',
            answer: '16 in serie geschakelde 3,2V 314Ah LiFePO4-cellen leveren circa 16,08 kWh nominaal bij 51,2V. Controleer altijd de exacte celafmetingen vóór bestelling.',
          },
          {
            question: 'Zijn de batterijcellen inbegrepen bij deze 16kWh behuizing?',
            answer: 'Nee. U bestelt de gegalvaniseerde plaatstalen behuizing en de door u gekozen BMS/LCD/CCS-hardware; cellen koopt u apart.',
          },
          {
            question: 'Is verzending naar Nederland en België gratis?',
            answer: 'Ja, standaardverzending binnen 26 EU-landen is gratis en bij het afrekenen wordt het bedrag in EUR tegen de actuele dagkoers vastgezet.',
          },
        ],
        related: [
          {
            href: '/battery-enclosures',
            label: 'Alle LiFePO4 batterijbehuizingen',
            description: 'Vergelijk JKLR op wielen en JKLU 6U rack uitvoeringen.',
          },
          {
            href: '/battery-box-manual',
            label: 'JKESS Batterijbox Handleiding & Downloads',
            description: 'Download handleidingen, datasheets en BMS-documenten.',
          },
        ],
      },
    },
    guides: {
      'bcu-vs-bmu': {
        eyebrow: 'Hoogspannings-BMS architectuur',
        title: 'BCU vs. BMU: Rollen in een Hoogspannings-Batterijmanagementsysteem',
        seoTitle: 'BCU vs. BMU Gids: Hoogspannings-BMS Rollen Uitgelegd',
        description:
          'Wat doet een BMU (Battery Monitoring Unit) ten opzichte van een BCU-mastercontroller in hoogspannings-BMS racks? Dimensionering, CAN/RS485/isoSPI en JKESS HV-kits.',
        summary:
          'Een hoogspannings-BMS verdeelt de aansturing over een master op rackniveau (BCU) en slave-modules op batterijmoduleniveau (BMU). De BCU coördineert het rack en communiceert met PCS/EMS, terwijl BMU’s afzonderlijke celspanningen en temperaturen meten.',
        sections: [
          {
            title: 'Wat doet een BCU (Battery Control Unit)?',
            paragraphs: [
              'De BCU is de mastercontroller op rackniveau (zoals JKESS BCU-B3 in HV-BC150 100A of HV-BC250 200A). Deze ontvangt cel- en temperatuurdata van de BMU’s, stuurt contactors en voorlaadcircuits aan, bewaakt isolatieweerstand en wisselt limieten uit met PCS of EMS via CAN of RS485.',
            ],
          },
          {
            title: 'Wat doet een BMU (Battery Monitoring Unit)?',
            paragraphs: [
              'De BMU wordt geplaatst op module- of celgroepniveau (zoals JKESS BMU-H5-16 in de HV-B6U slavebox). Zij meet individuele celspanningen (±5 mV) en temperaturen, ondersteunt 2A actief balanceren en rapporteert via isoSPI of CAN naar de BCU.',
            ],
          },
          {
            title: 'Waarom dit onderscheid belangrijk is bij inkoop',
            paragraphs: [
              'Een losse master- of slave-besturingsbox is geen compleet hoogspanningsbatterijsysteem. Een werkend rack vereist de juiste combinatie van BCU, meerdere BMU’s, contactors, sensoren, bekabeling en afgestemde PCS/EMS-communicatie.',
            ],
            bullets: [
              'Bepaal aantal cellen in serie, aantal modules, rackspanning en continu-/piekstroom (100A vs. 200A).',
              'Stem PCS- en EMS-modellen vooraf af via CAN/RS485-protocoldocumenten.',
              'Specificeer isolatiebewaking (≥20 MΩ), HV-interlock, noodstop en voorlaadlogica.',
            ],
          },
        ],
        takeaways: [
          'BCU is de master op rackniveau (HV-BC150 / HV-BC250); BMU is celbewaking op moduleniveau (BMU-H5-16 / HV-B6U).',
          'Het aantal BMU’s hangt af van cel- en moduletopologie, niet enkel van rackvermogen.',
          'Een losse master- of slavebox bevat geen cellen, modules, racks, PCS of EMS.',
          'Controleer PCS- en EMS-compatibiliteit altijd op basis van protocollen en firmware.',
        ],
        faqs: [
          {
            question: 'Waar staat BMU voor in batterijsystemen?',
            answer: 'BMU staat voor Battery Monitoring Unit: de module-eenheid die celspanningen en temperaturen meet en doorgeeft aan de BCU-master.',
          },
          {
            question: 'Wat is het verschil tussen BCU en BMU?',
            answer: 'De BCU is de rack-master voor contactors, isolatiebewaking en PCS/EMS-communicatie; de BMU is de module-slave voor celmeting en balanceren.',
          },
          {
            question: 'Hoeveel BMU’s heeft een hoogspanningsrack nodig?',
            answer: 'Dat volgt uit het totaal aantal seriecellen, de module-indeling en het aantal meetkanalen per BMU (zoals 16 cellen per BMU-H5-16).',
          },
          {
            question: 'Is een BMU hetzelfde als een compleet BMS?',
            answer: 'Nee. Een BMU is één bouwsteen binnen het volledige BMS dat tevens BCU, sensoren, contactors, kabels en geconfigureerde firmware omvat.',
          },
        ],
        relatedLinks: [
          { href: '/products/high-voltage-kit', label: 'JKESS Hoogspannings-BMS-Kit (100A / 200A)' },
          { href: '/commercial-ess-cabinet-manufacturer', label: 'C&I ESS-Kast Zakelijke Inkoop' },
          { href: '/downloads', label: 'Hoogspannings-BMS Documentatie' },
        ],
      },
    },
  },
  fr: {
    manualCheckoutStrip: {
      eyebrow: 'Matériel commandable en direct',
      heading: 'Commandez les kits de boîtiers batterie JKESS 51,2V LiFePO4',
      metaNote: 'Cellules non incluses · Livraison standard gratuite dans l’UE',
      casterName: 'Kit boîtier batterie sur roulettes (51,2V 15kWh/16kWh · JKLR)',
      casterSummary: 'Boîtier seul ($300) · +LCD & BMS ($400) · Version CCS ($599)',
      rackName: 'Kit boîtier batterie rack 6U (51,2V 15kWh/16kWh · JKLU)',
      rackSummary: 'Boîtier seul ($280) · +LCD & BMS ($499) · Version CCS ($599)',
      cardFooter: 'Cellules non incluses · Livraison UE gratuite · Taux EUR figé au paiement',
    },
    nonBrandPages: {
      'battery-box-manual': {
        eyebrow: 'Documentation boîtiers JKESS',
        title: 'Manuel Boîtier Batterie JKESS, Téléchargements Kits 6U et Roulettes',
        seoTitle: 'Manuel Boîtier Batterie JKESS & Téléchargements 51,2V',
        description:
          'Téléchargez les manuels officiels JKESS, fiches techniques JKLR/JKLU 51,2V 15kWh/16kWh et guides JK-PB V19 BMS/LCD, ou commandez avec livraison UE gratuite.',
        intro:
          'Les installateurs et assembleurs ont besoin du bon manuel JKESS avant le montage, le câblage ou la validation de devis. Cette page regroupe l’accès direct aux manuels des boîtiers sur roulettes (JKLR010D/015D/020D), rack 6U (JKLU010D/015D/020D) et guides JK-PB V19 BMS et LCD.',
        highlights: [
          { label: 'Recherche clé', value: 'Manuel boîtier batterie JKESS' },
          { label: 'Modèles couverts', value: 'JKLR010D/015D/020D & JKLU010D/015D/020D' },
          { label: 'Plateforme & BMS', value: '51,2V 16S LiFePO4 · JK-PB V19 BMS' },
          { label: 'Étape suivante', value: 'Télécharger ou commander les kits' },
        ],
        sections: [
          {
            title: 'Quel manuel utiliser selon votre boîtier JKESS ?',
            paragraphs: [
              'Pour le boîtier sur roulettes en tôle d’acier galvanisé (JKLR010D avec LCD 4,3" + JK-PB V19 BMS, JKLR015D boîtier seul, JKLR020D version CCS), utilisez le manuel du kit batterie à roulettes. Pour le boîtier rack 19 pouces 6U (JKLU010D, JKLU015D, JKLU020D), consultez la spécification 6U.',
              'Si votre projet comprend aussi des réglages CAN 2.0 / RS485 du JK-PB V19 BMS, des écrans LCD 4,3 pouces ou des boîtiers haute tension BCU-B3 / BMU-H5-16 (HV-BC150 / HV-BC250 / HV-B6U), consultez les documents accessoires et haute tension.',
            ],
            bullets: [
              'Vérifiez le code modèle avant téléchargement : JKLR010D/015D/020D (roulettes, IP54) ou JKLU010D/015D/020D (rack 6U, IP20).',
              'Validez les dimensions de vos cellules 16S 280Ah–320Ah LiFePO4, l’option BMS, le protocole onduleur CAN/RS485 et le passage de câbles.',
              'Les cellules de batterie ne sont jamais incluses dans les kits de boîtiers JKESS.',
            ],
          },
          {
            title: 'Quand consulter JKESS avant l’assemblage ?',
            paragraphs: [
              'Un manuel ne remplace pas une validation projet. Communiquez la référence des cellules, le modèle d’onduleur, la quantité et le pays de livraison pour les chantiers clients ou commandes revendeurs. La livraison standard est gratuite dans 26 pays de l’UE.',
            ],
          },
        ],
        products: [
          {
            slug: 'battery-kit',
            label: 'Kit boîtier batterie JKESS sur roulettes (JKLR)',
            description: 'Boîtier mobile 51,2V 15kWh/16kWh en tôle d’acier galvanisé ($300–$599, sans cellules).',
          },
          {
            slug: '6u-battery-kit',
            label: 'Kit boîtier batterie rack 6U JKESS (JKLU)',
            description: 'Boîtier rack 19 pouces 6U pour modules 51,2V 16S LiFePO4 ($280–$599, sans cellules).',
          },
        ],
        faqs: [
          {
            question: 'Où télécharger le manuel officiel du boîtier batterie JKESS ?',
            answer: 'Ouvrez la page Téléchargements puis la catégorie Kits pour accéder au manuel du boîtier sur roulettes (JKLR) et à la spécification 6U (JKLU).',
          },
          {
            question: 'Le manuel suffit-il à garantir la compatibilité des cellules ?',
            answer: 'Non. Vérifiez toujours les dimensions exactes des cellules (280Ah–320Ah), les bornes, les barres de connexion, l’option BMS et le protocole onduleur.',
          },
          {
            question: 'JKESS fournit-il les manuels BMS et LCD ?',
            answer: 'Oui. Les documents JK-PB V19 BMS, écran LCD 4,3 pouces et boîtiers haute tension sont disponibles dans la bibliothèque technique.',
          },
        ],
        related: [
          {
            href: '/downloads',
            label: 'Bibliothèque de téléchargements JKESS',
            description: 'Manuels de kits, fiches techniques, guides BMS, LCD et haute tension.',
          },
          {
            href: '/battery-enclosures',
            label: 'Guide de choix des boîtiers LiFePO4',
            description: 'Comparez les gammes sur roulettes JKLR et rack 6U JKLU.',
          },
          {
            href: '/battery-enclosures/16kwh-lifepo4',
            label: 'Boîtier batterie LiFePO4 16kWh',
            description: 'Guide technique pour configurations 51,2V 16S 314Ah/320Ah.',
          },
        ],
      },
      'battery-enclosures': {
        eyebrow: 'Sélection boîtier batterie',
        title: 'Boîtiers Batterie LiFePO4 & Kits d’Assemblage 51,2V 15kWh/16kWh',
        seoTitle: 'Boîtiers Batterie LiFePO4 51,2V (Kits 15kWh/16kWh)',
        description:
          'Commandez les kits de boîtiers LiFePO4 51,2V 15kWh/16kWh en tôle d’acier galvanisé (280Ah–320Ah). Roulettes ($300–$599) & rack 6U ($280–$599), livraison UE gratuite. Sans cellules.',
        intro:
          'Un kit de boîtier batterie fournit la structure en tôle d’acier galvanisé et le matériel d’intégration choisi pour assembler une batterie LiFePO4 basse tension 51,2V. Conçu pour les installateurs et intégrateurs achetant leurs cellules 280Ah–320Ah séparément.',
        highlights: [
          { label: 'Tension système', value: '51,2V 16S basse tension LiFePO4' },
          { label: 'Cellules compatibles', value: '280Ah à 320Ah prismatiques LFP' },
          { label: 'Capacité assemblée', value: '15kWh ou 16kWh après montage' },
          { label: 'Options du kit', value: 'Boîtier seul, +LCD & BMS ou CCS' },
        ],
        sections: [
          {
            title: 'Que contient un kit de boîtier batterie JKESS ?',
            paragraphs: [
              'Le contenu dépend de l’option sélectionnée : Boîtier seul (JKLR015D / JKLU015D) inclut la structure en tôle d’acier galvanisé et la visserie mécanique. Boîtier + LCD + BMS (JKLR010D / JKLU010D) ajoute l’écran LCD 4,3 pouces et le JK-PB V19 BMS (200A / équilibrage actif 2A) ; la version CCS (JKLR020D / JKLU020D) inclut en plus le jeu de barres CCS intégré.',
              'Les cellules de batterie ne sont pas incluses. Onduleur, chargeur, disjoncteur externe, câblage externe et mise en service sur site ne font pas partie du kit.',
            ],
          },
          {
            title: 'Comment choisir entre roulettes (JKLR) et rack 6U (JKLU) ?',
            paragraphs: [
              'Partez toujours des dimensions exactes des cellules, de l’espace disponible et de l’architecture de câblage plutôt que de la seule capacité nominale.',
            ],
            bullets: [
              'Série sur roulettes JKLR (835 × 400 × 280 mm, IP54, $300 / $400 / $599 CCS) : idéale pour pose au sol mobile en local technique ou atelier.',
              'Série rack 6U JKLU (735 × 420 × 270 mm, IP20, $280 / $499 / $599 CCS) : prévue pour baies 19 pouces et empilement modulaire.',
              'Vérifiez protocole onduleur CAN 2.0 / RS485, ventilation, rayon de courbure des câbles et charge au sol avant commande.',
            ],
          },
        ],
        products: [
          {
            slug: 'battery-kit',
            label: 'Kit boîtier batterie sur roulettes (JKLR)',
            description: 'Boîtier IP54 en tôle d’acier galvanisé sur roulettes pour 51,2V 15kWh/16kWh ($300–$599, sans cellules).',
          },
          {
            slug: '6u-battery-kit',
            label: 'Kit boîtier batterie rack 6U (JKLU)',
            description: 'Boîtier rack 19 pouces 6U pour modules 51,2V 16S LiFePO4 ($280–$599, sans cellules).',
          },
        ],
        faqs: [
          {
            question: 'Les cellules LiFePO4 sont-elles incluses dans les kits boîtiers ?',
            answer: 'Non. Tous les kits de boîtiers JKESS sont livrés sans cellules ; les cellules 280Ah–320Ah compatibles s’achètent séparément.',
          },
          {
            question: 'Quel matériau est utilisé pour les boîtiers JKESS ?',
            answer: 'Les séries JKLR et JKLU sont fabriquées en tôle d’acier galvanisé robuste.',
          },
          {
            question: 'La livraison vers la France et la Belgique est-elle gratuite ?',
            answer: 'Oui. La livraison standard est gratuite dans 26 pays de l’UE, avec taux EUR verrouillé au moment du paiement.',
          },
        ],
        related: [
          {
            href: '/battery-enclosures/16kwh-lifepo4',
            label: 'Boîtier batterie LiFePO4 16kWh',
            description: 'Guide d’intégration pour cellules 51,2V 16S 314Ah–320Ah.',
          },
          {
            href: '/battery-box-manual',
            label: 'Manuel boîtier batterie & téléchargements',
            description: 'Accédez aux manuels JKLR/JKLU et notices BMS/LCD.',
          },
          {
            href: '/europe/france-lifepo4-battery-kit',
            label: 'Kit batterie LiFePO4 livraison en France',
            description: 'Expédition UE gratuite, paiement et demande de devis pour la France.',
          },
        ],
      },
      'commercial-ess-cabinet-manufacturer': {
        eyebrow: 'Approvisionnement ESS C&I',
        title: 'Fabricant d’Armoires ESS C&I & Approvisionnement B2B sur Mesure',
        seoTitle: 'Fabricant Armoire ESS C&I & Fournisseur B2B sur Devis',
        description:
          'Direct usine : armoires ESS haute tension C&I configurables (64,3–261 kWh, refroidissement air/liquide, PCS, EMS, BMS). Demandez un devis projet B2B JKESS.',
        intro:
          'Les acheteurs recherchant un fabricant d’armoires ESS commerciales et industrielles ont besoin d’un cahier des charges complet. Un devis B2B définit capacité utile, puissance AC, PCS, EMS, BMS, refroidissement, protection incendie, conformité locale et périmètre logistique.',
        highlights: [
          { label: 'Intention d’achat', value: 'Fabricant d’armoire ESS C&I' },
          { label: 'Plage de capacité', value: 'env. 64,3 kWh à 261 kWh configurable' },
          { label: 'Périmètre système', value: 'Modules, PCS, EMS, BMS, refroidissement' },
          { label: 'Parcours commercial', value: 'Uniquement sur devis projet' },
        ],
        sections: [
          {
            title: 'Ce que doit définir un devis d’armoire ESS C&I',
            paragraphs: [
              'Une armoire ESS commerciale n’est pas vendue à prix fixe en ligne : capacité, puissance PCS, refroidissement par air ou liquide, documentation réseau, fret et limites d’installation dépendent de chaque site.',
            ],
            bullets: [
              'Usage : écrêtage de pointe, autoconsommation photovoltaïque, secours critique, soutien bornes IRVE ou gestion tarifaire.',
              'Données site : pays, tension réseau, température ambiante, altitude, emprise au sol et accès maintenance.',
              'Données commerciales : Incoterms, certificats requis, garantie, assistance mise en service et quantité.',
            ],
          },
          {
            title: 'Armoire complète ou composants BMS haute tension',
            paragraphs: [
              'Optez pour l’armoire configurée lorsqu’un ensemble coordonné est requis. Les intégrateurs concevant leurs propres racks haute tension peuvent commander séparément les boîtiers BMS haute tension JKESS (HV-BC150 / HV-BC250 / HV-B6U).',
            ],
          },
        ],
        products: [
          {
            slug: 'tness-ci-ess-cabinet',
            label: 'Armoire ESS C&I Haute Tension (Sur devis)',
            description: 'Plateforme commerciale configurable de 64,3 kWh à 261 kWh pour projets C&I.',
          },
          {
            slug: 'high-voltage-kit',
            label: 'Kit BMS Haute Tension JKESS (BCU-B3 / BMU-H5-16)',
            description: 'Boîtiers maître/esclave 100A/200A pour intégrateurs de racks ESS sur mesure.',
          },
        ],
        faqs: [
          {
            question: 'Pourquoi l’armoire ESS C&I n’a-t-elle pas de prix fixe en ligne ?',
            answer: 'La capacité, la puissance PCS, le refroidissement, les certificats, le transport et les limites d’installation varient selon chaque projet et font l’objet d’un devis écrit.',
          },
          {
            question: 'Quelles informations transmettre pour un devis ESS C&I ?',
            answer: 'Indiquez la capacité visée, la puissance AC, le pays du site, le réseau, le mode de refroidissement souhaité, l’usage et la quantité.',
          },
          {
            question: 'JKESS fournit-il aussi des boîtiers BMS haute tension seuls ?',
            answer: 'Oui, les boîtiers maîtres BCU (HV-BC150 / HV-BC250) et esclaves BMU (HV-B6U) sont disponibles séparément.',
          },
        ],
        related: [
          {
            href: '/guides/bcu-vs-bmu',
            label: 'Guide BCU vs BMU haute tension',
            description: 'Architecture maître/esclave dans les systèmes BMS haute tension.',
          },
          {
            href: '/products/tness-ci-ess-cabinet',
            label: 'Fiche Armoire ESS C&I Haute Tension',
            description: 'Présentation technique et demande de devis B2B.',
          },
          {
            href: '/downloads',
            label: 'Fiches techniques et téléchargements',
            description: 'Catalogues, manuels et documents d’interface.',
          },
        ],
      },
    },
    specificationPages: {
      'battery-enclosures/16kwh-lifepo4': {
        eyebrow: 'Boîtier batterie classe 16kWh',
        title: 'Boîtier Batterie LiFePO4 16kWh pour Cellules 280Ah à 320Ah (51,2V)',
        seoTitle: 'Boîtier Batterie LiFePO4 16kWh (Kit 51,2V 16S)',
        description:
          'Boîtier LiFePO4 51,2V 16kWh en tôle d’acier galvanisé pour cellules 16S 280Ah–320Ah (314Ah/320Ah). Roulettes ($300–$599) ou rack 6U ($280–$599). Sans cellules.',
        intro:
          'Un boîtier batterie LiFePO4 16kWh convient aux projets basse tension 51,2V utilisant 16 cellules 314Ah ou 320Ah pour maximiser la capacité nominale dans une seule enceinte. L’énergie est fournie par vos cellules achetées séparément ; JKESS fournit le boîtier en tôle d’acier galvanisé et l’option JK-PB V19 BMS + LCD.',
        highlights: [
          { label: 'Plateforme', value: 'Assemblage LiFePO4 51,2V 16S' },
          { label: 'Classe de capacité', value: 'env. 16kWh avec cellules 314Ah/320Ah' },
          { label: 'Format mécanique', value: 'Sur roulettes JKLR ou rack 6U JKLU' },
          { label: 'Communication', value: 'CAN 2.0 / RS485 avec JK-PB V19 BMS' },
        ],
        sections: [
          {
            title: 'Quand envisager une configuration 16kWh ?',
            paragraphs: [
              'Une batterie assemblée 16S 314Ah (environ 16,08 kWh nominaux) offre davantage d’autonomie de secours et d’autoconsommation solaire. L’énergie AC réellement utilisable dépend de la profondeur de décharge, du rendement onduleur, de la réserve de sécurité et de la température.',
            ],
          },
          {
            title: 'Valider la compatibilité cellule par référence exacte',
            paragraphs: [
              'Les gammes JKLR et JKLU acceptent des cellules prismatiques LiFePO4 280Ah à 320Ah, mais les dimensions exactes, entraxes de bornes et exigences de compression varient selon le fabricant.',
            ],
            bullets: [
              'Vérifiez la fiche dimensionnelle de vos cellules 314Ah/320Ah avant commande.',
              'Confirmez les barres de connexion (ou jeu de barres CCS intégré sur JKLR020D / JKLU020D), isolants et compression.',
              'Validez courant continu/crête avec le JK-PB V19 BMS (200A), disjoncteurs, câbles et onduleur.',
              'Les cellules de batterie ne sont pas incluses et doivent être achetées séparément.',
            ],
          },
        ],
        products: [
          {
            slug: 'battery-kit',
            label: 'Kit boîtier batterie sur roulettes (JKLR010D/015D/020D)',
            description: 'Boîtier mobile IP54 51,2V 15kWh/16kWh ($300–$599, sans cellules).',
          },
          {
            slug: '6u-battery-kit',
            label: 'Kit boîtier batterie rack 6U (JKLU010D/015D/020D)',
            description: 'Alternative rack 19 pouces 6U pour baies structurées ($280–$599, sans cellules).',
          },
        ],
        faqs: [
          {
            question: 'Quelles cellules permettent d’assembler une batterie de 16kWh ?',
            answer: '16 cellules LiFePO4 3,2V 314Ah montées en série (51,2V) donnent environ 16,08 kWh nominaux. Vérifiez toujours les dimensions exactes des cellules avant commande.',
          },
          {
            question: 'Les cellules sont-elles incluses dans le boîtier 16kWh ?',
            answer: 'Non. Le kit inclut le boîtier en tôle d’acier galvanisé et l’option BMS/LCD/CCS sélectionnée ; les cellules sont achetées séparément.',
          },
          {
            question: 'La livraison vers la France et l’UE est-elle gratuite ?',
            answer: 'Oui, la livraison standard est offerte dans 26 pays de l’UE avec verrouillage du taux EUR au paiement.',
          },
        ],
        related: [
          {
            href: '/battery-enclosures',
            label: 'Tous les boîtiers batterie LiFePO4',
            description: 'Comparez les options sur roulettes JKLR et rack 6U JKLU.',
          },
          {
            href: '/battery-box-manual',
            label: 'Manuel boîtier batterie & téléchargements',
            description: 'Téléchargez les manuels officiels et fiches techniques.',
          },
        ],
      },
    },
    guides: {
      'bcu-vs-bmu': {
        eyebrow: 'Architecture BMS haute tension',
        title: 'BCU vs BMU : Rôles dans un Système BMS Haute Tension',
        seoTitle: 'Guide BCU vs BMU : Rôles dans un BMS Haute Tension',
        description:
          'Découvrez le rôle d’une BMU (Battery Monitoring Unit) face à une BCU maître dans les racks BMS haute tension : dimensionnement, CAN/RS485/isoSPI et kits HV JKESS.',
        summary:
          'Un BMS haute tension sépare le contrôle entre un contrôleur maître de rack (BCU) et des cartes esclaves de module (BMU). La BCU pilote le rack et dialogue avec le PCS/EMS, tandis que les BMU mesurent chaque cellule et assurent l’équilibrage.',
        sections: [
          {
            title: 'Que fait une BCU (Battery Control Unit) ?',
            paragraphs: [
              'La BCU est le maître au niveau du rack (comme la JKESS BCU-B3 dans HV-BC150 100A ou HV-BC250 200A). Elle agrège les données des BMU, pilote contacteurs et précharge, surveille l’isolement et échange les consignes avec le PCS ou l’EMS via CAN ou RS485.',
            ],
          },
          {
            title: 'Que fait une BMU (Battery Monitoring Unit) ?',
            paragraphs: [
              'La BMU est installée au niveau de chaque module (comme la JKESS BMU-H5-16 dans le boîtier esclave HV-B6U). Elle mesure tensions cellulaires (±5 mV) et températures, assure un équilibrage actif 2A et remonte les mesures vers la BCU via isoSPI ou CAN.',
            ],
          },
          {
            title: 'Pourquoi cette distinction est essentielle à l’achat',
            paragraphs: [
              'Un boîtier maître ou esclave seul ne constitue pas un système de batterie complet. Un rack fonctionnel exige la bonne combinaison de BCU, de BMU, de contacteurs, de capteurs, de faisceaux et d’une communication PCS/EMS validée.',
            ],
            bullets: [
              'Définir nombre de cellules en série, nombre de modules, tension rack et courant continu/crête (100A vs 200A).',
              'Vérifier les protocoles CAN/RS485 du PCS et de l’EMS avant commande.',
              'Intégrer contrôle d’isolement (≥20 MΩ), verrouillage HV, arrêt d’urgence et circuit de précharge.',
            ],
          },
        ],
        takeaways: [
          'BCU = contrôleur maître de rack (HV-BC150 / HV-BC250) ; BMU = surveillance cellulaire de module (BMU-H5-16 / HV-B6U).',
          'Le nombre de BMU dépend de la topologie cellules/modules, pas uniquement de la puissance du rack.',
          'Un boîtier maître ou esclave seul n’inclut ni cellules, ni modules, ni racks, ni PCS/EMS.',
          'La compatibilité PCS/EMS doit toujours être validée sur protocole et firmware.',
        ],
        faqs: [
          {
            question: 'Que signifie BMU dans un système batterie ?',
            answer: 'BMU signifie Battery Monitoring Unit : c’est la carte esclave qui mesure tensions et températures des cellules d’un module et les transmet à la BCU.',
          },
          {
            question: 'Quelle différence entre BCU et BMU ?',
            answer: 'La BCU est le maître de rack gérant contacteurs, précharge, isolement et dialogue PCS/EMS ; la BMU est l’esclave de module gérant la mesure cellulaire et l’équilibrage.',
          },
          {
            question: 'Combien de BMU faut-il par rack haute tension ?',
            answer: 'Le nombre dépend du total de cellules en série, du découpage en modules et du nombre de voies par BMU (16 cellules pour BMU-H5-16).',
          },
          {
            question: 'Une BMU est-elle identique à un BMS complet ?',
            answer: 'Non. La BMU n’est qu’un composant du BMS complet, qui comprend aussi la BCU, les capteurs, contacteurs, harnais et firmware paramétré.',
          },
        ],
        relatedLinks: [
          { href: '/products/high-voltage-kit', label: 'Kit BMS Haute Tension JKESS (100A / 200A)' },
          { href: '/commercial-ess-cabinet-manufacturer', label: 'Approvisionnement Armoire ESS C&I' },
          { href: '/downloads', label: 'Téléchargements et fiches BMS Haute Tension' },
        ],
      },
    },
  },
}
