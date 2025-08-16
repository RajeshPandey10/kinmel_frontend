import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import UserLayout from './layouts/UserLayout'
import Home from './pages/Home'
import Product from './pages/Product'
import Login from './components/auth/Login'
import Register from './components/auth/Register'

const App = () => {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/login' element={<Login/>} />
      <Route path='/register' element={<Register/>} />
      <Route element={<UserLayout/>}>
       <Route index element={<Home/>}/>
       <Route path='product' element={<Product/>}/>
      </Route>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App