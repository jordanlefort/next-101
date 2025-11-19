import axios from "axios";
import Link from "next/link";
import Image from "next/image"

export default function AdminPage({ products }: { products: any }) {
  return (
    <div className="flex h-screen">
      <div className="m-auto w-1/3">
        <h1 className="text-2xl">Produits</h1>
        {products.count > 0 &&
          <ul>
            {products.products.map((product: any) => <li key={product.id} className="m-4 border">
              {product.image_url.includes('http') && <Image src={product.image_url} alt={product.name} width={50} height={20}/>}
              <h2>{product.name} référence : { product.id }</h2>
              <p>{product.description}</p>
              <p>{product.price}</p>
              <p>ajouté le { product.createdAt }</p>
              <p>modifié le {product.updatedAt}</p>
              <Link href={`/admin/product/edit/${product.id}`}>Modifier</Link>
            </li>)}
          </ul>
        }
        <Link href="/admin/product/add">Ajouter un produit</Link>
      </div>
    </div>
  );
}

export async function getServerSideProps(context: any) {
  const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/products`)
  const products = res.data

  return {
    props: {
      products
    }
  }
}
