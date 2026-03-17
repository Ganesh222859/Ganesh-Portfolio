import '../styles/globals.css'
import { Metadata } from 'next'

export const metadata = {
  title: 'Ganesh Singh — Full Stack Developer',
  description: 'IBM Certified Full Stack Developer. BSc Computer Science. Expert in Shopify, React, Node.js and Cloud-Native technologies.',
  keywords: 'Ganesh Singh, Full Stack Developer, Shopify Developer, React, Node.js, IBM Certified',
  openGraph: {
    title: 'Ganesh Singh — Full Stack Developer',
    description: 'IBM Certified Full Stack Developer building scalable, high-performance web applications.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="grain">{children}</body>
    </html>
  )
}
