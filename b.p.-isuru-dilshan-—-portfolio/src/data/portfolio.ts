export type Language = 'en' | 'si';
export type ThemeMode = 'dark' | 'light';

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  code?: string;
  verifyUrl?: string;
  verifyLabel?: string;
  image: string;
  imageAlt: string;
  summary: Record<Language, string>;
  highlights: Record<Language, string[]>;
}

export interface SkillGroup {
  id: 'hardware' | 'software';
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  summary: Record<Language, string>;
  capabilities: {
    name: string;
    detail: Record<Language, string>;
  }[];
}

export interface PipelineStage {
  id: 'arch' | 'safety' | 'ml' | 'limits';
  label: Record<Language, string>;
  title: Record<Language, string>;
  description: Record<Language, string>;
  items: {
    key: string;
    role: Record<Language, string>;
  }[];
}

export interface EvidenceItem {
  id: string;
  kind: 'photo' | 'schema' | 'metrics';
  kicker: Record<Language, string>;
  title: Record<Language, string>;
  summary: Record<Language, string>;
  image?: string;
  imageAlt?: string;
  codeBlock?: string;
  actionLabel: Record<Language, string>;
  details: Record<Language, string[]>;
}

export interface HardwareShot {
  id: 'outdoor-rig' | 'bench' | 'board' | 'angle' | 'closeup' | 'load' | 'panel';
  label: string;
  shortLabel: string;
  src: string;
  alt: string;
  title: Record<Language, string>;
  caption: Record<Language, string>;
}

export interface BusNoteItem {
  id: 'ina219' | 'bh1750' | 'ds18b20' | 'load';
  tag: string;
  bus: string;
  detail: Record<Language, string>;
}

export const BUS_NOTES: BusNoteItem[] = [
  {
    id: 'ina219',
    tag: 'INA219 (R100)',
    bus: 'I2C · Shunt',
    detail: {
      en: 'High-side DC bus voltage & shunt current sensing across the R100 resistor via screw terminals (32V / 1A cal).',
      si: 'R100 shunt resistor හරහා screw terminals මඟින් high-side DC voltage සහ current මැනීම (32V / 1A cal).',
    },
  },
  {
    id: 'bh1750',
    tag: 'BH1750',
    bus: 'I2C · Lux',
    detail: {
      en: 'Edge-mounted on the PV module upper frame using the shared I2C bus with MTreg tuning for direct sunlight.',
      si: 'සෘජු හිරු එළිය සඳහා MTreg tuning සහිතව panel රාමුවේ ඉහළ දාරයේ සවිකළ I2C irradiance සංවේදකය.',
    },
  },
  {
    id: 'ds18b20',
    tag: 'DS18B20',
    bus: '1-Wire · GPIO4',
    detail: {
      en: 'Waterproof temperature probe connected to GPIO4 with a 4.7kΩ pull-up resistor to the 3V3 rail.',
      si: '3V3 rail වෙත 4.7kΩ pull-up resistor එකක් සමඟ GPIO4 මත සම්බන්ධ කළ 1-Wire උෂ්ණත්ව probe එක.',
    },
  },
  {
    id: 'load',
    tag: '10W 33ΩJ + Fuse',
    bus: 'Power Path',
    detail: {
      en: 'Chassis-mount gold aluminum wirewound load resistor paired with an inline fuse on PV (+) — zero breadboard load current.',
      si: 'Breadboard හරහා load current නොයවා PV (+) මත inline fuse සමඟ භාවිතා කරන 10W 33ΩJ load resistor එක.',
    },
  },
];

export const HARDWARE_SHOTS: HardwareShot[] = [
  {
    id: 'bench',
    label: 'Bench',
    shortLabel: 'Bench + Serial',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_6.26.10_PM_56d8c745.jpeg',
    alt: 'Laptop running Arduino IDE with PV panel and DOT board on bench',
    title: {
      en: 'Bench Rig & Arduino Serial Log',
      si: 'Bench Rig සහ Arduino Serial Log',
    },
    caption: {
      en: 'Laptop Serial Monitor streaming telemetry alongside the PV panel and 202×92 mm DOT board.',
      si: 'PV panel සහ 202×92 mm DOT board සමඟ Serial Monitor telemetry.',
    },
  },
  {
    id: 'board',
    label: 'Board',
    shortLabel: 'DOT board 202×92',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_6.26.12_PM_7f66e7d4.jpeg',
    alt: '202x92 mm DOT board with ESP32, INA219, buck converter, and inline fuse',
    title: {
      en: '202×92 mm DOT board Layout',
      si: '202×92 mm DOT board සැකැස්ම',
    },
    caption: {
      en: 'ESP32 dev module, INA219 (R100), green/blue screw terminals, buck stage, and inline fuse.',
      si: 'ESP32 dev module, INA219 (R100), screw terminals, buck stage, සහ inline fuse.',
    },
  },
  {
    id: 'angle',
    label: 'Angle',
    shortLabel: 'DOT board Angle',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_6.26.01_PM_c017222a.jpeg',
    alt: 'Angled close-up of DOT board wiring and buck converter',
    title: {
      en: 'Buck & Terminal Bus Angle',
      si: 'Buck සහ Terminal Bus දර්ශනය',
    },
    caption: {
      en: 'Wiring harness routing from the terminal blocks into the buck converter and INA219.',
      si: 'Terminal blocks සිට buck converter සහ INA219 වෙත wiring routing.',
    },
  },
  {
    id: 'load',
    label: 'Load',
    shortLabel: '10W 33ΩJ Load',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_6.26.00_PM_13f18c76.jpeg',
    alt: '10W 33 ohm J aluminum-housed load resistor',
    title: {
      en: '10W 33ΩJ Load Resistor',
      si: '10W 33ΩJ Load Resistor',
    },
    caption: {
      en: 'Chassis-mount aluminum wirewound load resistor with heat-shrink leads.',
      si: 'Heat-shrink leads සහිත 10W 33ΩJ wirewound load resistor.',
    },
  },
  {
    id: 'closeup',
    label: 'Close-Up',
    shortLabel: 'ESP32 + INA219',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_6.25.59_PM_fe6fedc1.jpeg',
    alt: 'Macro view of ESP32 DevKit and INA219 sensor module',
    title: {
      en: 'ESP32 & INA219 Macro',
      si: 'ESP32 සහ INA219 සමීප දර්ශනය',
    },
    caption: {
      en: 'Pin header labels, PWR LED, shunt resistor R100, and I2C pull-up resistor.',
      si: 'Pin header labels, PWR LED, R100 shunt, සහ I2C resistor.',
    },
  },
  {
    id: 'panel',
    label: 'Panel',
    shortLabel: 'Panel + BH1750',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_6.26.11_PM_fe9b223a.jpeg',
    alt: 'Actual solar panel module cells with blue BH1750 irradiance sensor mounted along the upper-right frame edge and gold load resistor below',
    title: {
      en: 'Panel & BH1750 Irradiance Sensor',
      si: 'Panel සහ BH1750 Irradiance Sensor',
    },
    caption: {
      en: 'Solar module cells with BH1750 mounted along the upper-right frame.',
      si: 'Solar module එකේ ඉහළ දකුණු රාමුවේ සවිකළ BH1750 සංවේදකය.',
    },
  },
  {
    id: 'outdoor-rig',
    label: 'Outdoor Rig',
    shortLabel: 'Outdoor Rig',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_9.39.03_PM_77f7f64d.jpeg',
    alt: 'Outdoor solar panel fault detection rig with enclosure and multimeter',
    title: {
      en: 'Outdoor Solar Rig & Enclosure',
      si: 'Outdoor Solar Rig සහ Enclosure',
    },
    caption: {
      en: 'Mounted outdoor solar rig with weatherproof enclosure, sensor harness, and multimeter.',
      si: 'Enclosure, sensor harness, සහ multimeter සහිත outdoor solar rig.',
    },
  },
];

