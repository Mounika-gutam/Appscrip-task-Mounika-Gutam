import { Component }  from "react";
import ProductsSection from "../ProductsSection/ProductsSection.jsx"
import NavBar from "../NavBar/NavBar.jsx"
import Footer from "../Footer/Footer.jsx"
import "./HomePage.css"
import "animate.css"

class HomePage extends Component{
    render(){
        return(
            <div className="home-bg-container">
                <NavBar />
                <h1 className="home-heading animate__animated animate__zoomIn animate__once">DISCOVER OUR PRODUCTS</h1>
                <p className="home-para  animate__animated animate__zoomIn animate__once">Find everything you need, from fashion and electronics to home essentials, all in one place. Shop easily
                enjoy great deals, and get fast delivery right your door. Start exploring and make you shopping simple and convinient!!!  🛒🛒🛒</p>

                <div>
                    <ProductsSection />
                </div>

                <Footer />
                
            </div> 
        )   
    }
}

export default HomePage