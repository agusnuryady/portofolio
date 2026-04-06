import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Rahmat Agus Nuryady — Full Stack Engineer',
  description: 'Senior Full Stack Engineer & Front-End Specialist based in Indonesia. Building modern web applications with precision and craft.',
  keywords: ['Full Stack Engineer', 'Frontend Developer', 'React', 'Next.js', 'Indonesia'],
  authors: [{ name: 'Rahmat Agus Nuryady' }],
  openGraph: {
    title: 'Rahmat Agus Nuryady — Full Stack Engineer',
    description: 'Senior Full Stack Engineer & Front-End Specialist based in Indonesia.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@300;400;500&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-ink text-ivory antialiased">
        {children}
      </body>
    </html>
  )
}
