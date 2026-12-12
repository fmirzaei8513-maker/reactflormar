import style from "./card-small.module.css"
const CardSmall = () => {
    let cardsmall = [
        {id:1, image:"https://www.flormar.com/wp-content/uploads/2026/09/nail.png", alt:"",title:"Nail Polish"},
        {id:2, image:"https://www.flormar.com/wp-content/uploads/2026/09/mascara.jpg", alt:"",title:"Mascara"},
        {id:3, image:"https://www.flormar.com/wp-content/uploads/2026/09/blush.jpg", alt:"",title:"Blush"},
        {id:4, image:"https://www.flormar.com/wp-content/uploads/2026/09/lips.png", alt:"",title:"Lipstick"},
        {id:5, image:"https://www.flormar.com/wp-content/uploads/2026/09/foundation.jpg", alt:"",title:"Founduntion"}
    ]

    
    return ( 
        <>
        <div className={style.carddiv}>
             <ul className={style.cardul}>
            {cardsmall.map((item)=>
           
                <li>
                    <img src={item.image} alt={item.alt} />
                    <h3>{item.title}</h3>
                </li>
          
)}
  </ul>
        </div>
        </>
     );
}
 
export default CardSmall;