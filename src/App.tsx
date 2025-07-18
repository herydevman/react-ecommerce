import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { Layout } from "./components/Layout"
import { About } from "./components/About"
import { Contact } from "./components/Contact"
import { Shop } from "./components/shop/Shop"
import { CartList } from "./components/cart/CartList"
import { CustomThemeProvider } from "./context/CustomThemeContext"
import { UserComponent } from "./components/user/UserComponent"
import { Admin } from "./components/admin/Admin"

export function App() {
    const router = createBrowserRouter([
        {
            path: "",
            element: <Layout />,
            children: [
                {
                    path: "about",
                    element: <About />
                },
                {
                    path: "contact",
                    element: <Contact/>
                },
                {
                    path: "shop",
                    element: <Shop/>
                },
                {
                    path: "cart",
                    element: <CartList />
                },
                {
                    path: "auth/login",
                    element: <UserComponent />
                },
                {
                    path: "admin",
                    element: <Admin />
                },
                {
                    path: "home",
                    element: <Admin/>,
                
                }
            ]
        }
    ])
  return  (
        <CustomThemeProvider>
            <RouterProvider router={router} />
        </CustomThemeProvider>
  )
}
