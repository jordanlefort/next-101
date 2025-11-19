import axios from "axios"
import Link from "next/link"

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import Image from "next/image"

export default function Admin({ products }) {
  return (
    <div className="flex h-screen">
      <div className="m-auto w-1/2">
        {products.count === 0 ? (
          <Link href="/admin/product/add">Ajouter un produit</Link>
        ) : (
          <>
            <Link href="/admin/product/add">Ajouter un produit</Link>
            <Table>
              <TableCaption>products list</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[100px]">name</TableHead>
                  <TableHead>description</TableHead>
                  <TableHead>image</TableHead>
                  <TableHead className="text-right">price</TableHead>
                  <TableHead className="text-right">category</TableHead>
                  <TableHead className="text-right">Edit</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.products.map(p => (
                  <TableRow key={p.id}>
                    <TableCell className="font-medium">{p.name}</TableCell>
                    <TableCell>{p.description}</TableCell>
                    <TableCell>
                      {/* <Image
                        src={p.image_url}
                        alt=""
                        width={150}
                        height={150}
                      /> */}
                    </TableCell>
                    <TableCell className="text-right">{p.price} €</TableCell>
                    <TableCell className="text-right">{p.category}</TableCell>
                    <TableCell className="text-right">
                      <Link href={`/admin/product/edit/${p.id}`}>Editer</Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </>
        )}
      </div>
    </div>
  )
}

export async function getServerSideProps(context) {
  const response = await axios.get(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/products`
  )
  const products = response.data
  console.log(products)
  return {
    props: {
      products,
    },
  }
}
