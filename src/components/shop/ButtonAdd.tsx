import { Add, Remove } from "@mui/icons-material";
import { ITEM } from "../../interface/item-interface"
import { PRODUCT } from "../../interface/product-type"
import DeleteIcon from "@mui/icons-material/Delete";

type ButtonAddProps = {
    cartItem: ITEM,
    product: PRODUCT,
    addItem: (item: ITEM)=>void,
    removeItem: (id: string)=>void,
    dropItem: (id: string)=>void
}

// Reusable button for each product: include add item, remove item, drop item
export function ButtonAdd({cartItem, product, addItem, removeItem, dropItem}: ButtonAddProps) {
  return ( <div className="flex w-full justify-around items-center !h-[100px]">
                        
                        <button 
                            disabled={cartItem?.quantity! > 0} 
                            onClick={()=> addItem({
                                id: product.id!, productId: product.id!, productName: product.name, quantity: 1, unitPrice: product.price,
                                productImage: product.image
                            })} 
                            className={`${cartItem && cartItem.quantity > 0 ? 'hidden': 'bg-green-800 '} 
                                 w-auto p-3 text-white m-auto whitespace-nowrap rounded-sm`}>
                            add to card
                        </button>
                        {cartItem && cartItem.quantity > 0 &&
                        <div className="flex items-center gap-16">
                            <div onClick={()=> dropItem(cartItem.id)} className="">
                                <DeleteIcon className="del bg-red-600 text-white !w-8 !h-8 rounded-md p-1 cursor-pointer" />
                            </div>
                            <div className="flex flex-col gap-1">
                                <Add  onClick={()=> addItem({
                                    id: product.id!, productName: product.name, quantity: 1,
                                    productId: product.id!,
                                    productImage: product.image,
                                    unitPrice: product.price
                                })} className="rounded-sm bg-gray-500 !w-7 text-white cursor-pointer"/>
                                <Remove onClick={()=> removeItem(cartItem.id)} 
                                className="rounded-sm bg-gray-500 !w-7 text-white cursor-pointer"/>
                            </div>
                        </div>
                        }
                        
                    </div>
  )
}
