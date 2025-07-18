import { PRODUCT } from "./product-type"

export type ProductListProps = {
    addItem: (product: PRODUCT)=>void,
    removeItem: (id: number)=>void
}