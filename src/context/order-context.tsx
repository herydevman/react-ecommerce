import { createContext, ReactNode, useContext, useState } from "react";
import { OrderInterface } from "../interface/order-inteface";

type OrderContextType = {
    order: OrderInterface | undefined,
    setOrder: (order: OrderInterface | undefined)=>void,
    resetOrder: ()=>void
}

export const OrderContext = createContext<OrderContextType | undefined>(undefined)

export function OrderProvider({children}: {children: ReactNode}){

    const [ order, setOrder ] = useState<OrderInterface | undefined>(undefined)
    const resetOrder = ()=>{
        setOrder(undefined)
    }

    return <OrderContext.Provider value={{order, setOrder, resetOrder}}>
        {children}
    </OrderContext.Provider>
}


export const useOrder = ()=>{
    const context = useContext(OrderContext)
    if(!context){
        throw new Error("le context n'est accessible")
    }

    return context
}
