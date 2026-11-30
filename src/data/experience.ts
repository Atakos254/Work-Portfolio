export type EmploymentType = 'Full-Time' | 'Contract' | 'Internship' | 'Attachment';

export interface WorkExperience {
  period: string;
  role: string;
  company: string;
  location: string;
  type: EmploymentType;
  bullets: string[];
}

export const workExperience: WorkExperience[] = [
  {
    period: '2026/06 – Present',
    role: 'Solar PV Engineer',
    company: 'Voltifix New Energy SEZ Ltd',
    location: 'Nairobi, Kenya',
    type: 'Full-Time',
    bullets: [
      'Execute end-to-end solar PV system design, sizing, Bills of Quantities (BOQ) preparation, installation, testing, and commissioning, encompassing module array layout, inverter configuration, DC/AC cabling, and protection device coordination.',
      'Install, commission, configure, and troubleshoot AC and DC electric vehicle (EV) charging stations in strict compliance with electrical codes and manufacturer specifications.',
      'Conduct comprehensive site inspections and system performance assessments to verify compliance with engineering specifications and occupational safety standards.',
      'Author technical documentation, installation records, and formal commissioning reports while coordinating with engineering teams, suppliers, and site technicians to maintain project schedules.',
    ],
  },
  {
    period: '2024/10 – 2026/05',
    role: 'Lead Electrical & Automation Engineer',
    company: 'Digital Qatalyst',
    location: 'Nairobi / Dubai',
    type: 'Full-Time',
    bullets: [
      'Led automation product development, aligning technical solutions with operational and business needs.',
      'Applied Agile project management practices to coordinate delivery, improve workflows, and support cross-functional execution.',
      'Supported deployment, commissioning, and monitoring of energy systems using smart meters and IoT gateways for real-time electrical consumption tracking.',
      'Troubleshot electrical and energy system faults to improve reliability, equipment performance, and operational uptime.',
      'Analysed power and energy consumption data to support fault detection, load behaviour assessment, preventive maintenance, and energy optimisation.',
      'Prepared technical reports, dashboards, and system performance documentation to support operational and engineering decisions.',
    ],
  },
  {
    period: '2023/01 – 2023/12',
    role: 'Intern Electrical Engineer',
    company: 'Brent Networks',
    location: 'Nairobi, Kenya',
    type: 'Internship',
    bullets: [
      'Supported electrical installation, maintenance, and fault-finding activities across operational systems.',
      'Assisted with preventive maintenance inspections to identify defects, reduce downtime, and support reliable operations.',
      'Provided solar and renewable energy system support, including monitoring, basic troubleshooting, and performance improvement.',
      'Conducted electrical testing, documented maintenance observations, and followed safety procedures during field activities and inspections.',
    ],
  },
  {
    period: '2021/01 – 2021/03',
    role: 'Attachee - Electrical Design',
    company: 'Magnum Electrical Technology',
    location: 'Nairobi, Kenya',
    type: 'Attachment',
    bullets: [
      'Assisted with electrical wiring, lighting, and control system installations in commercial environments, using wiring diagrams to support accurate system layouts.',
      'Supported circuit efficiency improvements, energy-saving adjustments, and compliance with electrical safety requirements and site procedures.',
    ],
  },
  {
    period: '2020/01 – 2020/03',
    role: 'Attachee - Electrical Installations',
    company: 'Magnum Electrical Technology',
    location: 'Nairobi, Kenya',
    type: 'Attachment',
    bullets: [
      'Provided hands-on support during installation of electrical wiring, lighting systems, and control panels.',
      'Identified circuit adjustments that improved system efficiency.',
    ],
  },
  {
    period: '2019/09 – 2019/10',
    role: 'Attachee - Engineering Operations',
    company: 'Rivatex East Africa Limited',
    location: 'Eldoret, Kenya',
    type: 'Attachment',
    bullets: [
      'Supported electrical maintenance technicians in industrial plant operations, assisting with maintenance activities, equipment checks, and safety compliance.',
      'Prepared electrical schematic and panel layout support drawings using AutoCAD.',
    ],
  },
];
