import { createContext, ReactNode, useContext, useEffect, useState } from "react"
import { ITEM } from "../interface/item-interface"

type CartContextType = {
    cartItems: ITEM[],
    addItem: (item: ITEM)=>void,
    removeItem: (id: string)=>void,
    dropItem: (id: string)=>void
}

export const CartContext = createContext<CartContextType | undefined>(undefined)


export const CartProvider = ({children}: {children: ReactNode}) =>{

    const  [ cartItems, setCartItems ] = useState<ITEM[]>(()=> {
        const storedCart = localStorage.getItem('cart')

        try {
          return JSON.parse(storedCart!)
        } catch (error) {
            return []
        }
    })

    useEffect(()=>{
        localStorage.setItem('cart', JSON.stringify(cartItems))
    }, [cartItems])

  function addItem(item: ITEM) {
    setCartItems((prevItems) => {
      if(cartItems){
        const existingItem = cartItems.find(it => it.id == item.id)
        if(existingItem){
            return prevItems.map((i)=> i.id == item.id ? {...i, quantity: i.quantity + item.quantity} : i)
        }else{
            
            return [ ...prevItems, item]
        }
      }else{


        return [item]
        
      }
    })
    
  }

  function removeItem(id: string) {
    setCartItems((prevItems)=> prevItems.map(it => it.id == id ? { ...it, quantity: it.quantity - 1} : it).filter(it => it.quantity > 0))
  }

  function dropItem(id: string){
    setCartItems((prevItems) => prevItems.filter(it => it.id != id))
  }

  return  (
    <CartContext.Provider value={{cartItems, addItem, removeItem, dropItem}}>
        {children}
    </CartContext.Provider>
  )
    

}


  export const useCart = () =>{
    const context = useContext(CartContext)

    if(!context){
        throw new Error('useCart error')
    }

    return context
  }
