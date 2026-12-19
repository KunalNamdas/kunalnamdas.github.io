import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google'
import './globals.css'
import { site } from '@/config/site'
import { absoluteUrl } from '@/lib/utils'
import { personSchema, websiteSchema } from '@/lib/schema'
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

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' })
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], display: 'swap', variable: '--font-space-grotesk', weight: ['500', '600', '700'] })
const jetbrains = JetBrains_Mono({ subsets: ['latin'], display: 'swap', variable: '--font-jetbrains', weight: ['400', '500', '600'] })

export const metadata: Metadata = {
  metadataBase: new URL(absoluteUrl('/')),
  title: { default: 'Kunal Namdas | AI & LLM Security, Red Teaming & Pentesting', template: '%s | Kunal Namdas' },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: absoluteUrl('/') }],
  creator: site.name,
  publisher: site.name,
  formatDetection: { telephone: false, email: false, address: false },
  keywords: ['Kunal Namdas', 'AI security', 'LLM penetration testing', 'AI red teaming', 'prompt injection', 'MCP security', 'RAG security', 'agentic AI security', 'red teaming', 'offensive security', 'penetration testing'],
  openGraph: {
    type: 'profile',
    siteName: site.name,
    locale: 'en_IN',
    firstName: 'Kunal',
    lastName: 'Namdas',
    images: [{ url: '/og/home.png', width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }],
  },
  twitter: { card: 'summary_large_image', site: site.handles.x, creator: site.handles.x, images: ['/og/home.png'] },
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
            __html: `try{var d=document.documentElement;if(sessionStorage.getItem('kn-pre'))d.classList.add('kn-pre-skip');else{sessionStorage.setItem('kn-pre','1');setTimeout(function(){d.classList.add('kn-pre-skip')},1500)}}catch(e){}`,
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
          <PageTransition />
          <Cursor />
        </MotionProvider>
        <NoiseOverlay />
        <JsonLd data={[personSchema(), websiteSchema()]} />
      </body>
    </html>
  )
}
