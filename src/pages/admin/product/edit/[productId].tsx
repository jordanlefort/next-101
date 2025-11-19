import ProductForm from "@/components/ProductForm";
import axios from "axios";

export default function EditProductPage({ params, product }: {params: any, product: any}) {
  return (
    <div className="flex h-screen">
      <div className="m-auto w-1/3">
        <h1 className="text-2xl">Modification du produit {product.name}</h1>
        <ProductForm product={product}></ProductForm>
      </div>
    </div>
  );
}

export async function getServerSideProps(context: any) {
  const params = context.params
  const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/products/${params.productId}`)
  const product = res.data

  return {
    props: {
      params,
      product
    }
  }
}