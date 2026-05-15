import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geist = Geist({ 
  subsets: ["latin"],
  variable: '--font-geist-sans'
});

const geistMono = Geist_Mono({ 
  subsets: ["latin"],
  variable: '--font-geist-mono'
});

export const metadata: Metadata = {
  title: 'Ashraful Islam | StraviX Affiliate Leader & Digital Income Coach',
  description: 'Join Ashraful Islam, a top StraviX affiliate leader helping 500+ members achieve financial freedom through digital income. Learn proven strategies for online earning.',
  keywords: ['StraviX', 'digital income', 'affiliate marketing', 'financial freedom', 'Ashraful Islam', 'online earning'],
  authors: [{ name: 'Ashraful Islam' }],
  openGraph: {
    title: 'Ashraful Islam | StraviX Affiliate Leader',
    description: 'From a regular job to building a digital income empire — discover how StraviX can change your life.',
    type: 'website',
    url: 'https://ashraful.online',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F4F7FF' },
    { media: '(prefers-color-scheme: dark)', color: '#0A1628' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark bg-background" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const theme = localStorage.getItem('theme');
                if (theme === 'light') {
                  document.documentElement.classList.remove('dark');
                } else {
                  document.documentElement.classList.add('dark');
                }
              })();
            `,
          }}
        />
      </head>
      <body className={`${geist.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
