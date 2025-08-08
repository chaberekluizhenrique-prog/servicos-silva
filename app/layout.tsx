import type { Metadata } from "next"
import { Inter } from 'next/font/google'
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Serviços Gerais Silva - Limpeza, Manutenção e Jardinagem em São Paulo",
  description: "Empresa especializada em limpeza residencial, manutenção predial e jardinagem em São Paulo. Orçamento gratuito e profissionais qualificados.",
  keywords: "limpeza residencial, manutenção predial, jardinagem, São Paulo, limpeza profissional",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
