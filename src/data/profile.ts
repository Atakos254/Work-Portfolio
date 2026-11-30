export interface ProfileData {
  name: string;
  professionalTitle: string;
  tagline: string;
  summary: string;
  contact: {
    email: string;
    phone: string;
    location: string;
    github?: string;
    linkedin?: string;
  };
  registrations: {
    ebkRegistration: string;
    iekMembership: string;
    epraLicense?: string;
  };
  education: {
    degree: string;
    institution: string;
    certifications: string[];
  };
  metrics: {
    totalSolarCapacityMWp: string;
    totalBatteryStorageKWh: string;
    commercialSitesCompleted: number;
    iotGatewaysDeployed: string;
  };
}

export const profileData: ProfileData = {
  name: 'Emmanuel Atakos',
  professionalTitle: 'Electrical & Electronics Engineer | Solar PV & Energy Storage Specialist',
  tagline: 'Bridging Megawatt-Scale Clean Power Systems with IoT Telemetry & Industrial Automation',
  summary:
    'Electrical and Electronics Engineer with hands-on experience in electrical installation, maintenance, troubleshooting, and energy monitoring across industrial, commercial, and renewable energy systems. Skilled in High Voltage & low-voltage systems, control panels, wiring, fault diagnosis, preventive maintenance, testing, commissioning support, and technical reporting. Experienced in solar PV design, installation, monitoring, maintenance, IoT gateways and field operations. Currently pursuing Project Management Professional (PMP) certification to strengthen expertise in project planning and management.',
  contact: {
    email: 'emmanuelatakos@gmail.com',
    phone: '+254 795 628 615',
    location: 'Nairobi, Kenya',
    linkedin: 'https://linkedin.com/in/emmanuel-atakos',
    github: 'https://github.com/Atakos254',
  },
  registrations: {
    ebkRegistration: 'Graduate Engineer (B25236) — Engineers Board of Kenya (EBK)',
    iekMembership: 'Graduate Engineer — Institution of Engineers of Kenya (IEK)',
    epraLicense: 'Solar PV T3 License — Energy & Petroleum Regulatory Authority (EPRA)',
  },
  education: {
    degree: 'B.Sc. Electrical & Electronics Engineering — JKUAT (2017 – 2022)',
    institution: 'Jomo Kenyatta University of Agriculture & Technology',
    certifications: [
      'Project Management Professional (PMP) Candidate — PMI (2026 – 2027)',
      'Data Science — ALX Africa (2025 – 2026)',
      'Kenya Certificate of Secondary Education — Kakamega School (2013 – 2016)',
    ],
  },
  metrics: {
    totalSolarCapacityMWp: '1.7+ MWp',
    totalBatteryStorageKWh: '800+ kWh',
    commercialSitesCompleted: 9,
    iotGatewaysDeployed: '50+',
  },
};