export const BENCH_MEDIA = {
  walkthroughVideo: '/assets/aistudio/WhatsApp_Video_2026-12-19_at_6.26.00_PM_00cdcd2c.mp4',
  walkthroughPoster: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_6.26.12_PM_7f66e7d4.jpeg',
  serialVideo: '/assets/aistudio/WhatsApp_Video_2026-12-19_at_6.26.04_PM_5d09fb05.mp4',
  serialPoster: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_6.26.10_PM_56d8c745.jpeg',
};

export const PFM_PROJECT = {
  sectionKicker: {
    en: 'Mini Projects',
    si: 'කුඩා ව්‍යාපෘති',
  },
  sectionTitle: {
    en: 'Team & Lab Mini Projects',
    si: 'කණ්ඩායම් සහ රසායනාගාර ව්‍යාපෘති',
  },
  sectionLead: {
    en: 'Analog power electronics, team leadership, and viva-verified hardware builds.',
    si: 'Analog power electronics, කණ්ඩායම් නායකත්වය, සහ viva මඟින් තහවුරු කළ දෘඪාංග නිර්මාණ.',
  },
  title: {
    en: 'PMMC-Based Power Factor Meter (Without a Microcontroller)',
    si: 'PMMC-Based Power Factor Meter (Microcontroller රහිත)',
  },
  meta: {
    en: 'Team Lead · Rajarata University of Sri Lanka (Faculty of Technology)',
    si: 'Team Lead · ශ්‍රී ලංකා රජරට විශ්වවිද්‍යාලය (තාක්ෂණ පීඨය)',
  },
  status: {
    en: 'Completed & Presented',
    si: 'සම්පූර්ණ කර ඉදිරිපත් කරන ලදී',
  },
  actionLabel: {
    en: 'Leadership & Specs',
    si: 'නායකත්වය සහ විස්තර',
  },
  description: {
    en: 'Designed, built, and presented a microcontroller-free 230V AC (±10%, 50 Hz) power factor meter with dual-scale analog PMMC readout (0°–90° / cos θ), status LEDs, and 5A protection up to 3.0 A continuous.',
    si: 'Microcontroller රහිතව 230V AC (±10%, 50 Hz) පද්ධති සඳහා 0°–90° / cos θ dual-scale analog PMMC මීටරයක්, status LEDs, සහ 3.0 A continuous (5A fuse) ආරක්ෂාවක් සහිතව නිර්මාණය කර ඉදිරිපත් කරන ලදී.',
  },
  photos: [
    {
      id: 'front',
      src: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_6.56.24_PM_37cf6568.jpeg',
      alt: 'Front panel of PMMC Power Factor Meter with dual-scale analog meter, Power/Leading/Lagging LED indicators, and universal load socket',
      label: {
        en: 'Front Panel & LEDs',
        si: 'ඉදිරිපස පුවරුව සහ LED',
      },
      zoomTitle: 'PMMC Power Factor Meter — Front Panel',
      caption: {
        en: 'Dual-scale analog PMMC dial (0°–90° / cos θ 1.00–0.00), Green Power, Lagging/Leading Red LEDs, and AC load socket.',
        si: '0°–90° / cos θ dual-scale PMMC මීටරය, Power / Lagging / Leading LED දර්ශක, සහ AC load socket.',
      },
    },
    {
      id: 'specs',
      src: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_6.56.25_PM_4ea48ebe.jpeg',
      alt: 'Rear specification plate showing 230V AC rating, dual-scale measurement range, 5A fuse protection, IP20 housing, and safety notes',
      label: {
        en: 'Specs & Safety Plate',
        si: 'විස්තර සහ ආරක්ෂණ පුවරුව',
      },
      zoomTitle: 'PMMC Power Factor Meter — Spec Plate & Safety',
      caption: {
        en: '230V AC ±10% 50 Hz, 3.0 A continuous, ±2° accuracy (100W–1000W), 5A fuse, and IP20 educational warning label.',
        si: '230V AC ±10% 50 Hz, 3.0 A continuous, ±2° accuracy (100W–1000W), 5A fuse, සහ ආරක්ෂණ උපදෙස්.',
      },
    },
    {
      id: 'internal',
      src: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_6.57.30_PM_c350fdb0.jpeg',
      alt: 'Internal DOT board analog and logic ICs, trimpots, step-down transformer, current sensing module, and wiring inside the white enclosure',
      label: {
        en: 'Internal Wiring',
        si: 'අභ්‍යන්තර Wiring',
      },
      zoomTitle: 'PMMC Power Factor Meter — Internal Analog & Logic Wiring',
      caption: {
        en: 'DOT board phase-detection analog & logic ICs, calibration trimpots, step-down transformer, and isolated load wiring.',
        si: 'Phase-detection analog සහ logic ICs, calibration trimpots, step-down transformer, සහ isolated load wiring.',
      },
    },
  ],
  topics: [
    'Analog & Logic Circuits',
    'PMMC Meter',
    '230V AC / 50 Hz',
    '5A Fuse Protection',
    'Team Leadership',
  ],
  modalTitle: {
    en: 'PMMC Power Factor Meter — Specs & Team Reflection',
    si: 'PMMC Power Factor Meter — තාක්ෂණික විස්තර සහ කණ්ඩායම් සටහන',
  },
  specsTitle: { en: 'Technical Specs', si: 'තාක්ෂණික පිරිවිතර' },
  specs: {
    en: [
      'Supply: 230V AC ±10%, 50 Hz',
      'Max Load: 3.0 A continuous (5A fuse)',
      'Scale: 0°–90° linear & cos θ (±2° for 100W–1000W)',
      'Indicators: Power, Leading, Lagging LEDs',
    ],
    si: [
      'Supply: 230V AC ±10%, 50 Hz',
      'Max Load: 3.0 A continuous (5A fuse)',
      'Scale: 0°–90° linear & cos θ (±2° for 100W–1000W)',
      'Indicators: Power, Leading, Lagging LEDs',
    ],
  },
  leadershipTitle: { en: 'Leadership & Teamwork', si: 'නායකත්වය සහ කණ්ඩායම් වැඩ' },
  leadership: {
    en: [
      'Led circuit design, hardware assembly & testing',
      'Guided every member through full system operation',
      'Joint viva preparation & presentation',
    ],
    si: [
      'පරිපථ සැලසුම්කරණය, දෘඪාංග එකලස් කිරීම සහ පරීක්ෂා කිරීම මෙහෙයවීය',
      'සම්පූර්ණ පද්ධති ක්‍රියාකාරිත්වය සෑම සාමාජිකයෙකුටම පැහැදිලි කළේය',
      'ඒකාබද්ධ viva සූදානම සහ ඉදිරිපත් කිරීම',
    ],
  },
  safetyTitle: { en: 'Safety Note', si: 'ආරක්ෂණ සටහන' },
  safety: {
    en: [
      'IP20 non-sealed plastic housing (educational use)',
      'Connect a valid load before energizing',
      'Sensing/control circuit isolated from 230V AC',
    ],
    si: [
      'IP20 non-sealed plastic housing (අධ්‍යාපනික භාවිතය සඳහා පමණි)',
      'විදුලිය ලබා දීමට පෙර නිවැරදි load එකක් සම්බන්ධ කරන්න',
      '230V AC වෙතින් sensing/control පරිපථය වෙන් කර ඇත',
    ],
  },
};

