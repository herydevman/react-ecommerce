import { ProductList } from "./ProductList";

export function Shop() {
 

  return (
    <div className="">
      <h1 className="text-3xl text-center p-6">Bienvenue sur mon marketplace</h1>
      <div className="flex">
        <ProductList />
      </div>
    </div>
  );
}