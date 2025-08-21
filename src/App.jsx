
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import './App.css'

import Home from './pages/Home'
import Rootlayout from './components/Rootlayout'
import Product from './pages/Product'

function App() {
 let router = createBrowserRouter(createRoutesFromElements(
  <Route element={<Rootlayout/>}>
    <Route index element ={<Home/>}></Route> 
    <Route path='/product' element ={<Product/>}></Route> 

  </Route> 
 ))
  return (
    <>
        <RouterProvider router={router}/>
    </>
  )
}

export default App
