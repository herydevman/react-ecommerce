import { OrderItemInterface } from "./order-items-interface"
import { PayementsInterface } from "./payements-interface"

export interface OrderInterface{
    userId: string
    status: string
    orderItems: OrderItemInterface[]
    payements: PayementsInterface []
}