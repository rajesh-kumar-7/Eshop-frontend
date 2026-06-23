import React from 'react'
import {createBrowserRouter,RouterProvider} from "react-router"; //imported 
import Home from "./pages/Home"
import Signup from "./pages/Signup"
import Login from "./pages/Login"
import ProductDetail from "./pages/ProductDetail"

const router = createBrowserRouter([
  {path:"/", element:<Home/>},
  {path:"/login", element:<Login/>},
  {path:"/signup", element:<Signup/>},
  {path:"/productDetail/:id", element:<ProductDetail/>}
])

const App = () => {
  return <RouterProvider router={router}/>
  
}

export default App
