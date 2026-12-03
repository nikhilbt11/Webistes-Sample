import { Aperture, BadgeCheck, Droplets, Fingerprint, ScanLine, ShieldCheck, Smile, Sparkles, Wind } from 'lucide-react'

export const address = 'Greater Kailash II, New Delhi'
export const phone = '+91 98100 42190'
export const phoneHref = 'tel:+919810042190'
export const whatsappHref = 'https://wa.me/919810042190'
export const hours = 'Mon–Sat: 10:00 AM – 8:00 PM'

export const navigation = [
  ['Treatments', 'treatments'],
  ['Smile Gallery', 'gallery'],
  ['Doctors', 'doctors'],
  ['Patient Reviews', 'reviews'],
  ['Clinic', 'clinic'],
]

export const categories = ['All Treatments', 'Cosmetic Dentistry', 'Aligners & Implants', 'Skin Aesthetics'] as const

export const treatments = [
  { name: 'Invisible Aligners', category: 'Aligners & Implants', icon: Smile, duration: '40 mins', detail: 'Digital smile scan', price: '65,000', points: ['Removable, nearly invisible trays', 'A personalised digital alignment plan'] },
  { name: 'Dental Implants', category: 'Aligners & Implants', icon: Fingerprint, duration: '60–90 mins', detail: 'Guided placement', price: '28,000', points: ['3D planning for precise placement', 'A natural-looking tooth replacement'] },
  { name: 'Laser Whitening', category: 'Cosmetic Dentistry', icon: Sparkles, duration: '45 mins', detail: 'Comfort-focused', price: '7,500', points: ['In-clinic stain and discolouration treatment', 'Shade assessment before treatment'] },
  { name: 'Porcelain Veneers', category: 'Cosmetic Dentistry', icon: Aperture, duration: '2 visits', detail: 'Bespoke smile design', price: '12,000', points: ['Custom shape and shade for each tooth', 'Digital preview of your smile design'] },
  { name: 'Skin & Laser Aesthetics', category: 'Skin Aesthetics', icon: Droplets, duration: '30–45 mins', detail: 'Dermatologist-led', price: '3,500', points: ['Options for pigmentation and texture', 'A personalised skin assessment'] },
  { name: 'Swiss Airflow Cleaning', category: 'Cosmetic Dentistry', icon: Wind, duration: '45 mins', detail: 'Gentle cleaning', price: '3,500', points: ['Warm water and fine-powder cleaning', 'Removes surface stains and biofilm'] },
] as const

export type TreatmentName = (typeof treatments)[number]['name']
export const featuredTreatments: readonly TreatmentName[] = [treatments[0].name, treatments[1].name, treatments[2].name, treatments[4].name]

export const cases = [
  { title: 'Invisible Aligners', time: '6 Months', description: 'A comparison of mild crowding and more even tooth alignment after a simulated clear aligner treatment.', before: 'Mild crowding of the upper front teeth', after: 'More even alignment of the upper front teeth' },
  { title: 'Porcelain Veneers', time: '2 Visits', description: 'A comparison of tooth shape and colour before and after a simulated veneer treatment.', before: 'Slightly uneven shape and colour of the upper teeth', after: 'More even shape and colour of the upper teeth' },
  { title: 'Laser Pigmentation', time: '4 Sessions', description: 'A comparison of uneven skin tone and a subtle softening of visible pigmentation after simulated laser sessions.', before: 'Visible pigmentation across the cheek', after: 'Subtler pigmentation across the cheek' },
]

export const doctors = [
  { name: 'Dr. Ananya Rao', speciality: 'Chief Orthodontist', credentials: 'MDS, Orthodontics · 14 years of experience', languages: 'English, Hindi, Kannada', days: 'Mon, Wed, Fri & Sat', photo: 'ananya' },
  { name: 'Dr. Kabir Mehta', speciality: 'Dermatologist & Aesthetic Specialist', credentials: 'MD, Dermatology · 12 years of experience', languages: 'English, Hindi, Punjabi', days: 'Tue, Thu & Sat', photo: 'kabir' },
]

export const technology = [
  { icon: Wind, title: 'Pain-Free Swiss Airflow Tech', description: 'A gentle stream of warmed water and fine powder lifts surface stains and plaque.' },
  { icon: ScanLine, title: '3D iTero Intraoral Scanning', description: 'See a digital model of your teeth on screen during treatment planning.' },
  { icon: ShieldCheck, title: 'Hospital-Grade Autoclave Sterilization', description: 'Instruments are sterilised between visits and kept sealed until use.' },
]

export const metrics = [
  { icon: BadgeCheck, value: '12+ Years', label: 'Clinical Excellence' },
  { icon: Smile, value: '15,000+', label: 'Smiles Transformed' },
  { icon: ScanLine, value: '3D Digital', label: 'Intraoral Scanners' },
]

export const reviews = [
  { initials: 'SR', name: 'S. R.', treatment: 'Clear Aligners', quote: 'I could see the scan right away and understand what each stage would cost. Dr. Rao took time to answer my questions, and the follow-ups fit easily around work.' },
  { initials: 'AM', name: 'A. M.', treatment: 'Dental Implant', quote: 'I was nervous about the implant. The team explained each step and checked in often during the visit. I also left with clear aftercare instructions.' },
  { initials: 'NK', name: 'N. K.', treatment: 'Laser Pigmentation', quote: 'Dr. Mehta was clear about what we could expect. My plan included room to see how my skin responded before deciding whether to book more sessions.' },
]

export const faqs = [
  { question: 'Are EMI options available?', answer: 'The clinic can discuss instalment options for eligible aligner, implant and cosmetic plans during your consultation. Ask for an itemised estimate and the full payment schedule before deciding.' },
  { question: 'Will my procedure be painful?', answer: 'Comfort options depend on the treatment. Your clinician can explain what you may feel, discuss local anaesthesia when appropriate, and agree on a signal if you want to pause.' },
  { question: 'How much does the first visit cost?', answer: 'The sample consultation fee is ₹1,000. If your clinician recommends imaging or any additional service, the team will discuss the cost with you first.' },
  { question: 'Is parking available near the clinic?', answer: 'Paid parking is available near the GK II M Block Market. Allow a few extra minutes to park, especially on Saturdays.' },
]