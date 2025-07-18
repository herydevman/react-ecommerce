import { PRODUCT } from "../../interface/product-type"
import { useCart } from "../../context/cart-context"
import { products } from "./product-array"
import { ProductDetails } from "./ProductDetails"
import { useEffect, useState } from "react"
import { ProductService } from "../../services/product-service"
// ...existing code...


// Output the list of product
export function ProductList() {
    const [ allProducts , setAllProducts ] = useState<PRODUCT[]>()
    const { cartItems } = useCart()

    useEffect(()=>{
        ProductService.getAllProducts().then(data => setAllProducts(data))
    }, [])
    return <>
        <ul className=" w-full flex flex-wrap justify-center gap-4">
        {
            allProducts && (allProducts.map((product, i) => {
                const cartItem = cartItems?.find(item => item.id == product.id)
                return <ProductDetails cartItem={cartItem} product={product} key={i}/>
            }))
        }
        </ul>
    </>
}