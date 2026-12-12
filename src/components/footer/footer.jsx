import style from "./footer.module.css"
const Footer = () => {
    let footer = [
        {
            id: 1,
            title: "About Oriflame",
            links: [
                "Our Story",
                "Our Values",
                "Sustainability",
                "Careers",
                "Business Opportunity"
            ]
        },
        {
            id: 2,
            title: "Shopping",
            links: [
                "Skincare",
                "Makeup",
                "Fragrance",
                "Wellness",
                "Beauty Accessories"
            ]
        }
    ];

    return (
        <div className={style.footer}>

            <div className={style.f1}>
                <img src="/img/flormar-mobile.svg" alt="Oriflame" />
            </div>

            {footer.map((item) => (
                <div className={style.f2} key={item.id}>

                    <h4>{item.title}</h4>

                    <ul>
                        {item.links.map((link, index) => (
                            <li key={index}>
                                <a href="#">
                                    {link}
                                </a>
                            </li>
                        ))}
                    </ul>

                </div>
            ))}

        </div>
    );
};

export default Footer;
