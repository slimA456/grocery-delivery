import React from 'react'
import Navbar from './Components/Navbar'
import Home from './Pages/Home'
import { Route,Routes, useLocation } from 'react-router-dom'
import {Toaster} from "react-hot-toast"
import Footer from './Components/Footer'
import { useAppContext } from './Context/AppContext'
import LogIn from './Components/LogIn'
import AllProducts from './Pages/AllProducts'
import ProductCategory from './Pages/productCategory'
import ProductDetails from './Pages/ProductDetails'
import Cart from './Pages/Cart'
import AddAdress from './Pages/AddAddress'
import MyOrders from './Pages/MyOrders'
import SellerLayout from './Components/Seller/SellerLayout'
import SellerLogin from './Components/Seller/SellerLogin'
import AddProduct from './Components/Seller/AddProduct'
import ProductList from './Components/Seller/ProductList'
import Orders from './Components/Seller/Orders'



const App = () => {

  const isSellerPath =useLocation().pathname.includes("seller");
  const {showUserLogin ,  isSeller} = useAppContext()
  return (
  <div className='text-default min-h-screen text-gray-700 bg-white'>
  { isSellerPath ? null : <Navbar/>}
  {showUserLogin ? <LogIn/> : null}

  <Toaster/>
  <div className={`${isSellerPath ? '' : "px-6 md:px-16 lg:px-24 xl:px-32" }`}>
<Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/product' element={<AllProducts/>} />
    <Route path='/products/category' element={<ProductCategory/>}/>
    <Route path='/product/:category' element={<ProductCategory/>}/> {/* <-- Add this line */}
    <Route path='/products/:category/:id' element={<ProductDetails/>}/>
    <Route path='/cart' element={<Cart/>}/>
    <Route path='/AddAddress' element={<AddAdress/>}/>
    <Route path='/my-orders' element={<MyOrders/>}/>
    <Route path='/seller' element={isSeller ? <SellerLayout/> : <SellerLogin/>}>
    <Route index element={isSeller ? <AddProduct/> : null} />
    <Route path='Product-List' element={ <ProductList/> } />
    <Route path='orders' element={ <Orders/>  } />
    </Route>
    
    </Routes>
  </div>
  <div>
  {! isSellerPath && <Footer/>}
  </div>
  
    </div>
  )
}

export default App