import Link from "next/link"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const categories = ["chaussures", "pantalons"]

  return (
    <div>
      {/* {categories.map(c => (
        <li>
          <Link href={`/catalogue/${c}`}>{c}</Link>
        </li>
      ))} */}
      {children}
    </div>
  )
}
