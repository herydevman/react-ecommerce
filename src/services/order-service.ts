import { ITEM } from "../interface/item-interface";
import { OrderInterface } from "../interface/order-inteface";
import { AuthenticationService } from "./authentication-service";


export const OrderService = {
    createOrder: async (cartItems: ITEM[])=>{
        const userLogged = await AuthenticationService.getUserLogged()

        if(userLogged == null || userLogged == undefined){
            return null
        }
        const newOrder: OrderInterface = {
            userId: userLogged.sub,
            status: "unpaid",
            orderItems: [],
            payements: []
        }
        return newOrder
    }
}


