import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Head, Search } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import 'nextra-theme-docs/style.css'
import './theme.css'
import { IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'

// Operator's Ledger type (DESIGN.md): IBM Plex Sans for everything, Plex Mono
// for code. Self-hosted by next/font; app/theme.css reads the two variables.
const plexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
})
const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Super Agents',
    template: '%s — Super Agents'
  },
  description: "A navigable, evidence-backed map of Gui's complete agentic operating system.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
}

const navbar = (
  <Navbar
    logo={<span style={{ fontWeight: 600, fontSize: '1.1rem' }}>Super Agents</span>}
    projectLink="https://github.com/GuillaumeRacine/superagents"
  ><a href="/dashboard" style={{ fontWeight: 600, fontSize: '0.9rem' }}>Dashboard</a></Navbar>
)

const footer = (
  <Footer>
    Derived system map · Verify live behavior at the owning source
  </Footer>
)

export default async function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${plexSans.variable} ${plexMono.variable}`} suppressHydrationWarning>
      {/* Ledger Green (#234f45 light, #a3c3b2 dark) as HSL; paper and dark ground. */}
      <Head
        color={{ hue: { light: 166, dark: 148 }, saturation: { light: 39, dark: 21 }, lightness: { light: 22, dark: 70 } }}
        backgroundColor={{ light: '#f6f3eb', dark: '#121a16' }}
      >
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <body>
        <Layout
          navbar={navbar}
          pageMap={await getPageMap()}
          docsRepositoryBase="https://github.com/GuillaumeRacine/superagents/tree/main"
          footer={footer}
          sidebar={{ defaultMenuCollapseLevel: 1, toggleButton: true }}
          search={<Search placeholder="Search systems, tools, or workflows…" />}
          toc={{ backToTop: true }}
        >
          {children}
        </Layout>
      </body>
    </html>
  )
}
