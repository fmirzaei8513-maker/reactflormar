import style from "./banner.module.css"
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

const Banner = () => {
    let banner=[
        {id:1, image:"https://www.flormar.com/wp-content/uploads/2026/01/1920x810-px-eng-1.jpg" , alt:" "},
        {id:2, image:"https://www.flormar.com/wp-content/uploads/2026/11/1920x810-px-en-2.jpg" , alt:""},
        {id:3, image:"https://www.flormar.com/wp-content/uploads/2026/09/1920x810-px-eng-2.jpg" , alt:""},
          {id:4, image:"https://www.flormar.com/wp-content/uploads/2026/03/1920x810-px-eng.jpg" , alt:""},

    ]
    return ( 
        <>
         <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
          {banner.map((item) => (
        <SwiperSlide key={item.id}>
          <div className={style.bannerdiv}>
            <img
              src={item.image}
              alt={item.alt}
              className={style.bannerimg}
            />
          </div>
        </SwiperSlide>
        ))}
      </Swiper>
    </>
     );
}
 
export default Banner;