import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import ChatSistema from "@/components/ChatSistema";

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'LTD - Laboratório de Transformação Digital',
  description: 'O Laboratório de Transformação Digital (LTD) da Estácio une academia e serviço público para desenvolver soluções tecnológicas inovadoras.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className="font-sans antialiased">
        {children}
        <ChatSistema />
        <Analytics />
      </body>
    </html>
  )
}