export const PROFILE = {
  brandPrefix: 'Isuru',
  brandSuffix: 'EE',
  name: 'B.P. Isuru Dilshan',
  degree: 'BET',
  track: 'Electrical & Electronic Technology',
  university: 'Rajarata University of Sri Lanka',
  location: 'Mihintale, Sri Lanka',
  discipline: {
    en: 'Electrical & Electronic Technology',
    si: 'විදුලි හා ඉලෙක්ට්‍රොනික තාක්ෂණය',
  },
  email: 'isuru0880@gmail.com',
  phoneDisplay: '071 966 2086',
  phoneHref: 'tel:+94719662086',
  linkedin: 'https://www.linkedin.com/in/isuru-dilshan-12aa491b2',
  avatar: '/assets/aistudio/Turn_selfies_into_studio_shots_1262f14f.png',
  avatarAlt: 'B.P. Isuru Dilshan',
  heroImage: '/assets/aistudio/Solar_Panel_Fault_Detection_Demo_8a808875.png',
  heroImageAlt:
    'Outdoor solar panel fault detection rig with ESP32 enclosure, wiring harness, and 15.94V multimeter',
  projectBenchImage: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_6.26.10_PM_56d8c745.jpeg',
  projectBenchImageAlt:
    'Full solar bench test rig with PV panel, edge-mounted BH1750, 202x92 mm DOT board, inline fuse, and Arduino Serial Monitor on laptop',
  projectOutdoorImage: '/src/assets/images/solar_outdoor_test_1797682604675.jpg',
  projectOutdoorImageAlt:
    'Outdoor solar photovoltaic test rig in direct sunlight with ESP32 enclosure and multimeter',
  projectImage: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_6.25.59_PM_fe6fedc1.jpeg',
  projectImageAlt:
    'Actual ESP32 Dev Module wired to blue INA219 DC current sensor (R100), green screw terminal block, and pull-up resistor on 202x92 mm DOT board',
  csvHeader: 'session_id,ms,voltage_V,current_mA,power_mW,lux,temp_C,label',
  rawPartialSample: '317501,3.58,1',
  hardwareBoard: 'DOT board',
};

export const ML_VALIDATION = {
  splitMethod: 'Session-grouped train/test split (no cross-session leakage)',
  features: ['voltage_V', 'current_mA', 'power_mW', 'lux', 'temp_C'],
  classes: ['Clean (NORMAL)', 'Shade (SHADING)', 'Dust / Fault'],
  notesEn:
    'Filtered partial serial frames before training; paired with 15.94V bench multimeter reference.',
  notesSi:
    'Training වලට කලින් partial serial lines filter කළා; 15.94V multimeter reference සමඟ calibrate කළා.',
} as const;

export const PROJECT_SPECS = {
  bom: {
    en: [
      'ESP32 Dev Module',
      'INA219 (R100)',
      'BH1750 Light Sensor',
      'DS18B20 + 4.7kΩ Pull-up',
      '10W 33ΩJ Load + Inline Fuse',
    ],
    si: [
      'ESP32 Dev Module',
      'INA219 (R100)',
      'BH1750 Light Sensor',
      'DS18B20 + 4.7kΩ Pull-up',
      '10W 33ΩJ Load + Inline Fuse',
    ],
  },
  checks: {
    en: [
      'Drop truncated / NaN rows',
      'Tag every run with session_id',
      'Group train/test split (GroupShuffleSplit)',
      'Track macro-F1 & confusion matrix',
    ],
    si: [
      'Truncated / NaN rows ඉවත් කිරීම',
      'සෑම run එකකටම session_id යෙදීම',
      'Group train/test split (GroupShuffleSplit)',
      'macro-F1 & confusion matrix පරීක්ෂාව',
    ],
  },
  lessons: {
    en: [
      'Verify polarity with multimeter first',
      'Keep load current off breadboard',
      'Separate sensor-fault from shade/dust',
    ],
    si: [
      'පළමුව multimeter මඟින් polarity පරීක්ෂා කිරීම',
      'Load current breadboard එකෙන් ඉවත්ව තැබීම',
      'Sensor-fault තත්ත්ව shade/dust වලින් වෙන් කිරීම',
    ],
  },
};

export const CASE_STUDY_COPY: Record<
  Language,
  {
    heading: string;
    problem: string;
    hardware: string;
    outcome: string;
    debugNote: string;
    labels: {
      problem: string;
      hardware: string;
      outcome: string;
      debugNote: string;
    };
  }
> = {
  en: {
    heading: 'Solar PV Fault Detection Rig',
    problem:
      'Detecting partial shading, open-circuit, and degradation faults early without expensive IV-curve analyzers.',
    hardware:
      'ESP32 telemetry enclosure, INA219 current/voltage sense, BH1750 irradiance, DS18B20 thermal probe, verified against 15.94V bench multimeter.',
    outcome:
      'Timestamped CSV logging + Python classification pipeline with repeatable outdoor bench checks.',
    debugNote:
      'Fixed ADC/harness ground-loop noise with star-grounding and RC filtering before CSV export.',
    labels: {
      problem: 'Problem',
      hardware: 'Hardware',
      outcome: 'Outcome',
      debugNote: 'Debug Note',
    },
  },
  si: {
    heading: 'Solar PV Fault Detection Rig',
    problem:
      'මිල අධික IV-curve උපකරණ නැතුව shading, open-circuit සහ degradation faults කලින් හඳුනා ගැනීම.',
    hardware:
      'ESP32 enclosure, INA219 voltage/current sense, BH1750 irradiance, DS18B20 temperature probe (15.94V multimeter reference සමඟ).',
    outcome: 'CSV telemetry logging + Python fault classification workflow.',
    debugNote:
      'CSV export එකට කලින් star-grounding සහ RC filtering මඟින් wiring harness ground-loop noise අඩු කළා.',
    labels: {
      problem: 'ගැටලුව',
      hardware: 'Hardware',
      outcome: 'ප්‍රතිඵලය',
      debugNote: 'Debug Note',
    },
  },
};

