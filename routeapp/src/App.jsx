import { useState } from 'react'
import './App.css'
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import LoginPage from './Pages/LoginPage.jsx'
import Home from './Pages/Home.jsx'
import Products from './Pages/Products.jsx';
import Cart from './Pages/Cart.jsx'
import Contact from './Pages/Contact.jsx'
import NoPage from './Pages/NoPage.jsx'

import Navbar from './Components/Navbar.jsx';

import CarProducts from './Pages/CarProducts.jsx';
import BikeProducts from './Pages/BikeProducts.jsx';


const line_person = "https://www.creativefabrica.com/wp-content/uploads/2023/06/16/Human-figure-line-icon-Person-symbol-B-Graphics-72240148-1.png"

function App() {
  // skapa array för alla produkter
  const products = [
    { id: 1, name: "Laptop", category: "Electronics", price: 500 },
    { id: 2, name: "Mobile", category: "Electronics", price: 300 },
    { id: 3, name: "Headphones", category: "Electronics", price: 100 },
    { id: 4, name: "Hoodie", category: "Clothing", price: 50 },
    { id: 5, name: "T-Shirt", category: "Clothing", price: 30 }
  ]
  // använd useState för att definiera kundvagnen som tom i början
  const [cart, setCart] = useState([])

  // funktion för att lägga till produkt i kundvagnen
  function addToCart(product) {

    const existingProduct = cart.find(item => item.id === product.id)

    if (existingProduct) {

      setCart(cart.map(item =>
        item.id === product.id? { ...item, quantity: item.quantity + 1 }: item
      ))

    } else {

      setCart([...cart, { ...product, quantity: 1 }])

    }
  }

  function removeFromCart(id) {

    setCart(cart.filter(item => item.id !== id))
  }


  return (
    <>
    <BrowserRouter>

      <Navbar cart={cart} />

      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<LoginPage />} />

        <Route path="/home" element={<Home />} />

        <Route path="/products" element = {<Products products={products} addToCart={addToCart} />} />

        <Route path="/cart" element={<Cart cart={cart} removeFromCart={removeFromCart}/>} />

        <Route path="/contact" element={<Contact />} />

        <Route path="*" element={<NoPage />} />

      </Routes>

    </BrowserRouter>

    </>
  );
}

export default App;


