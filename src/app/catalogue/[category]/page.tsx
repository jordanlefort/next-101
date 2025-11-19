import axios from "axios";
import ProductCard from "@/components/ProductCard";

type pageProps = {
  params: Promise<{
    category: string
  }>
}

export default async function CataloguePage({ params }: pageProps) {
  const { category } = await params

  const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/products`)
  const products = res.data.products.filter((prod: any) => prod.category === category)

  return (
    <div className="flex h-screen">
      <div className="m-auto w-1/3">
        <h1 className="text-2xl">Catalogue</h1>
        <ul>
          {products.map((product: any) => <ProductCard key={product.id} product={product}></ProductCard>)}
        </ul>
      </div>
    </div>
  );
}
