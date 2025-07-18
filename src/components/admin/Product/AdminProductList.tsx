import { useEffect, useState } from "react"
import { PRODUCT } from "../../../interface/product-type"
import { AdminProductDetails } from "./AdminProductDetails"
import ProductForm from "./ProductForm"
import { Add, Close } from "@mui/icons-material"
import { IconButton } from "@mui/material"

type ProductListProps = {
    products: PRODUCT []
}


export function AdminProductList({products}: ProductListProps) {
  const [ editedProduct, setEditedProduct ] = useState<PRODUCT | undefined>(undefined)
  const [ showRegistration, setShowRegistration ] = useState<boolean>(false)
  const adP: PRODUCT = {
      id: "",
      name: "",
      description: "",
      categorie: "",
      price: 0,
      discount: 0,
      image: "",
      stock: 0
    }
  function addProduct(){
    
  }

  function editProduct(id: string, product: PRODUCT){
    setEditedProduct(product)
  }

  function removeProduct(id: string){

  }
  
  return (
    <div className="relative">
      
      <div className="w-10 text-center top-0 right-0 bg-green-600  my-4">
        <IconButton onClick={()=>setShowRegistration(!showRegistration)}>
        {showRegistration ? <Close className="text-white"/> : <Add className="text-white"/>}
        </IconButton>
      </div>
      <div>
        {showRegistration && (
          <div className="absolute bg-white w-full top-0 z-40">
            <div className="bg-red-800 w-10 text-center">
              <IconButton onClick={()=>setShowRegistration(false)}>
                <Close className="text-white"/>
              </IconButton>
            </div>
            <div className="w-1/2">
              <ProductForm product={adP} setProduct={undefined!}/>
            </div>
          </div>
        )}
      </div>
      <ul className="">
        {products && (
          products.map((product) =>(
            <AdminProductDetails product={product} editProduct={editProduct} removeProduct={removeProduct} key={product.id}/>
          ))
        )}
      </ul>
      
      {editedProduct && (
        <div className="fixed top-0 left-0 min-h-screen z-40 w-1/3 bg-white rounded-3xl">
          <IconButton className="absolute left-[calc(100%-10px)] top-3 -translate-x-full !bg-red-500" onClick={()=>setEditedProduct(undefined)}><Close /></IconButton>
          <ProductForm product={editedProduct} setProduct={setEditedProduct} />
        </div>)
      }
        

      
    </div>
  )
}
