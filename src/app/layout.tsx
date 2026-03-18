import type { Metadata, Viewport } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ?? 'https://jeveren-cb6c2e93.vercel.app'
  ),
  title: {
    default: 'JobFlow – Automated Job Application Platform',
    template: '%s | JobFlow',
  },
  description:
    'Automate your job search with AI-powered CV matching and automatic application form filling. Scrape LinkedIn, Indeed and more. Built for job seekers, freelancers and recruitment teams.',
  keywords: [
    'job search automation',
    'CV matching',
    'job application bot',
    'LinkedIn scraper',
    'Indeed scraper',
    'Claude AI',
    'recruitment automation',
    'bulk job screening',
    'ATS automation',
    'career tools',
  ],
  authors: [{ name: 'JobFlow Team' }],
  creator: 'JobFlow',
  publisher: 'JobFlow',
  applicationName: 'JobFlow',
  category: 'productivity',
  classification: 'Business/Productivity',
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
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'JobFlow',
    title: 'JobFlow – Automated Job Application Platform',
    description:
      'AI-powered job scraping, CV-to-job matching and automatic application filling. Save hours every week.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'JobFlow – Automated Job Application Platform',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JobFlow – Automated Job Application Platform',
    description:
      'AI-powered job scraping, CV-to-job matching and automatic application filling.',
    images: ['/og-image.png'],
    creator: '@jobflow_app',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-16.png', type: 'image/png', sizes: '16x16' },
      { url: '/icon-32.png', type: 'image/png', sizes: '32x32' },
    ],
    apple: [
      { url: '/apple-icon.png', type: 'image/png', sizes: '180x180' },
    ],
    shortcut: '/favicon.ico',
  },
  manifest: '/manifest.json',
  alternates: {
    canonical: '/',
  },
  other: {
    'msapplication-TileColor': '#6172f3',
    'theme-color': '#6172f3',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f1117' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  colorScheme: 'light dark',
}

interface RootLayoutProps {
  children: React.ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="JobFlow" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('jobflow-theme');
                  var preferred = stored
                    ? stored
                    : window.matchMedia('(prefers-color-scheme: dark)').matches
                    ? 'dark'
                    : 'light';
                  if (preferred === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body
        className={`
          min-h-screen bg-white dark:bg-gray-950
          text-gray-900 dark:text-gray-50
          font-sans antialiased
          selection:bg-brand-200 selection:text-brand-900
          dark:selection:bg-brand-800 dark:selection:text-brand-100
        `}
      >
        <div id="root" className="relative flex min-h-screen flex-col">
          {children}
        </div>
        <div id="modal-root" />
        <div id="toast-root" className="fixed bottom-0 right-0 z-[9999] p-4 space-y-2 pointer-events-none" />
      </body>
    </html>
  )
}