import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from '@/context/ThemeContext'
import { CartProvider } from '@/context/CartContext'
import { FavoritesProvider } from '@/context/FavoritesContext'
import { ExpertProvider } from '@/context/ExpertContext'
import { Layout } from '@/components/layout/Layout'
import Home from '@/pages/Home'
import Products from '@/pages/Products'
import ProductDetails from '@/pages/ProductDetails'
import Expert from '@/pages/Expert'
import QuestionLibrary from '@/pages/QuestionLibrary'
import Favorites from '@/pages/Favorites'
import ShoppingBag from '@/pages/ShoppingBag'
import Checkout from '@/pages/Checkout'
import About from '@/pages/About'
import Contact from '@/pages/Contact'
import NotFound from '@/pages/NotFound'

export default function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <FavoritesProvider>
          <ExpertProvider>
            <BrowserRouter>
              <Routes>
                <Route element={<Layout />}>
                  <Route index element={<Home />} />
                  <Route path="products" element={<Products />} />
                  <Route path="products/:id" element={<ProductDetails />} />
                  <Route path="expert" element={<Expert />} />
                  <Route path="questions" element={<QuestionLibrary />} />
                  <Route path="favorites" element={<Favorites />} />
                  <Route path="bag" element={<ShoppingBag />} />
                  <Route path="checkout" element={<Checkout />} />
                  <Route path="about" element={<About />} />
                  <Route path="contact" element={<Contact />} />
                  <Route path="*" element={<NotFound />} />
                </Route>
              </Routes>
            </BrowserRouter>
          </ExpertProvider>
        </FavoritesProvider>
      </CartProvider>
    </ThemeProvider>
  )
}
