import { Language } from './portfolio';

export type ProjectCategory =
  | 'ALL'
  | 'EMBEDDED_IOT'
  | 'POWER_ELECTRONICS'
  | 'PCB_HARDWARE'
  | 'SOFTWARE_TOOLS';

export type ProjectStatus = 'Completed' | 'In Progress' | 'Bench Test';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'ALL'>;
  status: ProjectStatus;
  featured?: boolean;
  image: string;
  imageAlt: string;
  summary: Record<Language, string>;
  outcome: Record<Language, string>;
  stack: string[];
  lessonsLearned: Record<Language, string>;
  repoUrl?: string;
  demoAnchor?: string;
}

export interface BuildLogItem {
  id: string;
  date: string;
  project: string;
  note: Record<Language, string>;
  tag: string;
}

export const SKILL_GROUPS = [
  {
    group: 'Power & Sensing',
    skills: ['INA219', 'BH1750', 'DS18B20', 'Buck Converters', 'Load Testing'],
  },
  {
    group: 'MCU & Firmware',
    skills: ['ESP32', 'Arduino / C++', 'I2C / 1-Wire', 'Serial Telemetry'],
  },
  {
    group: 'PCB & Layout',
    skills: ['202×92 mm DOT board', 'KiCad', 'Screw Terminals', 'Inline Protection'],
  },
  {
    group: 'Data & Web UI',
    skills: ['Python', 'CSV Pipelines', 'React', 'TypeScript', 'Tailwind CSS'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'solar-fault-rig',
    title: 'Sensor-Based Solar Panel Fault Detection System',
    category: 'EMBEDDED_IOT',
    status: 'In Progress',
    featured: true,
    image: '/assets/aistudio/Solar_Panel_Fault_Detection_Demo_8a808875.png',
    imageAlt: 'Outdoor solar panel fault detection rig with ESP32 enclosure and multimeter',
    summary: {
      en: 'ESP32 telemetry and fault classification rig combining V/I/P sensing, lux, temperature, and load testing.',
      si: 'V/I/P sensing, lux, temperature, සහ load testing සමඟ ESP32 telemetry හා fault detection rig.',
    },
    outcome: {
      en: 'Streams labeled CSV frames across Normal, Shading, Open-Circuit, and Short-Circuit states.',
      si: 'Normal, Shading, Open-Circuit, Short-Circuit තත්ත්ව සඳහා labeled CSV telemetry.',
    },
    stack: ['ESP32', 'INA219', 'BH1750', 'DS18B20', 'Python'],
    lessonsLearned: {
      en: 'Shared I2C bus pull-ups and inline fusing prevented brownouts during load switching.',
      si: 'Load switching වලදී I2C stability සහ inline fuse protection වලින් brownouts අඩු වුණා.',
    },
    demoAnchor: '#telemetry',
  },
  {
    id: 'dot-board-power-bus',
    title: '202×92 mm DOT board & 10W 33ΩJ Load Bench',
    category: 'PCB_HARDWARE',
    status: 'Completed',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_6.26.12_PM_7f66e7d4.jpeg',
    imageAlt: '202x92 mm DOT board layout with buck converter and fuse',
    summary: {
      en: 'Modular bench harness grouping screw terminals, buck regulation, shunt sensing, and chassis load.',
      si: 'Screw terminals, buck regulation, shunt sensing, සහ load resistor එකතු කළ bench harness.',
    },
    outcome: {
      en: 'Repeatable bench validation without rewiring jumper nests between tests.',
      si: 'Test අතර jumper wires ගලවන්නේ නැතිව repeatable bench validation.',
    },
    stack: ['202×92 mm DOT board', 'Buck Converters', 'Load Testing', 'Inline Protection'],
    lessonsLearned: {
      en: 'Labeling terminal blocks and separating high-current returns cut debug time in half.',
      si: 'Terminal labels සහ high-current return paths වෙන් කිරීමෙන් debug කාලය අඩු වුණා.',
    },
    demoAnchor: '#architecture',
  },
  {
    id: 'serial-csv-logger',
    title: 'Serial-to-CSV Telemetry & Fault Filter Utility',
    category: 'SOFTWARE_TOOLS',
    status: 'Bench Test',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_6.26.10_PM_56d8c745.jpeg',
    imageAlt: 'Laptop showing Arduino IDE serial telemetry beside PV hardware',
    summary: {
      en: 'Lightweight logging workflow capturing timestamped electrical and environmental samples.',
      si: 'Timestamp සහිත electrical/environmental samples log කරන workflow.',
    },
    outcome: {
      en: 'Standardized session_id,ms,voltage_V,current_mA,power_mW,lux,temp_C,label exports.',
      si: 'Standard CSV schema එකෙන් dataset export කිරීම.',
    },
    stack: ['Python', 'CSV Pipelines', 'Serial Telemetry'],
    lessonsLearned: {
      en: 'Session IDs and millisecond offsets make post-run shading alignment much cleaner.',
      si: 'Session ID සහ ms timestamps නිසා shading alignment ලේසි වුණා.',
    },
  },
  {
    id: 'buck-thermal-study',
    title: 'Buck Stage Thermal & Bus Ripple Check',
    category: 'POWER_ELECTRONICS',
    status: 'Bench Test',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_6.26.01_PM_c017222a.jpeg',
    imageAlt: 'Angled close-up of buck converter and wiring harness',
    summary: {
      en: 'Bench verification of step-down conversion under varying PV input and resistive loading.',
      si: 'වෙනස් PV input සහ load යටතේ step-down converter stability පරීක්ෂාව.',
    },
    outcome: {
      en: 'Documented lead dress and enclosure airflow constraints before outdoor runs.',
      si: 'Outdoor runs වලට කලින් lead dress සහ airflow සීමා හඳුනා ගැනීම.',
    },
    stack: ['Buck Converters', 'Screw Terminals', 'Load Testing'],
    lessonsLearned: {
      en: 'Shortening sense leads near the R100 shunt reduced noise spikes on low-current reads.',
      si: 'R100 shunt අසල sense leads කෙටි කිරීමෙන් low-current noise අඩු වුණා.',
    },
  },
];

export const BUILD_LOGS: BuildLogItem[] = [
  {
    id: 'log-1',
    date: 'Dec 2026',
    project: 'Solar Fault Rig',
    tag: 'Firmware',
    note: {
      en: 'Added CSV export + fault-label filtering to inspect shading vs. open-circuit drops.',
      si: 'Shading සහ open-circuit drops වෙන් කර බලන්න CSV export හා filter එකතු කළා.',
    },
  },
  {
    id: 'log-2',
    date: 'Dec 2026',
    project: 'Portfolio UI',
    tag: 'Interface',
    note: {
      en: 'Shifted from single-project hero to multi-project archive, skill highlighting, and case study drawer.',
      si: 'Single-project hero එකෙන් multi-project archive, skill highlight, සහ drawer වෙත මාරු කළා.',
    },
  },
];
