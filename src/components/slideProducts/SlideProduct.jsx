import Product from './Product'
import "./slideProduct.css"
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';

function SlideProduct({ data, title, description }) {
  return (
    <div className='slide_products slide'>
      <div className="container">
        <div className="top_slide">
          <h2>{title}</h2>
          <p>{description}</p>
        </div>

        <Swiper 
          loop={true}
          navigation={true} 
          modules={[Navigation]} 
          className="mySwiper"
          spaceBetween={20}
           // الافتراضي للموبايل (كارت واحد)
          breakpoints={{
            480: { slidesPerView: 2, spaceBetween: 15 },  // موبايل كبير
            768: { slidesPerView: 3, spaceBetween: 20 },  // تابلت
            1024: { slidesPerView: 4, spaceBetween: 25 }, // شاشة متوسطة
            1200: { slidesPerView: 5, spaceBetween: 30 }  // شاشة كمبيوتر كبيرة
          }}
        >
          {data.map((item) => (
            <SwiperSlide key={item.id}> 
              <Product item={item} /> 
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  )
}

export default SlideProduct;