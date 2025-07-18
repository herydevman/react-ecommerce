import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { App } from './App'
import { CartProvider } from "./context/cart-context"
import { OrderProvider } from './context/order-context'
import { AuthProvider } from './context/AuthContext'




createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <OrderProvider>
      <CartProvider>
        <AuthProvider>
          <App />
        </AuthProvider>
      </CartProvider>
    </OrderProvider>
  </StrictMode>,
)
