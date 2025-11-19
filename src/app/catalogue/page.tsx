import ProductCard from "@/components/ProductCard";
import axios from "axios";

export default async function CataloguePage() {
  const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/products`)
  const products = res.data

  return (
    <div className="flex h-screen">
      <div className="m-auto w-1/3">
        <h1 className="text-2xl">Catalogue</h1>
        <ul>
          {products.products.map((product: any) => <ProductCard key={product.id} product={product}></ProductCard>)}
        </ul>
      </div>
    </div>
  );
}
