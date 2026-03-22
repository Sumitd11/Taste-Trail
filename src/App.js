import Header from './Components/Header'

import About from './Components/About'
import Contact from './Components/Contact'
import Home from './Components/Home'
import Cart from './Components/Cart'
import SignIn from './Components/SignIn'
import SignUp from './Components/SignUp'
import Error from './Components/Error'
import Footer from './Components/Footer'
import Welcome from './Components/Welcome'
import RestaurantMenu from './Components/RestaurantMenu'
import { useState } from 'react'
import {BrowserRouter, Routes, Route} from 'react-router-dom'

function App() {

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };
  return (
    <div>
     <BrowserRouter>
      <Header/>
     <Routes>

        <Route path="/"        element= {<Welcome/>}/>
        <Route path="/signin"  element= {<SignIn/>}/>
        <Route path="/home"    element= {<Home/>}/>
        <Route path="/about"   element= {<About/>}/>
        <Route path="/contact" element= {<Contact/>}/>
        
        <Route path="/cart"    element= {<Cart cartItems={cart} />}/>
        
        <Route path="/signup"  element= {<SignUp/>}/>
        <Route path ="/restaurants/:resId" element={<RestaurantMenu  addToCart={addToCart}/>}/>
        <Route path='/*' Element={<Error/>}/>
        
     </Routes>
       <Footer/>
     </BrowserRouter>
    </div>
  );
}

export default App;
