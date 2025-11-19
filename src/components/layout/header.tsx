import Link from "next/link"

export default function Header() {
  return (
    <nav>
      <ul>
        <li>
          <Link href="/">Homepage</Link>
        </li>
        <li>
          <Link href="/catalogue">Catalogue</Link>
        </li>
      </ul>
      <Link href="/cart">Go to cart</Link>
    </nav>
  )
}
