import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import 'nextra-theme-docs/style.css'

export const metadata: Metadata = {
  title: {
    default: 'Kavita Import Tool',
    template: '%s – Kavita Import Tool',
  },
  description:
    'Kavita Import Tool is a tool to help you create folder structures to import into Kavita',
  icons: { icon: 'https://fav.farm/📖' },
}

export const viewport: Viewport = {
  themeColor: '#000000',
}

const navbar = (
  <Navbar
    logo={<span>Kavita Import Tool</span>}
    projectLink="https://github.com/mackenly/kavita-import-tool"
  />
)

const footer = (
  <Footer>
    <p>
      Kavita Import Tool is a project by{' '}
      <a href="https://github.com/mackenly" target="_blank">
        Mackenly Jones
      </a>
      <br />
      Sponsor or donate to this project via{' '}
      <a href="https://github.com/sponsors/mackenly/" target="_blank">
        GitHub Sponsors @mackenly
      </a>
    </p>
  </Footer>
)

export default async function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <Head />
      <body>
        <Layout
          navbar={navbar}
          footer={footer}
          pageMap={await getPageMap()}
          docsRepositoryBase="https://github.com/mackenly/kavita-import-tool/tree/main/docs"
        >
          {children}
        </Layout>
      </body>
    </html>
  )
}
