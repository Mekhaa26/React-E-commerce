import React from 'react'
import "./slideProduct.css" 

function SlideProductLoading() {
    return (
        <div className='loading_SlideProduct'>
            <div className='slide_products slide'>
                <div className="container">
                    <div className="top_slide">
                        <h2 className='skeltion'></h2>
                        <p className='skeltion'></p>
                    </div>

                    <div className="prodcuts_loading">
                        {[1, 2, 3, 4, 5].map((item, index) => (
                            <div className="product" key={index}>
                                <div className="img_product skeltion"></div>
                                <div className="content skeltion"></div>
                                <div className="content skeltion"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SlideProductLoading;