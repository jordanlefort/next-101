import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import axios from "axios";
import { useRouter } from "next/router";

const categories = [
  'chaussures',
  'pantalons',
  'pulls',
  'chapeaux'
]

export default function ProductForm({ product }: { product?: any }) {
  const router = useRouter()

  const handleSubmit = async (e: any) => {
    e.preventDefault()
    const form = new FormData(e.target)
    const data = {
      name: form.get('name'),
      category: form.get('category'),
      description: form.get('description'),
      price: form.get('price'),
      image_url: form.get('image_url')
    }
    let res
    if (!product) {
      res = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/products`, data)
    }
    else {
      res = await axios.put(`${process.env.NEXT_PUBLIC_API_URL}/products/${product.id}`, data)
    }
    if(res.status === 201 || res.status === 200) router.push('/admin')
    
  }
  
  return (
        <form onSubmit={handleSubmit}>
          <div className="m-3">
            <Label htmlFor="name">Nom</Label>
            <Input id="name" name="name" type="text" defaultValue={product?.name || ""}></Input>
          </div>

          <div className="m-3">
            <Label htmlFor="category">Catégory</Label>
            <Field>
              <Select name="category" defaultValue={product?.category || ""}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(cat => <SelectItem key={cat} value={cat}>{ cat }</SelectItem>)}
                </SelectContent>
              </Select>
            </Field>
          </div>

          <div className="m-3">
            <Label htmlFor="description">Description</Label>
            <Input id="description" name="description" type="text" defaultValue={product?.description || ""}></Input>
          </div>

          <div className="m-3">
            <Label htmlFor="price">Prix</Label>
            <Input id="price" name="price" type="number" defaultValue={product?.price || ""}></Input>
          </div>

          <div className="m-3">
            <Label htmlFor="image_url">Url de l'image</Label>
            <Input id="image_url" name="image_url" type="text" defaultValue={product?.image_url || ""}></Input>
          </div>
          <Button type="submit">Valider</Button>
        </form>
  );
}
