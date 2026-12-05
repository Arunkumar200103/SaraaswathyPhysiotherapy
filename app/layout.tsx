import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Noto_Sans_Tamil, Plus_Jakarta_Sans } from 'next/font/google'
import { LocalBusinessSchema } from '@/components/local-business-schema'
import { clinic } from '@/lib/clinic'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
})

const notoTamil = Noto_Sans_Tamil({
  subsets: ['tamil'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-tamil',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: `${clinic.name} | Physiotherapy in Adambakkam, Chennai`,
    template: `%s | ${clinic.name}`,
  },
  description: clinic.description,
  applicationName: clinic.name,
  keywords: [
    'physiotherapy Adambakkam',
    'physiotherapy Chennai',
    'knee pain rehabilitation',
    'post-surgery rehabilitation',
    'geriatric physiotherapy',
    'Saraaswathy Physiotherapy Clinic',
  ],
  openGraph: {
    title: clinic.name,
    description: clinic.description,
    siteName: clinic.name,
    locale: 'en_IN',
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#176B55',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${notoTamil.variable} scroll-smooth scroll-pt-24 bg-background`}>
      <body className="font-sans antialiased">
        <LocalBusinessSchema />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
