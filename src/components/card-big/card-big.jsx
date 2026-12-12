import style from "./card-big.module.css"

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
// import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
const CardBig = () => {
    let cardsmall = [
        {id:1, image:"https://d1ak51zwgmtslz.cloudfront.net/PRODUCTS_EN/8682536072434_11.jpg", alt:""},
        {id:2, image:"https://d1ak51zwgmtslz.cloudfront.net/PRODUCTS_EN/8690604478491_2.jpg", alt:""},
        {id:3, image:"https://d1ak51zwgmtslz.cloudfront.net/PRODUCTS_EN/8682536051705_2.jpg", alt:""},
        {id:4, image:"https://media.flormar.info/PRODUCTS_EN/8682536119771_2.jpg", alt:""},
        {id:5, image:"https://d1ak51zwgmtslz.cloudfront.net/PRODUCTS_EN/8682536028837_11.jpg",alt:""},
        {id:6, image:"https://d1ak51zwgmtslz.cloudfront.net/PRODUCTS_EN/8682536011990_10.jpg",alt:""},
 {id:7, image:"https://d1ak51zwgmtslz.cloudfront.net/PRODUCTS_EN/8682536040402_2.jpg",alt:""},
 {id:8, image:"https://d1ak51zwgmtslz.cloudfront.net/PRODUCTS_EN/8682536042161_10.jpg",alt:""},
 {id:9, image:"https://d1ak51zwgmtslz.cloudfront.net/PRODUCTS_EN/8690604597772_2.jpg",alt:""},
    ]
    
    return (
    <>
     <div className={style.cardbig}>
            <h2>Chosen For You</h2>
            </div>
      <Swiper
        slidesPerView={1}
        spaceBetween={10}
        // pagination={{
        //   clickable: true,
        // }}
        breakpoints={{
          640: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 4,
            spaceBetween: 40,
          },
          1024: {
            slidesPerView: 5,
            spaceBetween: 50,
          },
        }}
        modules={[Pagination]}
        className="mySwiper"
      >
       
        
            <div className={style.cardbigdiv}>
             <ul className={style.cardbigul}>
            {cardsmall.map((item)=>
           <SwiperSlide key={item.id}>
                <li>
                    <img src={item.image} alt={item.alt} />
                  
                </li></SwiperSlide>
          
)}
  </ul>
  </div>
      </Swiper>
    </>
    );
}
 
export default CardBig;

 