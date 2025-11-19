import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { addArticle } from "../../../actions/addArticle"
import { Button } from "@/components/ui/button";

export default function AddProductPage() {
  return (
    <div className="flex h-screen">
      <div className="m-auto w-1/3">
        <h1 className="text-2xl">Ajouter un article</h1>
        <form action={addArticle}>
          <div className="m-3">
            <Label htmlFor="description">Description</Label>
            <Input id="description" name="description" type="text"></Input>
          </div>
          <div className="m-3">
            <Label htmlFor="author">Auteur</Label>
            <Input id="author" name="author" type="text"></Input>
          </div>
          <Button type="submit">Envoyer</Button>
        </form>
      </div>
    </div>
  );
}
