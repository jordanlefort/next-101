import { Button } from "./ui/button"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "./ui/field"
import { Input } from "./ui/input"

export default function PeoductForm({ product }: { product?: any }) {
  const handleSubmit = async (e: any) => {
    e.preventDefault()
  }

  return (
    <div className="flex h-screen">
      <div className="m-auto w-1/3">
        <form onSubmit={handleSubmit}>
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
                  defaultValue={product?.name || ""}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="description">Description</FieldLabel>
                <Input
                  id="description"
                  name="description"
                  type="text"
                  defaultValue={product?.description || ""}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="category">Categorie</FieldLabel>
                <Input
                  id="category"
                  name="category"
                  type="text"
                  defaultValue={product?.category || ""}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="price">Prix</FieldLabel>
                <Input
                  id="price"
                  name="price"
                  type="text"
                  defaultValue={product?.price || ""}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="image">Image</FieldLabel>
                <Input
                  id="image"
                  name="image"
                  type="text"
                  defaultValue={product?.image_url || ""}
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
