"use client"

import Link from "next/link";
import { Button } from "./ui/button";
import { useState } from "react";
import { Heart } from "lucide-react";

export default function ProductForm({ product }: { product?: any }) {
  const [fav, setFav] = useState(false)

  const handleClick = () => {
    setFav((prev:any) => !prev)
  }

  return (
    <li key={product.id} className="m-4 border">
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <p>{product.price}</p>
      <Link href={`/product/${product.id}`}>Voir</Link>
      <Button onClick={handleClick}>
        <Heart color={fav ? 'red' : 'black'}></Heart>
      </Button>
    </li>
  );
}
