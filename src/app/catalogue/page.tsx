import { formAuthor } from "@/action/formAuthor"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default async function CategoryPage() {
  return (
    <div className="flex h-screen">
      <div className="m-auto w-1/2">
        <form action={formAuthor}>
          <FieldSet>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="author">auteur</FieldLabel>
                <Input
                  id="author"
                  name="author"
                  type="text"
                  autoComplete="off"
                  placeholder="nom produit"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="description">Description</FieldLabel>
                <Input id="description" name="description" type="text" />
              </Field>

              <Button>Ajouter</Button>
            </FieldGroup>
          </FieldSet>
        </form>
      </div>
    </div>
  )
}
