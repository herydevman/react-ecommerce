import { PRODUCT } from "../../../interface/product-type"
import { Delete, Edit } from "@mui/icons-material"

type AdminProductDetailsProps = {
  product: PRODUCT,
  removeProduct: (id: string)=>void,
  editProduct: (id: string, product: PRODUCT)=>void
}
export function AdminProductDetails({product, editProduct, removeProduct}: AdminProductDetailsProps) {
  return (
    <div className="my-1 bg-gray-200">
      {product && (
        <li className="flex items-center text-center">
          <div className="w-auto p-3">{product.id}</div>
          <div className="w-full"><img className="w-[50px] m-auto py-2" src={`/images/products/${product.image}`} alt="" /></div>
          <div className="w-full">{product.name}</div>
          <div className="w-full">{product.description}</div>
          <div className="w-full">{product.price} €</div>
          <div className="p-3">
            Action
            <div className="flex">
              <div className="p-2 cursor-pointer hover:bg-gray-300" onClick={()=>removeProduct(product.id!)}><Delete /></div>
              <div className="p-2 cursor-pointer hover:bg-gray-300" onClick={()=>editProduct(product.id!, product)}><Edit /></div>
            </div>
          </div>
      </li>
      )}
    </div>
  )
}
