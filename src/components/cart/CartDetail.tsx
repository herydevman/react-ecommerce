import { Delete } from "@mui/icons-material"
import { ITEM } from "../../interface/item-interface"
import { IconButton } from "@mui/material"

type CartProps = {
    cart: ITEM,
    dropItem: (id: string)=>void
}
export function CartDetail({cart, dropItem}: CartProps) {
  
    function pendDrop(id: string){
        const conf = confirm("Do you want delete it")
        if(conf){
            dropItem(id)
        }else{
            alert("canceling dropping")
        }
    }
  return (
    <div className="flex gap-6 items-center">
        {cart.id} -- {cart.productName} -- {cart.productImage}
        <IconButton className="w-16 h-16 !bg-red-200" onClick={()=>pendDrop(cart.id)} >
            <Delete className="text-red-800"/>
        </IconButton>
    </div>
  )
}
