import ProductCard from "@/components/ProductCard"
import axios from "axios"

export default async function CategoryPage() {
  const response = await axios.get(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/products`
  )

  const products = response.data.products

  console.log(response)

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
