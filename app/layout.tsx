import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "LabBench Copilot",
  description: "AI troubleshooting for failed Western blots",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
