import { Box, Button, TextField } from "@mui/material";
import { useEffect, useState } from "react";
import { PRODUCT } from "../../../interface/product-type";
import { ProductService } from "../../../services/product-service";

type ProductFormProps = {
    product: PRODUCT,
    setProduct: (product: PRODUCT)=>void | undefined
}

type formData = Omit<PRODUCT, 'id'>

export default function ProductForm({product}: ProductFormProps) {
    const [formState, setFormState] = useState<formData>(product as formData);
    const [ action, setAction ] = useState<'register' | 'update' | null>(null)
    function handleChange(e: React.ChangeEvent<HTMLInputElement>){
        setFormState(prev => {
            return {...prev!, [e.target.name]: e.target.value}
        })
    }

    function submitUpdate(e: React.FormEvent){
        e.preventDefault()
        if(action == 'update'){
            ProductService.updateProduct(product.id!, formState)
        }else{
            ProductService.saveProduct(formState)
            // console.log(formState)
        }
    }

    useEffect(()=>{
        if(product.id != ""){ 
            setAction("update")
        }else{
            setAction("register")
        }
    },[])
    useEffect(() => {
        setFormState({
            name: product.name,
            description: product.description,
            categorie: product.categorie,
            price: product.price,
            discount: product.discount,
            image: product.image,
            stock: product.stock
        });
    }, [product]);
    return (
        <div className="w-full px-4 m-auto">
            <h1 className="text-3xl pb-2">{action == 'update' ? 'Update' : 'register'} product</h1>
            {
                formState && (
                <Box component="form" onSubmit={submitUpdate} className="flex flex-col gap-3">
                    <TextField
                        name="name"
                        value={formState.name}
                        label="name"
                        onChange={handleChange}
                    >

                    </TextField>

                    <TextField
                        name="categorie"
                        value={formState.categorie}
                        label="categorie"
                        onChange={handleChange}
                    >

                    </TextField>
                    <TextField
                        name="description"
                        value={formState.description}
                        label="description"
                        onChange={handleChange}
                    >

                    </TextField>
                    
                    <TextField
                        name="price"
                        value={formState.price}
                        label="price"
                        type="number"
                        onChange={handleChange}
                    >

                    </TextField>


                    <TextField
                        name="discount"
                        value={formState.discount}
                        label="discount"
                        type="number"
                        onChange={handleChange}
                    >

                    </TextField>
                    
                    <TextField
                        name="image"
                        value={formState.image}
                        label="image"
                        onChange={handleChange}
                    >

                    </TextField>
                    
                    <TextField
                        name="stock"
                        value={formState.stock}
                        label="stock"
                        type="number"
                        onChange={handleChange}
                    >

                    </TextField>
                    <Button type="submit">{ action == 'register' ? 'register' : 'update'}</Button>
                </Box>
                )
            }
            
        </div>
    )
}

// id: number,
// name: string,
// description: string,
// categorie: string,
// price: number,
// discount: number,
// image: string,
// stock: number
