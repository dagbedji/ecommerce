import React, { useContext } from 'react'
import { ShopContext } from '../Context/ShopContext'
import dropdown_icon from '../Components/Assets/dropdown_icon.png'
import Item from '../Components/Item/Item'
import './CSS/ShopCategory.css'
const ShopCategory = (props) => {
    const {products} = useContext(ShopContext);
    console.log("received category:",props.category);
    const filteredProducts= products.filter(product =>product.category===props.category)
    console.log("product receive:",filteredProducts);
  return (
    <div className='shop-category'>

      <img className='shopcategory-banner' src={props.banner} alt="" />
      <div className='shopcategory-indexSort'>
        <p>
          <span>Showin 1-12</span> out of 36 products
        </p>
        <div className='shopcategory-sort'>
          Sort by <img src={dropdown_icon} alt="" />
        </div>
      </div>
        <div className='shopcategory-products'>
        {filteredProducts.map((product)=>(
          <Item 
            key={product.id}
            id={product.id}
            image={product.image}
            name={product.name}
            new_price={product.new_price}
            old_price={product.old_price}
          />
        ))
        }

      </div>
      <div className="shopcategory-loadmore">
        Explore More
      </div>
    </div>
  )
}

export default ShopCategory


