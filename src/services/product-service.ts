import { PRODUCT } from "../interface/product-type"

const apiUrl = "http://localhost:3010/api/products"
export const ProductService = {
    getAllProducts : async()=>{
        const response = await fetch(apiUrl, {
            method:"GET",
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include'
        })
        if(!response) return { error: "response is not set"}
        const product = await response.json()
        if(!product) return { error: "product is not set"}
        return product
    },
    saveProduct: async(product: PRODUCT)=>{
        const response = await fetch(apiUrl, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify(product)
        })
        if(!response) return { error: 'error in fetch'} 
        const pr = await response.json()
        if(!pr) return { error: 'error in json response'}
        return pr
    },
    updateProduct : async(id: string, product: PRODUCT)=>{
        const response = await fetch(`${apiUrl}/${id}`, {
            method: "PATCH",
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify(product)
        })
        if(!response) return { error: 'error in fetch'} 
        const pr = await response.json()
        if(!pr) return { error: 'error in json response'}
        return pr
    }
}