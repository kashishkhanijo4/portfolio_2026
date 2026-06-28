import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Kashish Khanijo | React Native & Frontend Developer',
  description:
    'React Native & Frontend Developer with 2.8+ years of experience building high-performance cross-platform mobile and web applications. Skilled in TypeScript, React.js, Redux, Firebase, and iOS development.',
  keywords: [
    'React Native Developer',
    'Frontend Developer',
    'Mobile App Developer',
    'TypeScript',
    'React.js',
    'iOS Developer',
    'Cross-Platform Development',
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-dark`}>{children}</body>
    </html>
  )
}
