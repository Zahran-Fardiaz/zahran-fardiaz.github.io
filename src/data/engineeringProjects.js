import ruralLinkThumb from '../../imgs/FireShot Capture 097 - RuralLink_ Adaptive Uplink Coverage Simulator (700 _ 900 _ 1800 MHz)_ - rural-uplink.vercel.app.png';

export const DISCIPLINES = [
  {
    id: 'engineering',
    label: 'Engineering',
    count: 3,
    summary:
      'Wireless channel simulation, closed-loop autonomous robotics, and embedded RS-232 / edge IoT hardware engineering.',
    status: 'live',
  },
  {
    id: 'ml-programming',
    label: 'ML & Programming',
    count: 0,
    summary:
      'Leakage-free tabular modeling, SHAP explainability, behavioral segmentation, and FastAPI microservices.',
    status: 'upcoming',
  },
  {
    id: 'design',
    label: 'Design',
    count: 0,
    summary:
      'Brand guidelines, visual identity systems, editorial layouts, and multi-channel content architecture.',
    status: 'upcoming',
  },
];

export const ENGINEERING_PROJECTS = [
  {
    slug: 'rurallink',
    discipline: 'engineering',
    title: 'RuralLink: Adaptive Uplink Coverage Simulator',
    shortTitle: 'RuralLink Uplink Simulator',
    domain: 'Wireless Communications',
    period: 'Nov 2026 – Dec 2026',
    year: '2026',
    status: 'Shipped',
    role: 'Wireless Systems & Simulation Engineer',
    context: 'Dept. of Electrical Engineering Unpad · 700 / 900 / 1800 MHz',
    githubUrl: 'https://github.com/Legorvey/rural-link',
    liveUrl: 'https://rural-uplink.vercel.app',
    thumbnail: ruralLinkThumb,
    thumbnailAlt:
      'RuralLink Adaptive Uplink Coverage Simulator dashboard showing 700/900/1800 MHz SNR plots, 16-QAM constellation diagrams, and 2D zone coverage maps',
    tagline:
      'Monte Carlo UE–BTS uplink simulation engine & zero-backend web simulator across 700, 900, and 1800 MHz—cutting 2 km NLOS outage probability from 38.9% down to 5.7%.',
    thesis:
      'Rural and 3T cellular networks fail first on the uplink—where limited 23 dBm handset power meets severe NLOS shadowing and Rayleigh fading. RuralLink models five modulation and Resource Block adaptation strategies across 700, 900, and 1800 MHz to prove how joint link adaptation rescues edge-of-cell reliability without extra spectrum.',
    telemetryTag: '700/900/1800 MHz · 38.9% → 5.7% Outage',
    tags: [
      'Python 3.12',
      'Monte Carlo',
      '700/900/1800 MHz',
      'Rayleigh Fading',
      'pytest',
      'Vercel',
    ],
    visualType: 'rurallink',
    metrics: [
      { value: '5.7%', label: '900 MHz 2 km NLOS Outage', note: 'Down from 38.9% baseline' },
      { value: '12.0%', label: '1800 MHz 2 km NLOS Outage', note: 'Down from 57.8% baseline' },
      { value: '5', label: 'Adaptation Strategies', note: 'S0–S3 Modulation & RB policies' },
    ],
    specs: [
      { label: 'Frequency Bands', value: '700 MHz, 900 MHz & 1800 MHz Uplink' },
      { label: 'Propagation Model', value: 'Close-In (CI) Rural LOS/NLOS (Park 2023) + Rayleigh' },
      { label: 'Resource Allocation', value: '1 to 25 RB (up to 4.50 MHz) · BPSK to 64-QAM' },
      { label: 'Core Engine', value: 'Python 3.12, Monte Carlo Simulation, pytest' },
      { label: 'Web Simulator', value: 'Static HTML/CSS/JS on Vercel · CSV & PNG Export' },
    ],
    sections: [
      {
        heading: 'Channel Modeling & Monte Carlo Engine',
        paragraphs: [
          'Built a reproducible Python 3.12 simulation engine verified with pytest to evaluate UE-to-BTS uplink budgets across rural and 3T terrain profiles at 700, 900, and 1800 MHz. Each run models Close-In (CI) Rural LOS/NLOS path loss (n = 2.56, σ = 11.40 dB) with configurable shadow-fading margins (Median 0 dB vs. 95% margin) and stochastic Rayleigh fading.',
          'Rather than relying on static link-margin spreadsheets, Monte Carlo sweeps capture tail outage distributions out to 12 km cell radii, exposing exactly where fixed modulation schemes collapse under rural shadowing.',
        ],
      },
      {
        heading: 'Joint Modulation & Resource Block Adaptation (S0–S3)',
        paragraphs: [
          'Implemented and benchmarked five adaptive modulation and Resource Block (1–25 RB) allocation strategies—concentrating 23 dBm UE transmit power into narrower active bandwidths and stepping modulation cleanly from 64-QAM down through 16-QAM, QPSK, and BPSK as instantaneous SNR drops.',
          'Across 2 km NLOS trials, joint adaptation drove uplink outage probability down from 38.9% to 5.7% at 900 MHz and from 57.8% to 12.0% at 1800 MHz, demonstrating measurable rural coverage extension without additional tower hardware.',
        ],
      },
      {
        heading: 'Zero-Backend Interactive Web Simulator',
        paragraphs: [
          'Shipped a zero-backend interactive simulator deployed on Vercel (rural-uplink.vercel.app) with real-time carrier, RB count, UE power, and distance controls alongside a 127-entry equations & methodology reference.',
          'Engineers can compare 700 / 900 / 1800 MHz SNR-versus-distance curves, live I/Q constellation scatter plots, and 2D 12 km zone coverage maps side by side—then export CSV tables and high-resolution PNG figures directly in the browser.',
        ],
      },
    ],
  },
  {
    slug: 'vex-u-robotics',
    discipline: 'engineering',
    title: 'VEX U Autonomous Robotics Platform',
    shortTitle: 'VEX U Autonomous Robotics',
    domain: 'Autonomous Robotics & CAD',
    period: 'Aug 2026 – Present',
    year: '2026',
    status: 'Skills Champion',
    role: 'Robot Designer & Autonomous Programmer',
    context: 'VEX U Universitas Padjadjaran · Blended Scrimmage Indonesia 2026/2027',
    tagline:
      'Fusion 360 3D CAD chassis, intake, and lift architecture paired with closed-loop PID autonomy in VEXcode Python and HIL diagnostics.',
    thesis:
      'Competition autonomy breaks down in the gap between idealized CAD and real carpet friction. By co-designing a rigid low-center-of-gravity Fusion 360 chassis alongside closed-loop PID motion routines and hardware-in-the-loop diagnostics, the platform turns repeatable mechanical tolerances into championship autonomous runs.',
    telemetryTag: 'Closed-Loop PID · Skills Champion 2026/2027',
    tags: ['Autodesk Fusion 360', 'VEXcode Python', 'Closed-Loop PID', 'HIL Testing', 'Kinematics'],
    visualType: 'vex-u',
    metrics: [
      { value: '1st', label: 'Skills Champion', note: 'VEX U Blended Scrimmage ID 26/27' },
      { value: 'PID', label: 'Closed-Loop Control', note: 'Heading & linear stabilization' },
      { value: 'HIL', label: 'Lab Diagnostics', note: 'Friction & sensor latency tuning' },
    ],
    specs: [
      { label: 'Mechanical CAD', value: 'Autodesk Fusion 360 (Chassis, Intake, Lift)' },
      { label: 'Control Firmware', value: 'VEXcode Python — Closed-Loop PID' },
      { label: 'Verification', value: 'Hardware-in-the-Loop (HIL) Bench & Field Tests' },
      { label: 'Recognition', value: 'Skills Champion, VEX U Indonesia 2026/2027' },
    ],
    sections: [
      {
        heading: 'Structural 3D CAD Under Dimensional Constraints',
        paragraphs: [
          'Modeled the full drivetrain chassis, active intake geometry, and multi-stage lift assemblies in Autodesk Fusion 360. Every gusset, bearing flat, and shaft alignment was iterated digitally to maximize torsional stiffness while staying cleanly inside VEX U sizing limits.',
          'Designing assemblies parametrically allowed rapid clearance checks between moving intake rollers, lift linkages, and battery placement before cutting stock.',
        ],
      },
      {
        heading: 'Closed-Loop PID Autonomous Navigation',
        paragraphs: [
          'Authored modular closed-loop Proportional-Integral-Derivative (PID) control routines in VEXcode Python governing linear drive translation and inertial heading lock. Integral anti-windup and derivative damping prevent overshoot during high-speed turns and object handoffs.',
          'Separating trajectory primitives from gain tables enabled quick field recalibration across varying tile friction and battery charge states.',
        ],
      },
      {
        heading: 'Hardware-in-the-Loop (HIL) Diagnostics',
        paragraphs: [
          'Ran structured hardware-in-the-loop test cycles logging motor current, encoder drift, and IMU polling latency. Telemetry exposed localized drivetrain friction and sensor read jitter, guiding mechanical shimming and loop-timing refinements that culminated in winning Skills Champion at the VEX U Robotics Blended Scrimmage Indonesia 2026/2027.',
        ],
      },
    ],
  },
  {
    slug: 'rs232-iot-telemetry',
    discipline: 'engineering',
    title: 'MAX3232EIDR RS-232 Telemetry Interface & Edge IoT',
    shortTitle: 'RS-232 Telemetry & Edge IoT',
    domain: 'Embedded Hardware & IoT',
    period: 'Dec 2026 – Present',
    year: '2026',
    status: 'Ongoing',
    role: 'Solutions Engineering Intern & Hardware Designer',
    context: 'PT INTI (Persero) · Industrial Edge Telemetry',
    tagline:
      'Low-voltage +3.3V-to-RS-232 transceiver schematic around MAX3232EIDR bridging legacy serial field instruments to modern edge IoT telemetry.',
    thesis:
      'Telecommunications and industrial field sites still rely on rugged RS-232 serial equipment operating far outside 3.3V microcontroller logic levels. This hardware interface uses a charge-pump MAX3232EIDR transceiver with dedicated decoupling and 3-pin field termination to connect legacy serial telemetry cleanly into modern edge IoT nodes.',
    telemetryTag: 'MAX3232EIDR · +3V3_DIG ↔ RS-232',
    tags: ['MAX3232EIDR', 'RS-232', 'Schematic Design', 'Edge IoT', '+3.3V Logic', 'Charge Pump'],
    visualType: 'max3232',
    metrics: [
      { value: '+3.3V', label: 'Logic Rail (+3V3_DIG)', note: 'Direct MCU UART compatibility' },
      { value: '5×100nF', label: '50V Capacitor Network', note: 'C71, C72, C76, C77 & C79' },
      { value: '3-Pin', label: 'Field Terminal (J4)', note: 'DOUT1, RIN1 & GND screw block' },
    ],
    specs: [
      { label: 'Transceiver IC', value: 'U11 — MAX3232EIDR (Dual RS-232 Line Driver)' },
      { label: 'Field Connector', value: 'J4 — 691102710003 3-Pin Screw Terminal' },
      { label: 'Charge Pump & Bypass', value: 'C71, C72, C76, C77, C79 (100 nF 50 V)' },
      { label: 'Host Interface', value: 'RS232_TX (DIN1) / RS232_RX (ROUT1) at +3V3_DIG' },
    ],
    sections: [
      {
        heading: 'Dual-Rail Charge-Pump Level Shifting',
        paragraphs: [
          'Designed around the U11 MAX3232EIDR transceiver powered directly from the +3V3_DIG logic rail (pin 16) with local 100 nF 50 V decoupling (C79). Internal charge-pump stages driven by C71 (C1+/C1-) and C72 (C2+/C2-) generate bipolar V+ and V- rails stabilized via C76 and C77 to ground.',
          'This eliminates the need for external dual ±12 V supplies while maintaining full RS-232 signal swing immunity across noisy industrial cables.',
        ],
      },
      {
        heading: 'Channel Allocation, Unused Pin Termination & Field I/O',
        paragraphs: [
          'Channel 1 carries active full-duplex telemetry: MCU UART transmit enters DIN1 (pin 11) and exits DOUT1 (pin 14) to terminal J4 pin 1, while incoming field traffic enters J4 pin 2 into RIN1 (pin 13) and emerges at ROUT1 (pin 12) as RS232_RX.',
          'Unused driver input DIN2 (pin 10) is deliberately tied to GND to prevent floating CMOS oscillation, while unused outputs/inputs (ROUT2, DOUT2, RIN2) are explicitly flagged as No Connect alongside a dedicated ground reference on J4 pin 3.',
        ],
      },
      {
        heading: 'Edge Telemetry Integration at PT INTI',
        paragraphs: [
          'Part of ongoing Solutions Engineering work at PT Industri Telekomunikasi Indonesia (Persero), bridging hardware-level serial interfaces with edge IoT telemetry acquisition and field deployment workflows for telecommunications infrastructure.',
        ],
      },
    ],
  },
];

export function getEngineeringProject(slug) {
  return ENGINEERING_PROJECTS.find((p) => p.slug === slug) || null;
}
