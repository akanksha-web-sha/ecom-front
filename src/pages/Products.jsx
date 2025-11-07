import Nav from "../components/nav";

export default function Products(){
    return(
        <>
        <Nav />
        <div className="flex flex-wrap p-12 justify-center">
                {Array.from({length:16}).map(()=><div className="flex flex-col gap-2 p-2 cursor-pointer  w-[300px]">
                    <img className="hover:brightness-75  duration-300" src="https://cdn.shopify.com/s/files/1/0722/8951/7782/files/DSC06039.jpg?v=1757510308" alt="" />

                    <p className="font-bold text-md">Idan Maroon Men’s Kurta</p>
                    <p>INR 1,499.00</p>

                    <button className="p-2 border-[1px] border-black">View Product</button>
                </div>)}
        </div>
        </>
    )
}