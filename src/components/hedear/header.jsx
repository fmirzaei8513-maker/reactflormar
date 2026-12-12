
import style from "./hedear.module.css";
import Accordion from 'react-bootstrap/Accordion';
const Header = () => {

    const header = [
        {
            id: 1,
            image: "https://www.flormar.com/wp-content/uploads/2025/11/1920x60.jpeg",
            alt: "Header"
        }
    ];

    const component = [
        { id: 1, title: "English", href: "#" },
        { id: 2, title: "Persian", href: "#" },
        { id: 3, title: "German", href: "#" },
        { id: 4, title: "French", href: "#" },
    ];

    return (
        <div className={style.headerdiv}>

            {/* Header Image */}
            {header.map((item) => (
                <img
                    key={item.id}
                    src={item.image}
                    alt={item.alt}
                    className={style.headerimg}
                />
            ))}

            {/* Select Country */}
            <div className={style.country}>
                <Accordion>
                    <Accordion.Item eventKey="0">
                        <Accordion.Header>
                            Select Country
                        </Accordion.Header>

                        <Accordion.Body>
                            <ul>
                                {component.map((item) => (
                                    <li key={item.id}>
                                        <a href={item.href}>
                                            {item.title}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </Accordion.Body>
                    </Accordion.Item>
                </Accordion>
            </div>

        </div>
    );
};

export default Header;
