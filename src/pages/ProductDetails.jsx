import Nav from "../components/nav";

export default function ProductDetails() {
  const [mainSlideShow, setMainSlideShow] = useState(null);

  return (
    <>
      <Nav />
      <div className="grid lg:grid-cols-[100px_1fr_1fr] grid-cols-[100px_1fr] lg:gap-4 lg:p-6 p-4">
        <div className=" h-screen flex items-center gap-2 flex-col">
          <Controller slideShow={mainSlideShow} />

          <div className="flex flex-col justify-center gap-2 ">
            <button onClick={()=>mainSlideShow.slidePrev()} className="border-2 rounded-full p-4">
              <FaChevronUp />
            </button>
            <button onClick={()=>mainSlideShow.slideNext()} className="border-2 rounded-full p-4">
              <FaChevronDown />
            </button>
          </div>
        </div>

        <div>
          <MainProductSlide setMainSlideShow={setMainSlideShow} />
        </div>

        <div className="col-span-2 lg:col-span-1 flex flex-col gap-4 p-6">
          {/* yaahn pe */}
          <h1 className="text-2xl font-bold">Sage Structured Trendy Top</h1>
          <p className="font-bold text-lg">INR 799.00</p>
          <p className="text-lg text-justify">
            <strong>Description:</strong> <br /> <br />
            Fabric: 100% Cotton Fit: Button-up front, side tie-up,
            tailored silhouette Style Tip: Pair with relaxed trousers or a skirt
            or jeans Holds shape and color after washes
          </p>

          <p className="text-xl font-bold">Select Size | Size Guide:</p>

          <div className="flex gap-2">
            <button className="px-4 py-2 border-[1px] bg-[#1f4A40] text-white">S</button>
            <button className="px-4 py-2 border-[1px]">M</button>
            <button className="px-4 py-2 border-[1px]">L</button>
          </div>

          <div className="flex gap-2">
            <button className="px-4 py-2 border-2 bg-[#1f4A40] text-white">Add Item</button>
            <button className="px-4 py-2 border-2">Buy Now</button>
          </div>

        </div>
      </div>
    </>
  );
}

const images = [
  "https://cdn.shopify.com/s/files/1/0722/8951/7782/files/DSC00798.webp?v=1752235921",
  "https://cdn.shopify.com/s/files/1/0722/8951/7782/files/DSC01763.webp?v=1752235915",
  "https://cdn.shopify.com/s/files/1/0722/8951/7782/files/DSC01758.webp?v=1752235912",
  "https://cdn.shopify.com/s/files/1/0722/8951/7782/files/DSC05578.jpg?v=1757509819",
  "https://cdn.shopify.com/s/files/1/0722/8951/7782/files/DSC05382.jpg?v=1757509827",
];

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";
import { FaChevronDown, FaChevronUp } from "react-icons/fa6";
import { useState } from "react";

function MainProductSlide({setMainSlideShow}) {
  return (
    <>
      <Swiper
        direction={"vertical"}
        className="mySwiper h-[90vh]"
        pagination={{
          clickable: true,
        }}
        onSwiper={(swiperInstace)=>setMainSlideShow(swiperInstace)}
        spaceBetween={30}
      >
        {images.map((image) => (
          <SwiperSlide>
            <img
              src={image}
              className="h-full w-full object-cover"
              alt="image"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}

function Controller({slideShow}) {
  return (
    <>
      <Swiper
        direction={"vertical"}
        className="mySwiper h-[60vh]"
        slidesPerView={3}
        pagination={{
          clickable: true,
        }}
        spaceBetween={5}
      >
        {images.map((image, index) => (
          <SwiperSlide>
            <img
              src={image}
              className="h-full w-full  cursor-pointer"
              alt="image"
              onClick={()=>slideShow.slideTo(index)}
              style={{ backgroundPosition: "center" }}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}
