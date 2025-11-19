export const ARTICLES_TAG = "articles"

export default async function ArticlePage() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/articles`, {
    method: "GET",
    next: {
      revalidate: 600,
      tags: [ARTICLES_TAG]
    }
  })
  const { articles } = await res.json()

  return (
    <div className="flex h-screen">
      <div className="m-auto w-1/3">
        <h1 className="text-2xl">Catalogue</h1>
        <ul>
          {articles.map((article: any) => <li key={article.id} className="mb-4 border">
            <h2>{article.id}</h2>
            <p>{article.description}</p>
            <p>{article.author}</p>
          </li>)}
        </ul>
      </div>
    </div>
  );
}
