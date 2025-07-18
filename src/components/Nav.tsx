import { Link, Navigate, useNavigate } from "react-router-dom";
import { useCart } from "../context/cart-context";
import HomeIcon from "@mui/icons-material/Home";
import InfoIcon from "@mui/icons-material/Info";
import { ShoppingCart, Phone, Shop, Fingerprint, DarkMode, LightMode } from "@mui/icons-material";
import { Badge } from "@mui/material";
import { useCustomContext } from "../context/CustomThemeContext";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import { UserParameter } from "./user/UserParameter";


export function Nav() {
  const { theme, setTheme } = useCustomContext()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { cartItems } = useCart();
  const [ userParam, setUserParam ] = useState(false)

  let totalItems = cartItems ? cartItems.reduce((acc, i)=> acc + i.quantity, 0) : 0
  function goToCart(){
    if(user){
      navigate('cart')
    }else{
      navigate('auth/login')
    }
  }

  function toggleParam(){
    if(user){
      setUserParam(!userParam)
    }else{
      navigate('auth/login')
    }
  }

  function toggleTheme(){
    setTheme(theme =='light' ? 'dark' : 'light')
    if(theme =='light'){
      document.documentElement.classList.add('dark')
    }else{
      document.documentElement.classList.remove('dark')
    }
  }
  return <nav className="flex w-full sticky z-40 top-0 justify-between bg-green-800 text-white">
    <div onClick={()=>navigate('')} className="p-4 cursor-pointer border-gray-200 bg-purple-800 flex gap-4 items-center"><Fingerprint />LOGO</div>
    <ul className="hidden md:flex items-center">
        <Link className="px-4 py-2 inline-block flex gap-2 items-center" to=""><HomeIcon /> Home</Link>
        <Link className="px-4 py-2 inline-block flex gap-2 items-center" to="about"><InfoIcon /> About</Link>
        <Link className="px-4 py-2 inline-block flex gap-2 items-center" to="contact"><Phone /> Contact</Link>
        <Link className="px-4 py-2 inline-block flex gap-2 items-center" to="shop"><Shop />SHOP</Link>
      {user && <Link className="px-4 py-2 inline-block flex gap-2 items-center" to="admin">admin</Link>}

    </ul>
    
    <div className="flex items-center gap-4">
      <div className="p-2 cursor-pointer" onClick={toggleTheme}>
        {theme =='light' ? <DarkMode />: <LightMode />}
      </div>
      <div onClick={()=> goToCart()} className="p-3 bg-purple-800 border border-white cursor-pointer">
        <Badge badgeContent={totalItems}>
          <ShoppingCart />
        </Badge>
      </div>
      <div className="relative">
        {user && userParam && <div className="absolute top-[100%]  right-0"><UserParameter /></div> }
        <button className="p-4 bg-gray-200 text-green-800" onClick={toggleParam}>
          {user ? user.email.split('@')[0] : 'connect'}
        </button>
      </div>
    </div>
    </nav>
}
