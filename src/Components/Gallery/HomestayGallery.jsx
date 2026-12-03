import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import MoinishImage1 from "../../assets/Homestay/homestay.jpg";
import MoinishImage2 from "../../assets/Homestay/homestay_2.jpg";
import MoinishImage3 from "../../assets/Homestay/homestay_3.jpg";
import MoinishImage4 from "../../assets/Homestay/homestay_4.jpg";
import MoinishImage5 from "../../assets/Homestay/homestay_5.jpg";
import MoinishImage6 from "../../assets/Homestay/homestay_6.jpg";
import MoinishImage7 from "../../assets/Homestay/homestay_7.jpg";
import MoinishImage8 from "../../assets/Homestay/homestay_8.jpg";
import MoinishImage9 from "../../assets/Homestay/homestay_9.jpg";

const swiperStyles = {
  height: "70vh",
  color: "#fff",
  fontSize: "18px",
};

const slideStyles = {
  backgroundColor: "#444",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const imageStyle = {
  width: "100%",
  height: "100%",
  objectFit: "cover",
};

const imageSlides = [
  { src: MoinishImage1, alt: "Moinisha Villa" },
  { src: MoinishImage2, alt: "Moinisha Villa" },
  { src: MoinishImage5, alt: "Moinisha Villa" },
  { src: MoinishImage6, alt: "Moinisha Villa" },
  { src: MoinishImage3, alt: "Moinisha Villa" },
  { src: MoinishImage4, alt: "Moinisha Villa" },
  { src: MoinishImage8, alt: "Moinisha Villa" },
  { src: MoinishImage9, alt: "Moinisha Villa" },
];

const HomestayGallery = () => {
  const [direction, setDirection] = useState(getDirection());

  useEffect(() => {
    const handleResize = () => {
      setDirection(getDirection());
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  function getDirection() {
    return window.innerWidth <= 760 ? "vertical" : "horizontal";
  }

  return (
    <div style={swiperStyles}>
      <Swiper
        direction={direction}
        slidesPerView={3}
        navigation={true}
        modules={[Navigation]}
        className="mySwiper"
        style={{ height: "100%" }}
      >
        {imageSlides.map((slide, index) => (
          <SwiperSlide key={index} style={slideStyles}>
            <img src={slide.src} alt={slide.alt} style={imageStyle} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HomestayGallery;
