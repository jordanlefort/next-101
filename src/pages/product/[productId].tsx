import axios from "axios";
import Link from "next/link";

export default function ProductPage({product}: {product:any}) {
  return (
    <div className="flex h-screen">
      <div className="m-auto w-1/3">
        <h1 className="text-2xl">Produit { product.name }</h1>
          <p>{product.description}</p>
          <p>{product.price}</p>
      </div>
    </div>
  );
}

export async function getStaticProps(context: any) {
  const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/products/${context.params.productId}`)
  const product = res.data
  return {
    props: {
      product
    }
  }
}

export async function getStaticPaths() {
  const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/products`)
  const products = res.data

  const data = products.products.map((prod: any) => `/product/${prod.id}`)

  return {
    paths: data,
    fallback: false
  }
}
