import { Drone, Milestone } from './types';

export const DRONE_CATALOG: Drone[] = [
  {
    id: 'x1-interceptor',
    name: 'X-1 Interceptor',
    serial: 'SERIAL: PX1-990',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADug8JUBf2gcLgJwZePcGFc5IcVEkigfGC3NNfj4MPkthyLxqFiRdSr3M6hMscM1xZhRqIR2oLV2IJ9Kr2VeLe5o1pinnggJPqhrA6QnMP5-MaeN_hw60BLFEiz4hhcU_8krIe3MbO5Hj6JhVeslZE_ZU7n7RMS_KF3e7gK8i7tO5Yp5RdQcxsZwwa1hlTpAESgAotzaVr2WZvp0yIFhgW06LEVV-74524B8rJN3EIhSJFT--2c6Sc70Ajw6KTEzVyPtmwdxVWw04',
    maxFlightTime: '420 MIN',
    payload: '12.5 KG',
    customStats: [
      { label: 'CRUISE SPEED', value: 'Mach 0.82' },
      { label: 'ALTITUDE LIMIT', value: '45,000 FT' },
      { label: 'OPERATIONAL RANGE', value: '1,400 KM' }
    ],
    actionText: 'Initialize Deployment',
    category: 'Supersonic Surveillance',
    iconName: 'plane',
    description: 'High-speed interception and high-altitude surveillance asset. Engineered for immediate containment of anomalous airspace triggers and swift sensor sweep.',
    speed: '980 km/h',
    range: '2,800 km'
  },
  {
    id: 'carrier-7-cargo',
    name: 'Carrier-7 Cargo',
    serial: 'SERIAL: PC7-552',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_Y8Z2pUTYdxGs6IOqzzS-S_n2hL1rVb8oVMLJxEdaoxxQqfKExxSSwyi81w9ZM7vmdgvaEZVQqQ-8gThXGvKeD6QqWU-QPgOjCiITJiar64U9zCcAexPY3J56G35UkCJ-WNN1SMZqlTV6SY7m835EzZieUDoLcmbpPCWCnOvIVzVaPKlFusx0IBXoljrqj1iPPyK2-XS8ZqAHYu-ARX0N_mDHpk4lU6WYaxvLIloxvOJmgfDwZzULSIVRo6s_z8nRXYbp9Z5plwM',
    maxFlightTime: '120 MIN',
    payload: '250.0 KG',
    customStats: [
      { label: 'CARGO ROTOR TYPE', value: 'Hex-Stator Array' },
      { label: 'SURFACE COVERAGE', value: 'Global OS Core v4' },
      { label: 'MAX THRUST RATIO', value: '2.4G at gross weight' }
    ],
    actionText: 'Initiate Logistics',
    category: 'Heavy-Lift Logistics Carrier',
    iconName: 'box',
    description: 'Autonomous cargo logistical transporter, designed with multi-rotor failsafes and precision-magnetic payload decoupling systems.',
    speed: '120 km/h',
    range: '400 km'
  },
  {
    id: 'scout-v-stealth',
    name: 'Scout-V Stealth',
    serial: 'SERIAL: PS5-104',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBeoVx2avSrTHUq-uRUtfPGskbGMn3n39GRdNICjwd5fbjJIsOJkrfKa5LOs3wGpT04kllDfOgycQAEhbsXxVGoI6fY_Gc2vkYkhwu5Mn096jE_RWtVsMfTbeW0AbHqg8rfn-1_75cL-M-VVoeMbEN1RXPfV42XnTC-I2ndQvTWHKhKP5Vk-n0RGDso0E_Xel-QbH_cpvqradc63eFv3WiRMfAMJj_OyaLNVPR0R2QKDHcQMyiyfwyKi1fXPIKPyknhHN-itm_aK9Q',
    maxFlightTime: '640 MIN',
    payload: '0.8 KG',
    customStats: [
      { label: 'RADAR SIGNATURE', value: '< 0.0001 m²' },
      { label: 'PROPULSION TYPE', value: 'Electrohydrodynamic' },
      { label: 'SENSOR FREQUENCY', value: '380 GHz Quantum LIDAR' }
    ],
    actionText: 'Launch Recon',
    category: 'Invisible Ultra-Long Endurance Recon',
    iconName: 'eye-off',
    description: 'Extreme endurance reconnaissance drone. Operates with ionic thrust propulsion, reflecting zero thermal footprint and highly reduced sound emissions.',
    speed: '85 km/h',
    range: '1,800 km'
  }
];

export const ROADMAP_MILESTONES: Milestone[] = [
  {
    id: 'vanguard',
    quarter: 'Q3 2024',
    title: 'PROJECT VANGUARD',
    description: 'Deployment of swarm-intelligence protocols for synchronized 500-unit fleet logistics, enabling real-time decentralized flight paths.',
    status: 'completed',
    colorTheme: 'cyan',
    deliverables: [
      'Multi-node swarm telemetry linkups (sub-1ms execution)',
      'Autonomous collision prevention algorithm (dynamic vector mapping)',
      'Subsystem anchoring with ground telemetry modules'
    ]
  },
  {
    id: 'propulsion',
    quarter: 'Q1 2025',
    title: 'HYPER-ION DRIVE',
    description: 'Transition to solid-state ionic propulsion systems for silent, zero-emission high-altitude hovering operations.',
    status: 'active',
    colorTheme: 'purple',
    deliverables: [
      'High-voltage plasma field emission bypass testing',
      'Solid-state dielectric charging matrices',
      'Aero-acoustic signature reduction below ambient noise levels'
    ]
  },
  {
    id: 'galactic-mesh',
    quarter: 'Q4 2025',
    title: 'ORBITAL GRID TRANSCEIVER',
    description: 'Direct low-earth orbit (LEO) satellite communications integration with fallbacks to tactical mesh networking for global coverage.',
    status: 'upcoming',
    colorTheme: 'cyan',
    deliverables: [
      'Cryptographic hardware hardware anchors',
      'Atmospheric signal degradation compensation v3',
      'Dynamic cell tower triangulation failovers'
    ]
  }
];
