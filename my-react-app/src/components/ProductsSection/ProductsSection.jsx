import { Component } from "react";
import { BiSolidError } from "react-icons/bi";
import { FaCartShopping } from "react-icons/fa6";
import { FaRegHeart } from "react-icons/fa";
import "./ProductsSection.css"
import "animate.css"




class ProductsSection extends Component{
    state = {
        productsList: [],
        loader: false,
        filterCategory: "all",
        categoriesList: [],
        selectedCategory: "All",
        minPrice: "",
        maxPrice: "",
        error: false,
    }

    handleCategoryChange = (event) => {
        this.setState({ selectedCategory: event.target.value });
    };

    handleMinPriceChange = (event) => {
        this.setState({ minPrice: event.target.value });
    };
    
    handleMaxPriceChange = (event) => {
        this.setState({ maxPrice: event.target.value });
    };

    componentDidMount(){
        this.getProductsList()
        this.getCategoriesList()
    }

    //Here get the categories List from API and render it
    getCategoriesList = async () => {
        try {
            const response = await fetch("https://api.escuelajs.co/api/v1/categories") // If URL doesn't work use this URL https://fakestoreapi.com/products/categories
            const data = await response.json()
            console.log(data)
            this.setState({categoriesList: data})
        }catch(error){
            console.log(error)
        }
    }

    //Here get the data from API and render it
    getProductsList = async () => {
        this.setState({loader: true})
        try {
            const response = await fetch("https://api.escuelajs.co/api/v1/products") // If URL doesn't work use this URL https://fakestoreapi.com/products
            const data = await response.json()
            const products = data.map(eachProduct => ({
                id: eachProduct.id,
                title: eachProduct.title,
                price: eachProduct.price,
                description: eachProduct.description,
                images: eachProduct.images,
                category: eachProduct.category
            }))
            console.log(products)
            this.setState({productsList: products, loader: false})

        }catch(error){
            console.log(error)
            this.setState({error: true, loader: false})
        }
    }

    //Here render the loader Handler
    renderLoader = () => (
        <div className="products-loader-container">
            <div className="products-loader"></div>
        </div>
    ) 

    //Here render the Error Handler
    renderError = () => (
        <div className="error-container">
            <BiSolidError className="error-icon" />
            <h2 className="error-heading">PAGE NOT FOUND</h2>
            <p className="error-msg">This page is not available right now...Please Try some other Time ⏰⏰⏰</p>
        </div>
    )


    //Here render the Product List
    renderProduct = () => {
        const {productsList,filterCategory,minPrice,maxPrice,categoriesList,selectedCategory} = this.state
        // const filteredProducts = filterCategory === "all" ? productsList : productsList.filter(eachProduct => eachProduct.category === filterCategory)
        const filteredProducts = productsList.filter(product => {
            const isCategoryMatch = selectedCategory === 'All' || product.category.name === selectedCategory;
            const isMinPriceMatch = minPrice === '' || product.price >= parseFloat(minPrice);
            const isMaxPriceMatch = maxPrice === '' || product.price <= parseFloat(maxPrice);
            return isCategoryMatch && isMinPriceMatch && isMaxPriceMatch;
          });
        
        return(
            <div>
                <div className="input-container">
                    <select className="select-input" onChange={this.handleCategoryChange} value={selectedCategory}>
                        <option value="All">All</option>
                            {categoriesList.map(category => (
                        <option key={category.id} value={category.name}>{category.name}</option>
                        ))}
                    </select>

                    <input
                        type="number"
                        placeholder="Min Price"
                        value={minPrice}
                        onChange={this.handleMinPriceChange}
                        className="min-price-input"
                    />
                    <input
                        type="number"
                        placeholder="Max Price"
                        value={maxPrice}
                        onChange={this.handleMaxPriceChange}
                        className="max-price-input"
                    />
                </div>
               <ul className="product-list">
                 {filteredProducts.map(eachProduct => {
                    return(
                    <li key={eachProduct.id} className="product-card animate__animated animate__zoomIn animate__once">
                        <img src={eachProduct.images} alt="product-image" className="product-image" />
                        <h1 className="product-title">{eachProduct.title}</h1>
                        <h2 className="product-price">RS.<span className="price">{eachProduct.price}</span></h2>

                        <div>
                            <button className="product-button"> <FaRegHeart />  WishList</button>
                            <button className="product-button second-button"> <FaCartShopping /> Add To Cart</button>
                        </div>
                    </li>
                    )
                 })}
               </ul>
            </div>
        )
    }

    
    render(){
        const {loader,error} = this.state
        return(
            <div>
                {loader ? (this.renderLoader()) : error ? (this.renderError()) : (this.renderProduct())}
            </div>
        )
    }
}

export default ProductsSection