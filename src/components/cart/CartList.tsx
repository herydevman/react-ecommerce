import { CartDetail } from "./CartDetail"
import { Button } from "@mui/material"
import { ITEM } from "../../interface/item-interface"
import { useOrder } from "../../context/order-context"
import { OrderService } from "../../services/order-service"
import { useNavigate } from "react-router-dom"
import { useCart } from "../../context/cart-context"



export function CartList() {
  const navigate = useNavigate()
  const { setOrder } = useOrder()
  const { cartItems, dropItem } = useCart()
  async function createOrder(cartItems: ITEM[]){
    const newOrder = await OrderService.createOrder(cartItems)
    if(newOrder == null){
      navigate('../auth/login')
      return false
    }
    setOrder(newOrder)
  }

  return (
    <div className="flex flex-col justify-center min-h-screen m-auto items-center">
      <div>
        {
            cartItems && cartItems.map(cart =>(
                <CartDetail key={cart.id} cart={cart} dropItem={dropItem}/>
            ))
        }

        </div>
        <div>
          <Button onClick={()=>createOrder(cartItems)}>
            checkout
          </Button>
        </div>
    </div>
  )
}
