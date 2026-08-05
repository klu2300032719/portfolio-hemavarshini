import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { StructuredData } from '@/components/structured-data'
import './globals.css'

export const metadata: Metadata = {
  title: 'Hema Varshini | Software Engineer',
  description: 'Software Engineer specializing in Java, Spring Boot, React, DevOps, and Full Stack Development. AWS & Azure Certified. View my interactive portfolio.',
  keywords: ['Software Engineer', 'Java', 'Spring Boot', 'React', 'DevOps', 'AWS', 'Full Stack Developer', 'Backend Development'],
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'Hema Varshini | Software Engineer',
    description: 'Software Engineer specializing in Java, Spring Boot, React, DevOps, and Full Stack Development. AWS & Azure Certified.',
    type: 'website',
    url: 'https://hemavarshini.dev',
    images: [
      {
        url: 'https://hemavarshini.dev/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Hema Varshini - Software Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hema Varshini | Software Engineer',
    description: 'Software Engineer specializing in Java, Spring Boot, React, DevOps, and Full Stack Development. AWS & Azure Certified.',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0f0f0f',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <StructuredData />
      </head>
      <body className="antialiased bg-background text-foreground">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
