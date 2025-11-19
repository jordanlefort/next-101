import Favori from "./Favori"

export default function ProductCard({ products }: { products: any }) {
  return products.map(p => (
    <li key={p.id}>
      <Favori />
      <p>{p.name}</p>
      <p>{p.description}</p>
      <p>{p.price}</p>
    </li>
  ))
}
