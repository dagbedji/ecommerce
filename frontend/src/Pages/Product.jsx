import React, { useContext } from 'react';
import { ShopContext } from '../Context/ShopContext';
import { useParams } from 'react-router-dom';
import Breadcrums from '../Components/Breadcrums/Breadcrums';
import ProductDisplay from '../Components/ProductDisplay/ProductDisplay';
import DescriptionBox from '../Components/DescriptionBox/DescriptionBox';
import RelatedProducts from '../Components/RelatedProducts/RelatedProducts';
//import { useParams } from 'react-router-dom'

const Product = () => {
  const {products}= useContext(ShopContext)
  const {productId} = useParams();
  console.log("productId", productId)
  const findProduct = products.find(product =>String(product.id)===productId)
  return (
    <div>
      <Breadcrums 
      product = {findProduct}
      />
      < ProductDisplay
      product = {findProduct}
      />
      <DescriptionBox />
      <RelatedProducts />
    </div>
  )
}

export default Product