export const UI_COPY: Record<
  Language,
  {
    nav: {
      project: string;
      media: string;
      miniProjects: string;
      skills: string;
      certifications: string;
      cta: string;
    };
    toastCopied: string;
    hero: {
      bio: string;
      primaryCta: string;
      printCta: string;
      secondaryCta: string;
      photoCaption: string;
      languageLabel: string;
      themeLabel: string;
      dark: string;
      light: string;
      telemetryItems: string[];
      copyCsvCta: string;
      mediaJumpCta: string;
      miniJumpCta: string;
      kpiItems: { value: string; label: string }[];
    };
    summary: {
      label: string;
      value: string;
    }[];
    project: {
      sectionKicker: string;
      sectionTitle: string;
      sectionLead: string;
      title: string;
      stageLabel: string;
      description: string;
      inspectBtn: string;
      zoomBtn: string;
      zoomHint: string;
      outdoorTab: string;
      rigTab: string;
      sampleLabel: string;
      sampleNote: string;
      copyHeader: string;
      copiedHeader: string;
      busHeading: string;
      diagramTitle: string;
      faultClassesLabel: string;
      faultClasses: { name: string; desc: string }[];
      stagesHeading: string;
    };
    evidence: {
      sectionKicker: string;
      sectionTitle: string;
      sectionLead: string;
      copyAction: string;
      copiedAction: string;
      viewCertifications: string;
    };
    certifications: {
      sectionKicker: string;
      sectionTitle: string;
      sectionLead: string;
      credentialLabel: string;
      copyCode: string;
      copied: string;
      verifyAction: string;
      viewDetails: string;
      highlightsTitle: string;
    };
    skills: {
      sectionKicker: string;
      sectionTitle: string;
      sectionLead: string;
      filterAll: string;
      filterHardware: string;
      filterSoftware: string;
      filterMedia: string;
    };
    contact: {
      sectionKicker: string;
      sectionTitle: string;
      sectionLead: string;
      emailLabel: string;
      copyEmail: string;
      copiedEmail: string;
      directMail: string;
      formTitle: string;
      namePlaceholder: string;
      subjectPlaceholder: string;
      messagePlaceholder: string;
      nameLabel: string;
      subjectLabel: string;
      messageLabel: string;
      submitBtn: string;
      formNote: string;
    };
    footer: {
      rights: string;
      note: string;
    };
    modal: {
      close: string;
      projectKicker: string;
      pfmKicker: string;
      certKicker: string;
      evidenceKicker: string;
      bomTitle: string;
      checksTitle: string;
      lessonsTitle: string;
    };
  }
