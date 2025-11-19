import axios from "axios"
import Link from "next/link"

export default async function Article() {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/articles`,
    {
      next: { revalidate: 600 },
    }
  )

  const data = await response.json()

  const articles = data.articles

  return (
    <div className="flex h-screen">
      <div className="m-auto w-1/2">
        <Link href="/catalogue">ajouter article</Link>
        <ul>
          {articles.map(a => (
            <li key={a.id}>
              <p>{a.author}</p>
              <p>{a.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
