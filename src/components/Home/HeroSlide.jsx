
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import { AiOutlineLeft, AiOutlineRight } from "react-icons/ai";
import { useState } from "react";

export default function HeroSlide() {
  const [slideShow, setSlideShow] = useState(null);
  return (
    <div className="relative">
      {/* Next and prev buttons on slide show */}
      <div className="absolute bottom-0 z-50 p-12 flex gap-4">
        <button
          onClick={() => slideShow.slidePrev()}
          className="text-3xl px-4 py-4 bg-[#D8E3B121] text-white rounded-full"
        >
          <AiOutlineLeft />
        </button>
        <button
          onClick={() => slideShow.slideNext()}
          className="text-3xl px-4 py-4 bg-[#D8E3B121] text-white rounded-full"
        >
          <AiOutlineRight />
        </button>
      </div>

      <Swiper
        loop={true}
        onSwiper={(swiperInstance) => setSlideShow(swiperInstance)}
        className="mySwiper"
      >
        <SwiperSlide>
          <img
            className="brightness-[60%] h-[85vh] w-screen object-cover"
            src="https://cdn.shopify.com/s/files/1/0722/8951/7782/collections/MG_5699_2.jpg?v=1751026857"
            alt=""
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            className="brightness-[60%] h-[85vh] w-screen object-cover"
            src="https://cdn.shopify.com/s/files/1/0722/8951/7782/collections/DSC05316.jpg?v=1751026751"
            alt=""
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            className="brightness-[60%] h-[85vh] w-screen object-cover"
            src="https://cdn.shopify.com/s/files/1/0722/8951/7782/collections/saaz.png?v=1757511323"
            alt=""
          />
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
