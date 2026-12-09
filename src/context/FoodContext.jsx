import { createContext, useContext, useEffect, useState } from 'react'
import { initialFoods } from '../data/foods'

const FoodContext = createContext(null)

export function FoodProvider({ children }) {
  const [foods, setFoods] = useState(() => {
    try {
      const savedFoods = localStorage.getItem('foodie-foods')
      return savedFoods ? JSON.parse(savedFoods) : initialFoods
    } catch {
      return initialFoods
    }
  })

  useEffect(() => {
    localStorage.setItem('foodie-foods', JSON.stringify(foods))
  }, [foods])

  return <FoodContext.Provider value={{ foods, setFoods }}>{children}</FoodContext.Provider>
}

export function useFoods() {
  const context = useContext(FoodContext)
  if (!context) throw new Error('useFoods must be used inside FoodProvider')
  return context
}
