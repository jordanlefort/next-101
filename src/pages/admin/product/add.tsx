import { Button } from "@/components/ui/button"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import axios from "axios"
import { useRouter } from "next/router"

export default function Add() {
  const router = useRouter()

  async function AddProduct(e) {
    e.preventDefault()
    const form = new FormData(e.target)
    const product = {
      name: form.get("name"),
      description: form.get("description"),
      category: form.get("category"),
      price: form.get("price"),
      image_url: form.get("image"),
    }

    const newProduct = await axios.post(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/products`,
      product
    )

    const responseNewProduct = newProduct.data
    console.log(responseNewProduct)

    router.push("/admin")
  }

  return (
    <div className="flex h-screen">
      <div className="m-auto w-1/3">
        <form onSubmit={AddProduct}>
          <FieldSet>
            <FieldLegend>Ajouter un produit</FieldLegend>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="name">Nom</FieldLabel>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="off"
                  placeholder="nom produit"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="description">Description</FieldLabel>
                <Input id="description" name="description" type="text" />
              </Field>
              <Field>
                <FieldLabel htmlFor="category">Categorie</FieldLabel>
                <Input id="category" name="category" type="text" />
              </Field>
              <Field>
                <FieldLabel htmlFor="price">Prix</FieldLabel>
                <Input id="price" name="price" type="text" />
              </Field>
              <Field>
                <FieldLabel htmlFor="image">Image</FieldLabel>
                <Input id="image" name="image" type="text" />
              </Field>
              <Button>Ajouter</Button>
            </FieldGroup>
          </FieldSet>
        </form>
      </div>
    </div>
  )
}
