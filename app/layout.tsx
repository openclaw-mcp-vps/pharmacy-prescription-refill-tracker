import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'RxTracker – Prescription Refill Tracker',
  description: 'Track prescription refills across multiple pharmacies. Never miss a refill again.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="bf23fc9e-45e0-433b-813f-7096b594de8c"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
