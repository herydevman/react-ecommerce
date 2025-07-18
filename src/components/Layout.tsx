import { Outlet } from "react-router-dom";
import { Nav } from "./Nav";
import { useCustomContext } from "../context/CustomThemeContext";

// Layout that act as principal page
export function Layout() {
  const { theme } = useCustomContext()
  return (
    <div className={`${theme == 'light' ? 'light ' : 'dark '} min-h-screen`}>
        <Nav/>
        <Outlet/>

    </div>
  )
}