> = {
  en: {
    nav: {
      project: 'Solar Project',
      media: 'Media',
      miniProjects: 'Mini Projects',
      skills: 'Skills',
      certifications: 'Certifications',
      cta: 'Contact',
    },
    toastCopied: 'Copied to clipboard',
    hero: {
      bio: 'Technology undergraduate focused on solar PV design, embedded hardware debugging, PCB fundamentals, and Python-based photovoltaic fault classification.',
      primaryCta: 'View Solar Project',
      printCta: 'Print / Save CV',
      secondaryCta: 'Certifications',
      photoCaption: 'Solar photovoltaic array — PV & Embedded Engineering',
      languageLabel: 'Language',
      themeLabel: 'Theme',
      dark: 'Dark',
      light: 'Light',
      telemetryItems: ['Clean', 'Shade', 'Dust', 'INA219 R100', 'Session Split ML'],
      copyCsvCta: 'Copy CSV header',
      mediaJumpCta: 'Hardware & Media',
      miniJumpCta: 'Mini Projects',
      kpiItems: [
        { value: '202×92 mm', label: 'DOT board' },
        { value: '10W 33ΩJ', label: 'Load Bank' },
        { value: '3 Classes', label: 'Clean/Shade/Dust' },
      ],
    },
    summary: [
      { label: 'Track', value: 'Electrical & Electronic Tech' },
      { label: 'Flagship Build', value: 'Solar Fault Monitor' },
      { label: 'Stack', value: 'ESP32 · Python · ML' },
      { label: 'Email', value: 'isuru0880@gmail.com' },
    ],
    project: {
      sectionKicker: 'Featured Final Year Project',
      sectionTitle: 'Sensor-Based Solar Panel Fault Detection System',
      sectionLead:
        'Outdoor & bench telemetry logging and ML classification for PV fault diagnostics.',
      title: 'Sensor-Based Solar Panel Fault Detection System',
      stageLabel: 'Flagship · Bench & Dataset',
      description:
        '202×92 mm DOT board ESP32 rig logging voltage, current, power, irradiance, and temperature into session-tagged CSV files.',
      inspectBtn: 'Inspect Project',
      zoomBtn: 'Zoom Photo',
      zoomHint: 'Click any photo to zoom and inspect wiring/labels.',
      outdoorTab: 'Outdoor Test',
      rigTab: 'Bench Rig',
      sampleLabel: 'CSV schema & line validation',
      sampleNote: 'Filtering partial serial lines such as 317501,3.58,1 before model training.',
      copyHeader: 'Copy CSV header',
      copiedHeader: 'Copied',
      busHeading: 'Bus & Pinout Explorer',
      diagramTitle: 'System Architecture',
      faultClassesLabel: 'Target fault classes',
      faultClasses: [
        { name: 'Clean', desc: 'Baseline panel output and irradiance response' },
        { name: 'Shade', desc: 'Sharp output drop from partial or full obstruction' },
        { name: 'Dust', desc: 'Attenuated power-to-lux ratio over sunlit sessions' },
      ],
      stagesHeading: 'Engineering Notes',
    },
    evidence: {
      sectionKicker: 'Lab Evidence & Artifacts',
      sectionTitle: 'Telemetry & ML Verification',
      sectionLead:
        'Bench captures, validated telemetry schema, and session-split evaluation artifacts documenting the solar fault monitor build.',
      copyAction: 'Copy schema',
      copiedAction: 'Copied',
      viewCertifications: 'Jump to certifications',
    },
    certifications: {
      sectionKicker: 'Credentials',
      sectionTitle: 'Certifications',
      sectionLead:
        'Completed 2026 credentials covering solar photovoltaic design, printed circuit board fundamentals, and Python programming.',
      credentialLabel: 'Code',
      copyCode: 'Copy code',
      copied: 'Copied',
      verifyAction: 'Verify (UOM)',
      viewDetails: 'Preview',
      highlightsTitle: 'Topics Covered',
    },
    skills: {
      sectionKicker: 'Capabilities',
      sectionTitle: 'Technical Capabilities',
      sectionLead:
        'Engineering hardware, data pipelines, visual design, and bench documentation.',
      filterAll: 'All',
      filterHardware: 'Hardware & PV',
      filterSoftware: 'Data & Python',
      filterMedia: 'Visual & Media',
    },
    contact: {
      sectionKicker: 'Contact',
      sectionTitle: 'Start a Conversation',
      sectionLead:
        'Reach out directly by email regarding solar PV sizing, embedded prototyping, PCB design, or Python telemetry workflows.',
      emailLabel: 'Email',
      copyEmail: 'Copy Email',
      copiedEmail: 'Copied',
      directMail: 'Send Email',
      formTitle: 'Compose an Email Draft',
      nameLabel: 'Your Name',
      namePlaceholder: 'Enter your name',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'e.g. Solar PV project inquiry',
      messageLabel: 'Message',
      messagePlaceholder: 'Write your message here...',
      submitBtn: 'Open in Email Client',
      formNote: 'Prepares a pre-filled draft in your default email client.',
    },
    footer: {
      rights: '© 2026 B.P. Isuru Dilshan',
      note: 'Electrical & Electronic Technology',
    },
    modal: {
      close: 'Close',
      projectKicker: 'Project Specification & BOM',
      pfmKicker: 'Team Mini Project · Specs & Leadership',
      certKicker: 'Certificate Preview',
      evidenceKicker: 'Lab Evidence',
      bomTitle: 'Hardware BOM',
      checksTitle: 'Data & ML Checks',
      lessonsTitle: 'Lessons Learned',
    },
  },
  si: {
    nav: {
      project: 'සූර්ය ව්‍යාපෘතිය',
      media: 'Media',
      miniProjects: 'Mini Projects',
      skills: 'කුසලතා',
      certifications: 'සහතික',
      cta: 'සම්බන්ධ වන්න',
    },
    toastCopied: 'Copy වුණා',
    hero: {
      bio: 'Solar PV design, embedded hardware debugging, PCB fundamentals, සහ Python ML මඟින් solar fault classification කරන තාක්ෂණ ශිෂ්‍යයෙක්.',
      primaryCta: 'ව්‍යාපෘතිය බලන්න',
      printCta: 'CV Print / Save',
      secondaryCta: 'සහතික',
      photoCaption: 'සූර්ය PV පැනල පද්ධතිය — PV සහ Embedded Engineering',
      languageLabel: 'භාෂාව',
      themeLabel: 'තේමාව',
      dark: 'Dark',
      light: 'Light',
      telemetryItems: ['Clean', 'Shade', 'Dust', 'INA219 R100', 'Session Split ML'],
      copyCsvCta: 'CSV header copy',
      mediaJumpCta: 'Hardware & Videos',
      miniJumpCta: 'Mini Projects',
      kpiItems: [
        { value: '202×92 mm', label: 'DOT board' },
        { value: '10W 33ΩJ', label: 'Load Bank' },
        { value: '3 Classes', label: 'Clean/Shade/Dust' },
      ],
    },
    summary: [
      { label: 'ක්ෂේත්‍රය', value: 'විදුලි හා ඉලෙක්ට්‍රොනික' },
      { label: 'ප්‍රධාන ව්‍යාපෘතිය', value: 'Solar Fault Monitor' },
      { label: 'තාක්ෂණය', value: 'ESP32 · Python · ML' },
      { label: 'Email', value: 'isuru0880@gmail.com' },
    ],
    project: {
      sectionKicker: 'ප්‍රධාන අවසන් වසර ව්‍යාපෘතිය',
      sectionTitle: 'Sensor-Based Solar Panel Fault Detection System',
      sectionLead:
        'PV දෝෂ හඳුනාගැනීම සඳහා sensor-based telemetry logging සහ ML වර්ගීකරණය.',
      title: 'Sensor-Based Solar Panel Fault Detection System',
      stageLabel: 'Flagship · Bench & Dataset',
      description:
        '202×92 mm DOT board ESP32 පද්ධතිය මඟින් voltage, current, power, irradiance, සහ temp කියවා session-tagged CSV ලෙස save කරයි.',
      inspectBtn: 'විස්තර බලන්න',
      zoomBtn: 'ඡායාරූපය විශාල කරන්න',
      zoomHint: 'Wiring සහ labels බැලීමට click කරන්න',
      outdoorTab: 'Outdoor Test',
      rigTab: 'Bench Rig',
      sampleLabel: 'CSV schema සහ line validation',
      sampleNote: '317501,3.58,1 වැනි අසම්පූර්ණ serial lines train කිරීමට පෙර ඉවත් කෙරේ.',
      copyHeader: 'CSV header copy',
      copiedHeader: 'Copied',
      busHeading: 'Bus සහ Pinout විස්තර',
      diagramTitle: 'පද්ධති ව්‍යුහය',
      faultClassesLabel: 'වර්ගීකරණ තත්ත්ව',
      faultClasses: [
        { name: 'Clean', desc: 'සාමාන්‍ය පැනල නිමැවුම සහ ආලෝක ප්‍රතිචාරය' },
        { name: 'Shade', desc: 'සෙවනැල්ල හේතුවෙන් බලය ක්ෂණිකව අඩුවීම' },
        { name: 'Dust', desc: 'දූවිලි තැන්පත් වීම නිසා power-to-lux අනුපාතය අඩුවීම' },
      ],
      stagesHeading: 'ඉංජිනේරු සටහන්',
    },
    evidence: {
      sectionKicker: 'පරීක්ෂණ සාක්ෂි',
      sectionTitle: 'Telemetry සහ ML තහවුරු කිරීම',
      sectionLead:
        'Sessions සහ ML outputs සූදානම් වන අතරතුර යාවත්කාලීන කරන දෘඪාංග සහ telemetry ලේඛන.',
      copyAction: 'Copy schema',
      copiedAction: 'Copied',
      viewCertifications: 'සහතික වෙත යන්න',
    },
    certifications: {
      sectionKicker: 'අධ්‍යාපනික සුදුසුකම්',
      sectionTitle: 'සහතිකපත්',
      sectionLead:
        'Solar PV පද්ධති සැලසුම්කරණය, PCB නිර්මාණය, සහ Python ක්‍රමලේඛනය පිළිබඳ 2026 වසරේ සම්පූර්ණ කළ පාඨමාලා.',
      credentialLabel: 'Code',
      copyCode: 'Copy code',
      copied: 'Copied',
      verifyAction: 'Verify (UOM)',
      viewDetails: 'Preview',
      highlightsTitle: 'ආවරණය වූ ප්‍රධාන කරුණු',
    },
    skills: {
      sectionKicker: 'හැකියාවන්',
      sectionTitle: 'තාක්ෂණික හැකියාවන්',
      sectionLead:
        'ඉංජිනේරු දෘඪාංග, දත්ත නල මාර්ග, දෘශ්‍ය නිර්මාණ, සහ bench ලේඛනගත කිරීම.',
      filterAll: 'සියල්ල',
      filterHardware: 'Hardware & PV',
      filterSoftware: 'Data & Python',
      filterMedia: 'Visual & Media',
    },
    contact: {
      sectionKicker: 'සම්බන්ධය',
      sectionTitle: 'ව්‍යාපෘති සහ සම්බන්ධතා සඳහා',
      sectionLead:
        'Solar PV sizing, embedded prototyping, PCB design, හෝ Python telemetry pipelines පිළිබඳ සාකච්ඡා කිරීමට විද්‍යුත් තැපෑලෙන් සම්බන්ධ වන්න.',
      emailLabel: 'Email',
      copyEmail: 'Email Copy',
      copiedEmail: 'Copied',
      directMail: 'Email යවන්න',
      formTitle: 'කෙටි පණිවිඩයක් සූදානම් කරන්න',
      nameLabel: 'ඔබගේ නම',
      namePlaceholder: 'නම ඇතුළත් කරන්න',
      subjectLabel: 'මාතෘකාව',
      subjectPlaceholder: 'උදා: Solar PV project inquiry',
      messageLabel: 'පණිවිඩය',
      messagePlaceholder: 'ඔබගේ පණිවිඩය මෙහි ලියන්න...',
      submitBtn: 'Email client එකෙන් විවෘත කරන්න',
      formNote: 'මෙම පෝරමය ඔබගේ email යෙදුම හරහා පණිවිඩය සකසයි.',
    },
    footer: {
      rights: '© 2026 B.P. Isuru Dilshan',
      note: 'විදුලි හා ඉලෙක්ට්‍රොනික තාක්ෂණය',
    },
    modal: {
      close: 'වසන්න',
      projectKicker: 'Project Specification & BOM',
      pfmKicker: 'කණ්ඩායම් ව්‍යාපෘතිය · විස්තර සහ නායකත්වය',
      certKicker: 'සහතික පෙරදසුන',
      evidenceKicker: 'පරීක්ෂණ සාක්ෂි',
      bomTitle: 'Hardware BOM',
      checksTitle: 'Data & ML Checks',
      lessonsTitle: 'Lessons Learned',
    },
  },
};

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: 'arch',
    label: { en: 'Architecture', si: 'Architecture' },
    title: {
      en: 'Sensors & Bus Topology',
      si: 'සංවේදක සහ Bus ව්‍යුහය',
    },
    description: {
      en: 'INA219 (I2C, 32V/1A calibration), BH1750 (I2C, MTreg range tuning), DS18B20 (1-Wire on GPIO4 with 4.7kΩ pull-up to 3V3).',
      si: 'INA219 (I2C, 32V/1A calibration), BH1750 (I2C, MTreg range tuning), DS18B20 (1-Wire on GPIO4 with 4.7kΩ pull-up to 3V3).',
    },
    items: [
      {
        key: 'INA219',
        role: {
          en: 'I2C bus voltage & shunt current sensing (32V / 1A calibration)',
          si: 'I2C bus voltage & shunt current sensing (32V / 1A calibration)',
        },
      },
      {
        key: 'BH1750',
        role: {
          en: 'I2C irradiance sensing with MTreg range tuning',
          si: 'MTreg range tuning සහිත I2C irradiance (lux) සංවේදකය',
        },
      },
      {
        key: 'DS18B20',
        role: {
          en: '1-Wire temperature probe on GPIO4 with 4.7kΩ pull-up to 3V3',
          si: 'GPIO4 මත 4.7kΩ pull-up (3V3) සහිත 1-Wire උෂ්ණත්ව සංවේදකය',
        },
      },
    ],
  },
  {
    id: 'safety',
    label: { en: 'Wiring & Safety', si: 'Wiring & Safety' },
    title: {
      en: 'Wiring & Electrical Safety',
      si: 'Wiring සහ විදුලි ආරක්ෂාව',
    },
    description: {
      en: 'Inline fuse on PV (+), INA219 screw terminals for load current (no breadboard power routing), ventilated load resistor, common GND.',
      si: 'PV (+) මත inline fuse, load current සඳහා INA219 screw terminals (breadboard හරහා බලය නොයවයි), ventilated load resistor, common GND.',
    },
    items: [
      {
        key: '1A Fuse',
        role: {
          en: 'Inline fuse protection on PV (+) input lead',
          si: 'PV (+) input මත inline fuse ආරක්ෂාව',
        },
      },
      {
        key: 'Screw Terminals',
        role: {
          en: 'INA219 screw terminals for load current — no breadboard power routing',
          si: 'Breadboard power routing වළක්වා INA219 screw terminals භාවිතය',
        },
      },
      {
        key: 'Load & GND',
        role: {
          en: 'Ventilated load resistor and verified common ground reference',
          si: 'Ventilated load resistor සහ නිවැරදි common GND සම්බන්ධතාව',
        },
      },
    ],
  },
  {
    id: 'ml',
    label: { en: 'ML Pipeline', si: 'ML Pipeline' },
    title: {
      en: 'Feature Engineering & Evaluation',
      si: 'Feature Engineering සහ ඇගයීම',
    },
    description: {
      en: 'Engineer power_to_lux = power_mW / (lux + 1), split by session_id (GroupShuffleSplit), compare Random Forest vs. XGBoost.',
      si: 'power_to_lux = power_mW / (lux + 1) නිර්මාණය කර, session_id අනුව GroupShuffleSplit මඟින් Random Forest සහ XGBoost සංසන්දනය කරයි.',
    },
    items: [
      {
        key: 'power_to_lux',
        role: {
          en: 'power_mW / (lux + 1) physical ratio feature to separate dust from shade',
          si: 'power_mW / (lux + 1) ලක්ෂණය මඟින් dust සහ shade වෙන් කිරීම',
        },
      },
      {
        key: 'GroupShuffleSplit',
        role: {
          en: 'Split strictly by session_id to prevent temporal data leakage',
          si: 'Temporal leakage වළක්වමින් session_id අනුව split කිරීම',
        },
      },
      {
        key: 'RF vs. XGBoost',
        role: {
          en: 'Compare ensemble baselines using macro-F1 and confusion matrix',
          si: 'macro-F1 සහ confusion matrix මඟින් Random Forest vs. XGBoost සංසන්දනය',
        },
      },
    ],
  },
  {
    id: 'limits',
    label: { en: 'Limitations & Next', si: 'Limitations & Next' },
    title: {
      en: 'Limitations & Next Milestones',
      si: 'සීමාවන් සහ ඊළඟ පියවර',
    },
    description: {
      en: 'Add sensor_fault class, SD-card/RTC backup, custom PCB, and outdoor multi-day runs.',
      si: 'sensor_fault වර්ගය, SD-card/RTC backup, custom PCB, සහ outdoor multi-day runs එක් කිරීම.',
    },
    items: [
      {
        key: 'sensor_fault',
        role: {
          en: 'Add explicit sensor_fault class separate from shade and dust',
          si: 'Shade සහ dust වලින් වෙන්ව sensor_fault දෝෂ වර්ගය එක් කිරීම',
        },
      },
      {
        key: 'SD / RTC',
        role: {
          en: 'Local SD-card and RTC backup for standalone outdoor multi-day runs',
          si: 'Outdoor multi-day පරීක්ෂණ සඳහා SD-card/RTC backup',
        },
      },
      {
        key: 'Custom PCB',
        role: {
          en: 'Migrate the 202×92 mm DOT board prototype onto a custom carrier PCB',
          si: '202×92 mm DOT board prototype එක custom PCB එකකට උසස් කිරීම',
        },
      },
    ],
  },
];

