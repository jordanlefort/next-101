import ProductCard from "@/components/ProductCard"
import axios from "axios"

export default async function Page({ params }) {
  const { category } = await params

  const response = await axios.get(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/products`
  )

  const products = response.data.products.filter(p => p.category == category)

  return (
    <div className="flex h-screen">
      <div className="m-auto w-1/2">
        <ul>
          <ProductCard products={products} />
        </ul>
      </div>
    </div>
  )
}
