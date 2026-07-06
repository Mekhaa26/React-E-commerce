import React, { useContext } from 'react'
import { FaStar , FaStarHalfAlt ,FaRegHeart ,FaCartArrowDown ,FaShare  } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { FaCheck } from "react-icons/fa";
import toast from 'react-hot-toast';


function Product({item}) {

  const {cartItems , addToCart , addToFavorites , favorites , removeFromFavorites} = useContext(CartContext)

  const isInCart = cartItems.some(i => i.id === item.id)

  const handleAddToCart = ()=>{
    addToCart(item)

    toast.success(
      <div className='toast-wrapper'>
        <img src={item.images[0]} alt="" className='toast-img'/>

        <div className="toast-content">
          <strong>{item.title}</strong>
          Added To Cart
          <div>
            <Link to={'/cart'}><button className='btn'> View Cart</button></Link>
          </div>
        </div>
      </div>
      ,{duration : 3500}
    )

  }

   // favorites
  const isInFav = favorites.some(i => i.id === item.id);

  const handleAddToFav = () => {
    if(isInFav) {
      removeFromFavorites(item.id)
      toast.error(`${item.title} Removed from favorites`)
    }else{
    addToFavorites(item)
    toast.success(`${item.title} added To favorites`)
    }
   
   }


  return (
    <div className={`product ${isInCart ? 'in-cart': ''}`}>
      <Link to={`/products/${item.id}`}>

      <span className="status_cart"><FaCheck />In Cart</span>

        <div className="img_product">
            <img src={item.images[0]} alt="" />
        </div>

        <p className="name_product">{item.title}</p>
        
        <div className="stars">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStarHalfAlt  />
        </div>
        <p className='description'>{item.description}</p>
        <p className="price">${item.price}</p>

      </Link>

       <div className="icons">
            <span className='btn_addtocart' onClick={handleAddToCart}><FaCartArrowDown /></span>
            <span className={`${isInFav ? "in-fav" : ""}`} onClick={handleAddToFav}><FaRegHeart /></span>
            {/* <span><FaShare /></span> */}
        </div>


    </div>
    
  )
}

export default Product