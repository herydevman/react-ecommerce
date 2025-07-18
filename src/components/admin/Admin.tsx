import { useEffect, useState } from "react";
import { ProductService } from "../../services/product-service";
import { AdminProductList } from "./Product/AdminProductList";
import { PRODUCT } from "../../interface/product-type";
import { UserAdminComponent } from "./User/User";
import { Tab, Tabs } from "@mui/material";

export function Admin() {
    const [ products, setProducts ] = useState<PRODUCT []>()
    const [ tabIndex, setTabIndex ] = useState(0)

    const handleChange = (event: React.SyntheticEvent, newValue: number)=>{
      setTabIndex(newValue)
    }

    useEffect(()=>{
        ProductService.getAllProducts().then(prod => setProducts(prod))
    }, [])
    
  return (
    <div className="container m-auto">
      <Tabs onChange={handleChange} value={tabIndex}>
        <Tab disableRipple label="Product"/>
        <Tab disableRipple label="User"/>
      </Tabs>
        {tabIndex == 0 && <AdminProductList products={products!}/>}
        {tabIndex == 1 && <UserAdminComponent />}
    </div>
  )
}
