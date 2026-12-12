import style from "./nav.module.css"
//  import Dropdown from 'react-bootstrap/Dropdown';
// import DropdownButton from 'react-bootstrap/DropdownButton';
const Nav = () => {
    let nav = [
        {id: 1, title: "Face" , href:"#"},
          {id: 2, title: "Eyse" , href:"#"},
            {id: 3, title: "Lips" , href:"#"},
             {id: 4, title: "Nails" , href:"#"},
              {id: 5, title: "Skin Care" , href:"#"},
               {id: 6, title: "Accessorise" , href:"#"},
                {id: 7, title: "stores" , href:"#"},
    ]
    return ( 
        <>
        <ul className={style.navflormar}>
            {nav.map((item)=>{
                return(
                    <>
                   <li><a href={item.href}>{item.title}</a>
                   </li>
                    </>
                )
            }
            )}
        </ul>
            
        </>
     );
     }
//      import Dropdown from 'react-bootstrap/Dropdown';
// import DropdownButton from 'react-bootstrap/DropdownButton';

// function DropdownItemTagsExample() {
//   return (
//     <DropdownButton id="dropdown-item-button" title="Dropdown button">
//       <Dropdown.ItemText>Dropdown item text</Dropdown.ItemText>
//       <Dropdown.Item as="button">Action</Dropdown.Item>
//       <Dropdown.Item as="button">Another action</Dropdown.Item>
//       <Dropdown.Item as="button">Something else</Dropdown.Item>
//     </DropdownButton>
//   );
// }

// export default DropdownItemTagsExample;
// }
 
export default Nav;