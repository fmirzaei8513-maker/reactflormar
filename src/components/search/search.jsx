import style from "./search.module.css"
const Search = () => {
    let menus = [
        {id:1,title:"Face", href:"#"},
        {id:2,title:"Eyse", href:"#"},
        {id:3,title:"Lips", href:"#"},
        {id:4,title:"Nails", href:"#"},
        {id:5,title:"Skin Care", href:"#"},
        {id:6,title:"Accessorise", href:"#"},
        {id:7,title:"stores", href:"#"},
       
    ]
    return ( 
        <>

        <div className={style.searchbig}>
           <div className={style.menu}>
  <button
    className={style.btn}
    onClick={() => {
      document.querySelector(`.${style.menu} ul`).classList.toggle(style.active);
    }}
  >
    ☰
  </button>

  <ul>
    {menus.map((item, id) => (
      <li key={id}>
        <a href={item.href}>{item.title}</a>
      </li>
    ))}
  </ul>
</div>
            <div className={style.svg}><img src="/img/logo.svg" alt="" /></div>
                <div className={style.mb3}>
                    <input
                        type="text"
                        className={style.input}
                        name=""
                        id=""
                        placeholder="search in flormar"
                    />
                   
                </div>
        </div>
        </>
    );
}
 
export default Search;