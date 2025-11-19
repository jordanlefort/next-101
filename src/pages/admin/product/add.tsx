import ProductForm from "@/components/ProductForm";

export default function AddProductPage() {
  return (
    <div className="flex h-screen">
      <div className="m-auto w-1/3">
        <h1 className="text-2xl">Ajouter un produit</h1>
        <ProductForm></ProductForm>
      </div>
    </div>
  );
}
