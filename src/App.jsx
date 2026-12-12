import Header from "./components/hedear/header";
import Search from "./components/search/search";
import Nav from "./components/nav/nav";
import Banner from "./components/banner/banner";
import CardSmall from "./components/card-small/card-small";
import CardBig from "./components/card-big/card-big";
import Image from "./components/imageend/imageend";
import Footer from "./components/footer/footer";
const App = () => {
    return ( 
        <>
        <Header />
        <Search />
        <Nav />
        <Banner />
        <CardSmall />
        <CardBig />
        <Image />
        <Footer />
        </>
     );
};
 
export default App;