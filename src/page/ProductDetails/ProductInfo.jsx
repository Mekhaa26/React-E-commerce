import React, { useContext } from 'react'
import { CiHeart } from 'react-icons/ci'
import { FaStar, FaStarHalfAlt } from 'react-icons/fa'
import { PiShareFat } from 'react-icons/pi'
import { TiShoppingCart } from 'react-icons/ti'
import { CartContext } from '../../components/context/CartContext'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'

function ProductInfo({product}) {
      

    const {cartItems , addToCart ,addToFavorites , favorites , removeFromFavorites} = useContext(CartContext)

    const isInCart = cartItems.some(i => i.id === product.id)
    
    const handleAddToCart = ()=>{
    addToCart(product)

    toast.success(
      <div className='toast-wrapper'>
        <img src={product.images[0]} alt="" className='toast-img'/>

        <div className="toast-content">
          <strong>{product.title}</strong>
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
  const isInFav = favorites.some(i => i.id === product.id);

  const handleAddToFav = () => {
    if(isInFav) {
      removeFromFavorites(product.id)
      toast.error(`${product.title} Removed from favorites`)
    }else{
    addToFavorites(product)
    toast.success(`${product.title} added To favorites`)
    }
   
   }


  return (
    <div className="details_item">
              <h1 className='name'>{product.title}</h1>
              <div className="stars">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStarHalfAlt  />
              </div>
              <p className="price">${product.price}</p>
              <h5>Availability : <span>{product.availabilityStatus}</span></h5>
              <h5>Brand : <span>{product.brand}</span></h5>
              <p className="desc">{product.description}</p>
              <h5><span>Hurry Up! Only {product.stock} products left in stock.</span></h5>

              <button className={`btn ${isInCart ? 'in-cart': ''}`} onClick={handleAddToCart}>
                {isInCart ? "Item In Cart" : "Add To Cart"} <TiShoppingCart />
              </button>

              <div className="icons">
                <span className={`${isInFav ? "in-fav" : ""}`} onClick={handleAddToFav}> <CiHeart /> </span>
                {/* <span> <PiShareFat /> </span> */}
              </div>
            </div>
  )
}

export default ProductInfo