"use client"
import { useState } from "react"
import { Button } from "./ui/button"
import { Heart } from "lucide-react"

export default function Favori() {
  const [isLike, setLike] = useState(false)

  return (
    <Button onClick={() => setLike(prev => !prev)}>
      <Heart color={isLike ? "red" : "white"} />
    </Button>
  )
}