export const EVIDENCE_ITEMS: EvidenceItem[] = [
  {
    id: 'wiring-enclosure',
    kind: 'photo',
    kicker: { en: 'Hardware Rig', si: 'දෘඪාංග පද්ධතිය' },
    title: {
      en: 'Wiring & Enclosure Close-Up',
      si: 'Wiring සහ Enclosure ඡායාරූපය',
    },
    summary: {
      en: 'Outdoor solar rig and close-up enclosure checkout covering inline fuse protection, INA219 screw terminals, and 4.7kΩ DS18B20 pull-up wiring.',
      si: 'Inline fuse, INA219 screw terminals, සහ 4.7kΩ pull-up සම්බන්ධතා සහිත ESP32 සංවේදක පද්ධතිය.',
    },
    image: PROFILE.projectImage,
    imageAlt: PROFILE.projectImageAlt,
    actionLabel: { en: 'Inspect wiring', si: 'විස්තර බලන්න' },
    details: {
      en: [
        'Inline 1A fuse on the PV (+) input protecting downstream electronics.',
        'INA219 screw terminals carrying load current off the breadboard.',
        'DS18B20 waterproof probe on GPIO4 with a 4.7kΩ pull-up resistor to 3V3.',
      ],
      si: [
        'PV (+) input මත 1A inline fuse ආරක්ෂාව.',
        'Load current breadboard හරහා නොයවා INA219 screw terminals භාවිතය.',
        'GPIO4 මත 4.7kΩ pull-up (3V3) සහිත DS18B20 probe සම්බන්ධතාව.',
      ],
    },
  },
  {
    id: 'csv-sample',
    kind: 'schema',
    kicker: { en: 'Data Logging', si: 'දත්ත සටහන් කිරීම' },
    title: {
      en: 'Validated CSV Sample (logger.py)',
      si: 'වලංගු කළ CSV ආකෘතිය (logger.py)',
    },
    summary: {
      en: 'Session-tagged 8-column telemetry schema captured into solar_sessions.csv while rejecting truncated serial lines like 317501,3.58,1.',
      si: '317501,3.58,1 වැනි අසම්පූර්ණ පේළි ඉවත් කරමින් solar_sessions.csv වෙත සටහන් කරන තීරු 8 CSV ආකෘතිය.',
    },
    codeBlock: PROFILE.csvHeader,
    actionLabel: { en: 'View validation rules', si: 'නීති බලන්න' },
    details: {
      en: [
        `Expected header: ${PROFILE.csvHeader}`,
        `Rejected partial line example: ${PROFILE.rawPartialSample} (dropped truncated/NaN row)`,
        'Every run is tagged with session_id so splits stay grouped across days.',
      ],
      si: [
        `අපේක්ෂිත header: ${PROFILE.csvHeader}`,
        `ප්‍රතික්ෂේප කරන අසම්පූර්ණ පේළි උදාහරණය: ${PROFILE.rawPartialSample}`,
        'Train/test splits නිවැරදිව තබා ගැනීමට සෑම run එකකටම session_id යොදයි.',
      ],
    },
  },
  {
    id: 'confusion-matrix',
    kind: 'metrics',
    kicker: { en: 'Session Split Evaluation', si: 'ML ඇගයීම' },
    title: {
      en: 'Confusion Matrix (Random Forest vs. XGBoost)',
      si: 'Confusion Matrix (Random Forest vs. XGBoost)',
    },
    summary: {
      en: 'Planned benchmark comparing Random Forest and XGBoost macro-F1 using GroupShuffleSplit by session_id once multi-session outdoor captures finish.',
      si: 'බහු-session එළිමහන් දත්ත සම්පූර්ණ වූ පසු GroupShuffleSplit මඟින් Random Forest සහ XGBoost macro-F1 සංසන්දනය.',
    },
    codeBlock: 'power_to_lux = power_mW / (lux + 1)  |  GroupShuffleSplit',
    actionLabel: { en: 'View evaluation plan', si: 'සැලසුම බලන්න' },
    details: {
      en: [
        'Feature: power_to_lux = power_mW / (lux + 1) normalized against ambient irradiance.',
        'Validation: GroupShuffleSplit grouped strictly by session_id.',
        'Target metrics: macro-F1 score and per-class confusion matrix (Clean / Shade / Dust).',
      ],
      si: [
        'Feature: power_to_lux = power_mW / (lux + 1).',
        'Validation: session_id අනුව GroupShuffleSplit.',
        'Metrics: macro-F1 සහ Clean / Shade / Dust confusion matrix.',
      ],
    },
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'logi-solar-pv',
    title: 'Solar PV System Design and Sizing',
    issuer: 'Living Oracles Global Institute',
    date: 'Dec 2026',
    image: '/src/assets/images/cert_solar_pv_1797682153822.jpg',
    imageAlt: 'Monocrystalline solar photovoltaic panels angled against a twilight sky',
    summary: {
      en: 'PV sizing, temperature corrections, inverter/battery & protection selection, single-line diagrams, and economics.',
      si: 'PV sizing, temperature corrections, inverter/battery සහ protection selection, single-line diagrams, සහ economics.',
    },
    highlights: {
      en: [
        'PV system topologies and load analysis',
        'Array and string sizing with temperature corrections',
        'Inverter, battery, and protection selection',
        'Single-line diagrams and lifecycle economics',
      ],
      si: [
        'PV Array Sizing',
        'Temperature Corrections',
        'Protection සහ SLD',
      ],
    },
  },
  {
    id: 'simplilearn-pcb',
    title: 'PCB Design Course',
    issuer: 'Simplilearn SkillUp',
    date: 'Dec 2026',
    code: '11151833',
    image: '/src/assets/images/cert_pcb_design_1797682156798.jpg',
    imageAlt: 'Close-up macro photograph of a dark navy printed circuit board with gold copper traces',
    summary: {
      en: 'Printed circuit board design fundamentals and engineering workflow.',
      si: 'Printed circuit board design මූලිකාංග සහ ඉංජිනේරු ක්‍රියාවලිය.',
    },
    highlights: {
      en: [
        'Printed circuit board design fundamentals',
        'End-to-end schematic-to-layout workflow',
        'Issued ID: 11151833',
      ],
      si: [
        'Schematic Capture',
        'Board Layout',
        'DFM Basics',
        'Certificate ID: 11151833',
      ],
    },
  },
  {
    id: 'uom-python',
    title: 'Python for Beginners',
    issuer: 'University of Moratuwa (CODL)',
    date: 'Dec 2026',
    code: '4IXs6H8EW5',
    verifyUrl: 'https://open.uom.lk/verify',
    verifyLabel: 'Verify (UOM)',
    image: '/src/assets/images/cert_python_ml_1797682155961.jpg',
    imageAlt: 'Minimal dark laptop on a slate desk displaying geometric blue data curves',
    summary: {
      en: 'CSE programme covering Python fundamentals, control flow, data structures, and scripting.',
      si: 'Python මූලිකාංග, control flow, data structures, සහ scripting ආවරණය වන CSE පාඨමාලාව.',
    },
    highlights: {
      en: [
        'Department of Computer Science & Engineering programme',
        'Core Python syntax, logic, and data handling',
        'Verify online at open.uom.lk/verify (Code: 4IXs6H8EW5)',
      ],
      si: [
        'Python Basics',
        'Control Flow',
        'Data Structures',
        'Verify: open.uom.lk/verify (Code: 4IXs6H8EW5)',
      ],
    },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'hardware',
    title: { en: 'Solar PV & Circuit Hardware', si: 'Solar PV & Circuit Hardware' },
    subtitle: {
      en: 'Photovoltaic systems, PCB workflow, and bench safety',
      si: 'සූර්ය පද්ධති, PCB workflow, සහ විදුලි ආරක්ෂාව',
    },
    summary: {
      en: 'PV topologies, string/protection sizing, PCB design workflow, I2C/1-Wire sensors, multimeter fault isolation, inline fuse & load safety.',
      si: 'PV topologies, string/protection sizing, PCB design workflow, I2C/1-Wire sensors, multimeter fault isolation, inline fuse & load safety.',
    },
    capabilities: [
      {
        name: 'Solar PV Design & Sizing',
        detail: {
          en: 'PV topologies, string/protection sizing, single-line diagrams',
          si: 'PV topologies, string/protection sizing, single-line diagrams',
        },
      },
      {
        name: 'PCB Design Workflow',
        detail: {
          en: 'Schematic fundamentals and board layout practices',
          si: 'Schematic fundamentals සහ board layout practices',
        },
      },
      {
        name: 'I2C / 1-Wire Sensors',
        detail: {
          en: 'INA219 (32V/1A), BH1750 (MTreg), DS18B20 (GPIO4, 4.7kΩ pull-up)',
          si: 'INA219 (32V/1A), BH1750 (MTreg), DS18B20 (GPIO4, 4.7kΩ pull-up)',
        },
      },
      {
        name: 'Bench Debugging & Safety',
        detail: {
          en: 'Multimeter fault isolation, inline 1A fuse, screw terminals',
          si: 'Multimeter fault isolation, inline 1A fuse, screw terminals',
        },
      },
    ],
  },
  {
    id: 'software',
    title: { en: 'Data & Machine Learning', si: 'Data & Machine Learning' },
    subtitle: {
      en: 'ESP32 telemetry logging and group-based evaluation',
      si: 'ESP32 telemetry logging සහ group-based evaluation',
    },
    summary: {
      en: 'Arduino/ESP32 firmware, Python serial logging (pyserial, pandas), power_to_lux feature engineering, scikit-learn / xgboost, session-grouped validation.',
      si: 'Arduino/ESP32 firmware, Python serial logging (pyserial, pandas), power_to_lux feature engineering, scikit-learn / xgboost, session-grouped validation.',
    },
    capabilities: [
      {
        name: 'ESP32 / Arduino Firmware',
        detail: {
          en: 'Multi-sensor sampling and structured serial telemetry output',
          si: 'Multi-sensor sampling සහ structured serial telemetry output',
        },
      },
      {
        name: 'Python (pyserial, pandas)',
        detail: {
          en: 'Validated CSV capture filtering partial lines like 317501,3.58,1',
          si: '317501,3.58,1 වැනි අසම්පූර්ණ පේළි පෙරහන් කරන CSV logging',
        },
      },
      {
        name: 'power_to_lux Features',
        detail: {
          en: 'Engineered ratio: power_mW / (lux + 1) across sunlit runs',
          si: 'power_mW / (lux + 1) අනුපාතය භාවිතයෙන් feature engineering',
        },
      },
      {
        name: 'scikit-learn & XGBoost',
        detail: {
          en: 'GroupShuffleSplit by session_id, macro-F1 & confusion matrix',
          si: 'session_id අනුව GroupShuffleSplit, macro-F1 & confusion matrix',
        },
      },
    ],
  },
];

