import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const mono = Inter({ 
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from '@/components/ui/toaster'
import { SmoothScroll } from '@/components/smooth-scroll'

export const metadata: Metadata = {
  title: 'ACI Labs — Artificial Cognitive Intelligence Laboratory',
  description:
    'ACI Labs (Artificial Cognitive Intelligence Laboratory) is an independent research initiative exploring the foundations, architectures and mathematical principles of Artificial Cognitive Intelligence.',
  keywords: [
    'ACI Labs',
    'Artificial Cognitive Intelligence Laboratory',
    'Artificial Cognitive Intelligence',
    'Cognitive Computing',
    'Objective Ontology',
    'Cognitive Science',
    'AI Safety and Alignment',
    'Adaptive Learning',
    'Philosophy of Intelligence',
  ],
  authors: [{ name: 'ACI Labs — Artificial Cognitive Intelligence Laboratory' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://openthought.research',
    siteName: 'ACI Labs',
    title: 'ACI Labs — Artificial Cognitive Intelligence Laboratory',
    description:
      'ACI Labs (Artificial Cognitive Intelligence Laboratory) is an independent research initiative exploring the foundations, architectures and mathematical principles of Artificial Cognitive Intelligence.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'ACI Labs — Artificial Cognitive Intelligence Laboratory',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ACI Labs — Artificial Cognitive Intelligence Laboratory',
    description:
      'Independent research initiative exploring Artificial Cognitive Intelligence, cognitive architectures, objective ontology, and mathematical foundations.',
    images: ['/og-image.png'],
  },
  manifest: '/manifest.json',
  metadataBase: new URL('https://openthought.research'),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${mono.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <SmoothScroll />
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
