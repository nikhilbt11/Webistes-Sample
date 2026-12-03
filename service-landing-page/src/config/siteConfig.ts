export const siteConfig = {
  name: 'PixelCraft Studio',
  whatsappNumber: '7310589892',
  email: 'nikhilbt812@gmail.com',
  openSlots: 2,
  demoUrls: {
    veloce: 'https://veloce-ai-demo-blue.vercel.app',
    sol: 'https://sol-botanics-demo.vercel.app',
    aurelia: 'https://aurelia-clinic-demo.vercel.app',
    apexscale: 'https://apexscale-demo.vercel.app',
  },
} as const

export function whatsappLink(message: string) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function emailLink(subject: string, message = '') {
  const query = new URLSearchParams({ subject, body: message })
  return `mailto:${siteConfig.email}?${query.toString().replace(/\+/g, '%20')}`
}