export interface SkillCardItem {
  id: string;
  category: 'hardware' | 'software' | 'media';
  title: string;
  badge: string;
  accentClass: string;
  description: Record<Language, string>;
  codeToken?: string;
  items: string[];
}

export const SKILL_CARDS: SkillCardItem[] = [
  {
    id: 'python',
    category: 'software',
    title: 'Python',
    badge: 'Data & ML',
    accentClass: 'border-t-[#38bdf8]',
    description: {
      en: 'Serial logs, CSV prep, ML evaluation.',
      si: 'Serial logs, CSV prep, ML ඇගයීම.',
    },
    items: ['pyserial', 'pandas', 'XGBoost'],
  },
  {
    id: 'pcb-design',
    category: 'hardware',
    title: 'PCB Design',
    badge: 'Hardware',
    accentClass: 'border-t-[#f59e0b]',
    description: {
      en: 'Schematics, DOT board & board layout.',
      si: 'Schematics, DOT board සහ board layout.',
    },
    items: ['Schematics', 'Layout', 'DFM'],
  },
  {
    id: 'photoshop',
    category: 'media',
    title: 'Adobe Photoshop',
    badge: 'Visual',
    accentClass: 'border-t-[#ec4899]',
    description: {
      en: 'Callouts, labels, clean asset exports.',
      si: 'Callouts, labels, පැහැදිලි asset exports.',
    },
    items: ['Retouch', 'Labels', 'UI Assets'],
  },
  {
    id: 'video-editing',
    category: 'media',
    title: 'Video Editing',
    badge: 'Post',
    accentClass: 'border-t-[#a855f7]',
    description: {
      en: 'Cuts, pacing, captions, demo reels.',
      si: 'Cuts, pacing, captions, demo reels.',
    },
    items: ['Timeline', 'Captions', 'Reels'],
  },
  {
    id: 'videography',
    category: 'media',
    title: 'Videography',
    badge: 'Capture',
    accentClass: 'border-t-[#10b981]',
    description: {
      en: 'Lab framing, lighting, bench B-roll.',
      si: 'Lab framing, lighting, bench B-roll.',
    },
    items: ['Framing', 'Lighting', 'B-Roll'],
  },
  {
    id: 'solar-hardware',
    category: 'hardware',
    title: 'Solar PV & Circuits',
    badge: 'Core',
    accentClass: 'border-t-[#eab308]',
    description: {
      en: 'Sizing, protection, analog & ESP32 rigs.',
      si: 'Sizing, protection, analog සහ ESP32 rigs.',
    },
    items: ['ESP32', 'INA219', 'PMMC'],
  },
];

