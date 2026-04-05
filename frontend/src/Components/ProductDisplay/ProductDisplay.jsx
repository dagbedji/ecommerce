import React, { useContext} from 'react'; // 1. Add useContext here
import './ProductDisplay.css'
import star_icon from "../Assets/star_icon.png"
import star_dull_icon from "../Assets/star_dull_icon.png"
import { ShopContext } from '../../Context/ShopContext'
import { useState } from 'react';
const Productdisplay = (props) => {
    const {product} = props;
    // 3. Extract addToCart from the Context
    const { addToCart } = useContext(ShopContext);
    const [isSelected, setIsSelected] = useState(false);
    const sizes = ["S","M","L","XL","XXL"];
  return (
    <div className='productdisplay'>
        <div className="productdisplay-left">
            <div className="productdisplay-img-list">
                <img src={product.image} alt="" />
                <img src={product.image} alt="" />
                <img src={product.image} alt="" />
                <img src={product.image} alt="" />
            </div>
            <div className="productdisplay-img">
                <img className='producdisplay-main-img' src={product.image} alt="" />
            </div>
        </div>
      <div className="productdisplay-right">
        <h1>{product.name}</h1>
        <div className="productdisplay-right-stars">
            <img src={star_icon} alt="" />
            <img src={star_icon} alt="" />
            <img src={star_icon} alt="" />
            <img src={star_icon} alt="" />
            <img src={star_dull_icon} alt="" />
            <p>(122)</p>
        </div>
        <div className="productdisplay-right-prices">
            <div className="productdisplay-right-price-old">
                ${product.old_price}
            </div>
            <div className="productdisplay-right-price-new">
                ${product.new_price}
            </div>
         </div>
            <div className="productdisplay-right-description">
                Description
                Nouveauté
                Gilet sans manches long et ajusté en matière tissée. Modèle à encolure en V et boutonnage devant. Poches passepoilées devant et fente dans le dos. Doublé.
                Art. n°: 1290721005
            </div>
            <div className="productdisplay-right-size">
                <h1>Select Size</h1>
                <div className="productdisplay-right-sizes">
                    {
                        sizes.map((size) => (
                            <button 
                            key={size}
                            className={isSelected === size ? "active" : ""}
                            onClick={() => setIsSelected(size)}
                            >
                                {size}
                            </button>
                        ))
                    }
                    
                </div>
            </div>
            <button onClick={() => addToCart(product.id, isSelected)}> ADD TO CART</button>
            {console.log("product id is:",product.id)}
            <p className='productdisplay-right-category'><span>Category : </span>{product.category}, T-Shirt, Crop Top</p>
            <p className='productdisplay-right-category'><span>Tag : </span>Modern,Latest</p>
       
        </div>
    </div>
  )
}

export default Productdisplay
