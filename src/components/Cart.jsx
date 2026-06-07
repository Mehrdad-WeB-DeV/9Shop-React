import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import products from "./product";
import Header from "./Header";
import { useCart } from "./CartProvider"; 
import Footer from "./Footer";

function Cart() {
  const { addToCart, cart } = useCart(); 
  const { CategoryName, title } = useParams(); 

  const productToShow = products.find(
    (p) => p.category === CategoryName && p.title === title,
  );

  const addHandler = () => {
    if (productToShow) {
      console.log("cart add");
      addToCart(productToShow);
    } else {
      console.log("Product not found to add to cart");
    }
  };

  useEffect(() => {
    console.log("سبد خرید فعلی در Cart کامپوننت:", cart);
  }, [cart]);
  return (
    <>
      <Header />

      <div className="product-page">
        <div className="product-container">
          {/* عکس محصول */}
          <div className="product-image">
            <img src={productToShow.image} alt={productToShow.title} />
          </div>

          {/* اطلاعات محصول */}
          <div className="product-info">
            <h1>{productToShow.title}</h1>
            <p className="product-color">
              رنگ:
              <span>{productToShow.color}</span>
            </p>
            <div className="product-description">
              <h3>توضیحات</h3>
              <p>{productToShow.description}</p>
            </div>

            {/* مشخصات */}
            {productToShow.specs && (
              <div className="product-specs">
                <h3>مشخصات</h3>
                <ul>
                  {Object.entries(productToShow.specs).map(([key, value]) => (
                    <li key={key}>
                      <span>{key}</span>
                      <strong>{value}</strong>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* باکس خرید */}
          <div className="buy-box">
            <h2>
              {productToShow.price.toLocaleString()}
              تومان
            </h2>
            <button onClick={addHandler}>افزودن به سبد خرید</button>
            <p>ارسال فوری</p>
            <p>ضمانت اصالت کالا</p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Cart;
