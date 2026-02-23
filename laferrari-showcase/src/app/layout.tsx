import type { Metadata } from 'next'
import { Orbitron, Rajdhani } from 'next/font/google'
import './globals.css'

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-orbitron',
  display: 'swap',
})

const rajdhani = Rajdhani({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-rajdhani',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Ferrari LaFerrari | The Hybrid Hypercar Revolution',
  description: 'Experience the pinnacle of Ferrari engineering. 950 HP. Hybrid V12. The first mild-hybrid hypercar from Maranello.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${orbitron.variable} ${rajdhani.variable}`}>
      <body className="antialiased bg-[var(--ferrari-black)] text-white selection:bg-[var(--ferrari-red)] selection:text-white">
        {children}
      </body>
    </html>
  )
}
