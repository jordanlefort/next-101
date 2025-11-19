import Header from "@/components/layout/header"
import Script from "next/script"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>

        <Script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4" />
      </body>
    </html>
  )
}
