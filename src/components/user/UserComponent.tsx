import { Register } from "./register";
import { LoginComponent } from "./login";
import { useEffect, useState } from "react";
import { CountryCityService } from "../../services/country-city-service";

export function UserComponent() {
    const [ toggle, setToggle ] = useState(false)

    useEffect(()=>{
        CountryCityService.getAllCountries().then(data=> console.log(data['Madagascar']))
    },[])

    return (
        <div className="">
            <div>
                {toggle && <Register toLogin={setToggle}/>}
                {!toggle && <LoginComponent toRegister={setToggle}/>}
            </div>
            <div>
            </div>
        </div>
    )
}
