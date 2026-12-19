import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google'
import './globals.css'
import { site } from '@/config/site'
import { absoluteUrl } from '@/lib/utils'
import { organizationSchema, websiteSchema } from '@/lib/schema'
import { JsonLd } from '@/components/seo/JsonLd'
import { MotionProvider } from '@/components/motion/MotionProvider'
import { SmoothScroll } from '@/components/motion/SmoothScroll'
import { Cursor } from '@/components/motion/Cursor'
import { ScrollProgress } from '@/components/motion/ScrollProgress'
import { PageTransition } from '@/components/motion/PageTransition'
import { NoiseOverlay } from '@/components/backgrounds/Backgrounds'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { MobileBottomBar } from '@/components/layout/MobileBottomBar'
import { WhatsAppFloat } from '@/components/conversion/WhatsAppFloat'
import { ExitIntent } from '@/components/conversion/ExitIntent'
import { Analytics } from '@/components/analytics/Analytics'
import { CookieConsent } from '@/components/analytics/CookieConsent'

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' })
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], display: 'swap', variable: '--font-space-grotesk', weight: ['500', '600', '700'] })
const jetbrains = JetBrains_Mono({ subsets: ['latin'], display: 'swap', variable: '--font-jetbrains', weight: ['400', '500', '600'] })

export const metadata: Metadata = {
  metadataBase: new URL(absoluteUrl('/')),
  title: { default: 'VAPT & Penetration Testing Company in Pune | Zenforce', template: '%s | Zenforce' },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: absoluteUrl('/') }],
  creator: site.name,
  publisher: site.name,
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: { type: 'website', siteName: site.name, locale: 'en_IN' },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
}

export const viewport: Viewport = {
  themeColor: '#050505',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrains.variable}`}>
      <body className="flex min-h-dvh flex-col">
        {/* Preloader runs once per session, only on the first page load */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var d=document.documentElement;if(sessionStorage.getItem('zf-pre'))d.classList.add('zf-pre-skip');else{sessionStorage.setItem('zf-pre','1');setTimeout(function(){d.classList.add('zf-pre-skip')},1400)}}catch(e){}`,
          }}
        />
        <a
          href="#main"
          className="fixed top-3 left-3 z-[200] -translate-y-20 rounded-full bg-red-500 px-4 py-2 text-sm font-semibold text-white transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <MotionProvider>
          <SmoothScroll />
          <ScrollProgress />
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <MobileBottomBar />
          <WhatsAppFloat />
          <ExitIntent />
          <CookieConsent />
          <Analytics />
          <PageTransition />
          <Cursor />
        </MotionProvider>
        <NoiseOverlay />
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
      </body>
    </html>
  )
}
