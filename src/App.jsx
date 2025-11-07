import { createBrowserRouter, RouterProvider } from "react-router"
import Home from "./pages/Home"
import Login from "./pages/login"
import Signup from "./pages/Signup";
import Products from "./pages/Products";

import ProductDetails from "./pages/ProductDetails";
import Profile from "./pages/Profile";

export default function App(){
  const routersObj  = createBrowserRouter([
    {path: "/", element: <Home />},
    {path: "/login", element: <Login />},
    {path: "/signup", element: <Signup />},
    {path: "/products", element: <Products />},
    {path: "/productdetail", element: <ProductDetails/>},
    {path: "/profile", element: <Profile />}
  ]);
  
  return(
  <>
    <RouterProvider router={routersObj} />
    
    </>
  )
}