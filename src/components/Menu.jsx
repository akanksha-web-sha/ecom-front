import { IoMdClose } from "react-icons/io";
import { Link } from "react-router";

export default function Menu({isMenuOpen, menuToggle}){
    return(
        <div className="fixed top-0  w-screen h-screen duration-300 bg-white z-[1000] grid lg:grid-cols-2" style={{left: isMenuOpen? "0": "-100vw"}}>
       

        {/* Left */}
        <div className="text-2xl bg-[#f5f5e1] flex flex-col p-12 gap-12">
            <button onClick={menuToggle} className="ml-auto border-[1px] "><IoMdClose  size={24} /></button>

            <ul className="flex flex-col gap-4">
                <li><Link to={"/"}>Home</Link></li>
                <li>About</li>
                <li><Link to={"/products"}>All Products</Link></li>
                <li><Link to={"/login"}>Profile</Link></li>
            </ul>
        </div>

        {/* Right */}
        <div className="hidden lg:flex bg-[url(https://narawear.com/home/navbar/slideimg.jpg)]  bg-no-repeat flex items-center justify-center  flex-col text-5xl gap-[250px]" style={{backgroundSize: "400px 500px", backgroundPosition: "center"}}>

            <p className="text-gray-300">NEW AGE</p>
            <p className="text-white">REAL</p>
            <p className="text-gray-300">ATTIRE</p>
            

        </div>

        </div>
    )
}