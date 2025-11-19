import axios from "axios"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/router"

export default function Edit({
  params,
  product,
}: {
  params: any
  product: any
}) {
  const router = useRouter()
  async function EditProduct(e) {
    e.preventDefault()

    const form = new FormData(e.target)
    const product = {
      name: form.get("name"),
      description: form.get("description"),
      category: form.get("category"),
      price: form.get("price"),
      image_url: form.get("image"),
    }

    const editProduct = await axios.put(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/products/${params.id}`,
      product
    )

    const responseEditProduct = editProduct.data
    console.log(responseEditProduct)

    router.push("/admin")
  }

  return (
    <div className="flex h-screen">
      <div className="m-auto w-1/3">
        <form onSubmit={EditProduct}>
          <FieldSet>
            <FieldLegend>Editer un produit</FieldLegend>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="name">Nom</FieldLabel>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="off"
                  placeholder="nom produit"
                  defaultValue={product.name}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="description">Description</FieldLabel>
                <Input
                  id="description"
                  name="description"
                  type="text"
                  defaultValue={product.description}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="category">Categorie</FieldLabel>
                <Input
                  id="category"
                  name="category"
                  type="text"
                  defaultValue={product.category}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="price">Prix</FieldLabel>
                <Input
                  id="price"
                  name="price"
                  type="text"
                  defaultValue={product.price}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="image">Image</FieldLabel>
                <Input
                  id="image"
                  name="image"
                  type="text"
                  defaultValue={product.image_url}
                />
              </Field>
              <Button>Editer</Button>
            </FieldGroup>
          </FieldSet>
        </form>
      </div>
    </div>
  )
}

export async function getServerSideProps(context: any) {
  const response = await axios.get(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/products/${context.params.id}`
  )

  const product = response.data

  return {
    props: {
      params: context.params,
      product: product,
    },
  }
}
