export const clinic = {
  name: 'Saraaswathy Physiotherapy Clinic',
  shortName: 'Saraaswathy',
  tamilName: 'சரஸ்வதி பிசியோதெரபி கிளினிக்',
  tagline: 'Physiotherapy Clinic',
  description:
    'Personalized physiotherapy care in Adambakkam, Chennai, led by Dr. P. Sakthivel with 26 years of experience.',
  phoneDisplay: '+91 94434 56778',
  phoneE164: '+919443456778',
  whatsappNumber: '919443456778',
  address: {
    line1: 'Vellalar Street, near St. Thomas Mount Railway Station',
    line2: 'Adambakkam, Chennai, Tamil Nadu 600088',
    mapQuery:
      'Vellalar Street near St. Thomas Mount Railway Station Adambakkam Chennai 600088',
  },
  googleMapsUrl: 'https://maps.app.goo.gl/9myXv3Qa7yGriDxE8',
  instagramUrl: 'https://www.instagram.com/saraaswathy_physio/',
  doctor: {
    name: 'Dr. P. Sakthivel',
    experienceYears: 26,
  },
  experienceYears: 26,
} as const

export const navigationLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Contact', href: '#contact' },
] as const

export const services = [
  { id: 'orthopedic', title: 'Orthopedic Physiotherapy', image: '/images/svc-orthopedic.png', alt: 'Physiotherapist treating a patient\u2019s knee and hip', icon: 'Bone' },
  { id: 'geriatric', title: 'Geriatric Physiotherapy', image: '/images/svc-geriatric.png', alt: 'Elderly couple walking together outdoors', icon: 'HeartHandshake' },
  { id: 'knee-pain', title: 'Knee Pain Rehabilitation', image: '/images/svc-knee-pain.png', alt: 'Hands supporting a painful knee', icon: 'Footprints' },
  { id: 'neck-shoulder', title: 'Neck & Shoulder Pain', image: '/images/svc-neck-shoulder.png', alt: 'Patient receiving care for neck and shoulder pain', icon: 'Accessibility' },
  { id: 'post-surgery', title: 'Post-Surgery Rehabilitation', image: '/images/svc-post-surgery.png', alt: 'Patient performing a leg mobility exercise', icon: 'Activity' },
  { id: 'balance', title: 'Balance and Mobility Training', image: '/images/svc-balance.png', alt: 'Patient balancing on a therapy disc', icon: 'PersonStanding' },
  { id: 'laser-therapy', title: 'Laser Therapy', image: '/images/svc-laser-therapy.jpg', alt: 'Physiotherapist administering low-level laser therapy to a patient\u2019s knee', icon: 'Zap' },
] as const

export type ServiceId = (typeof services)[number]['id']
