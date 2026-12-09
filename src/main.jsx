import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { CartProvider } from './context/CartContext'
import { FoodProvider } from './context/FoodContext'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <FoodProvider>
      <CartProvider>
        <App />
      </CartProvider>
    </FoodProvider>
  </React.StrictMode>,
)
