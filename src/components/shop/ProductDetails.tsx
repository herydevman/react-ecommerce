import { useCart } from "../../context/cart-context"
import { ITEM } from "../../interface/item-interface"
import { PRODUCT } from "../../interface/product-type"
import { ButtonAdd } from "./ButtonAdd"

import macbook  from "../../assets/images/mack-book.jpg"
import rangerover  from "../../assets/images/range-rover.jpg"
import iphone  from "../../assets/images/iphone.jpg"
import guitare  from "../../assets/images/guitare.jpg"
import { Badge } from "@mui/material"
import { AddShoppingCart } from "@mui/icons-material"


type ProductDetailsProps = {
  product: PRODUCT
  cartItem?: ITEM
}



// Details of each product to display
export function ProductDetails({cartItem, product }: ProductDetailsProps) {
  
  // this is the useContext(CartContext)
  const { addItem, removeItem, dropItem } = useCart();

  return (
    <li className="basis-[calc((100%-6em))] border rounded-xl hover:border-gray-400 sm:basis-[calc((100%-6em)/2)] md:basis-[calc((100%-6em)/3)] lg:basis-[calc((100%-6em)/4)] py-4 bg-gray-200 flex flex-col justify-center items-center">
      <div className="text-center text-xl">{product.name}</div>
      <img className="w-[150px] m-auto py-2" src={`/images/products/${product.image}`} alt="seres" />
      <div className="text-center w-full">{product.description}</div>
      <div className="flex w-full items-center py-3 justify-around">
          <div className="text-center text-2xl">{product.price} €</div>
          <Badge badgeContent={cartItem?.quantity}>
              <AddShoppingCart />
          </Badge>
      </div>
      <ButtonAdd cartItem={cartItem!} product={product} addItem={addItem} removeItem={removeItem} dropItem={dropItem}/>
  </li>
  )
}
