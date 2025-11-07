import { CiMenuFries } from "react-icons/ci";
import Menu from "./Menu";
import { useEffect, useState } from "react";
import { FaArrowLeftLong, FaRegTrashCan } from "react-icons/fa6";
import { Link } from "react-router";
export default function Nav() {
  const [darkMode, setDarkMode] = useState(localStorage.getItem("theme")=="dark");

  useEffect(()=>{
    if(darkMode){
      localStorage.setItem("theme", "dark");
      document.documentElement.classList.add("dark");
    }else{
      localStorage.setItem("theme", "light");
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  function menuToggle(){
    setIsMenuOpen((state)=>!state);
    
  }
  const [cartOpen, setCartOpen] = useState(false)

  return (
    <>
      <Menu isMenuOpen={isMenuOpen} menuToggle={menuToggle}  />
      <marquee
        direction="right"
        className="text-md flex p-2 bg-black text-white dark:bg-white dark:text-black"
      >
        Diwali offer! Get 80% off on all products.
      </marquee>

      <nav className="sticky top-0 z-50 flex items-center gap-2 px-6 bg-white dark:bg-black">
        {/* Hamburger Icon */}
        <CiMenuFries onClick={menuToggle} className="text-4xl cursor-pointer dark:text-white" />
        <Link to={"/"}><img src="./logo.svg" className="dark:brightness-[200%]" alt="" /></Link>

        <img onClick={()=>setDarkMode(state=>!state)} className="ml-auto cursor-pointer dark:brightness-[200%]" src="./light_icon.svg" alt="" />
        <Link to={"/login"}>
        <img src="./user.svg" className=" dark:brightness-[200%]" alt="" />
        </Link>
        <img className="cursor-pointer dark:brightness-[200%]" onClick={()=>setCartOpen(true)} src="./shoppingCart.svg" alt="" />

        <Cart isOpen={cartOpen} closecart={()=>setCartOpen(false)} />
      </nav>
    </>
  );
}
const Cart = ({isOpen,closecart}) => {
  return (
    <div className={`text-left text-black/50 w-screen h-screen fixed ${isOpen? "left-0":"left-[150vw]"} top-0`}>
      <section className={`w-[400px] duration-300 lg:w-[500] h-screen shadow-lg fixed top-0 ${isOpen? "right-0": "-right-[550px]"} bg-white z-50`}>
        <div className="lg:tex-lg flex border-b-2 p-6 font-bold ">
          MY CART
          <button className="ml-auto border-[1px] border-gray-100 px-2 text-sm " onClick={closecart}>X</button> 
        </div>
        <div className="p-6">
<h1 className="lg:text-xl font-bold " >Add Products(2)</h1>

<div className="h-[70vh] overflow-auto">
  {[1,2,3,4,5,6,7].map(()=><div className="flex py-6 border-b-2 gap-4 ">
    <img  className="lg:w-36 lg:h-32 w-24 h-20 object-cover " src="https://cdn.shopify.com/s/files/1/0722/8951/7782/files/DSC04153.jpg?v=1757509095"  alt="" />

    <div className="flex-1 flex-col gap-2 ">
      <div className="flex justify-betweens item-center lg:text-lg"><strong>Ivy Tie-up boho Skirt</strong> <FaRegTrashCan className="text-red-500"/></div>
      <p className="lg:text-lg">INR <strong>1499.0</strong> |size: <strong>xl</strong></p>
      <div className="flex gap-2 am-auto"> 
        <button className="bg-gray-200 p-[1px] px-2">+</button>
        <span>1</span>
        <button className="bg-gray-200 p-[1px] px-2">-</button>
        </div>
    </div>

    </div>)}
</div>

{/*end of the cart items */}
<div className="flex justify-between p-4 mt-auto ">
  <button className="text-xl boredr-[1px] border-[#1f4a41] p-[5px] lg:p-2 flex items-center gap-[5px]"> <FaArrowLeftLong/> continue shopping</button>
  <button className="p-[5px] lg:p-2  border-[#1f4a41] text-white ">continue to checkout</button>
</div>
        </div>
      </section>
    </div>
  )
}

