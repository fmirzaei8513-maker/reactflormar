import style from "./imageend.module.css"
const Image = () => {
    let banner=[
        {id:1, image:"https://www.flormar.com/wp-content/uploads/2026/11/1370x595.jpg" , alt:" "}
    ]
    return ( 
        <>
       <div className={style.imagediv}>
        {banner.map((item)=>(
 <img 
        src={item.image} 
        alt={item.alt} 
        className={style.imageimg}
        />
        ) )}
       </div>
        </>
     );
}
 
export default Image;