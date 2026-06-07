import React from "react";
import { useCart } from "./CartProvider";
import Header from "./Header";
import Footer from "./Footer";

function CartPage() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    totalPrice,
  } = useCart();

  return (
    <>
      <Header />

      <div className="cart-page-container">
        {cart.length === 0 ? (
          <div className="empty-cart-page">
            <h2>سبد خرید شما خالی است</h2>
            <p>هنوز محصولی به سبد خرید اضافه نکرده‌اید</p>
          </div>
        ) : (
          <>
            <div className="cart-products">
              {cart.map((item) => (
                <div key={item.id} className="cart-page-item">
                  <div className="cart-image">
                    <img src={item.image} alt={item.title} />
                  </div>

                  <div className="cart-info">
                    <h3>{item.title}</h3>
                    <p className="product-price">
                      {item.price.toLocaleString()}
                      تومان
                    </p>

                    <div className="quantity-controller">
                      <button onClick={() => increaseQuantity(item.id)}>
                        +
                      </button>

                      <span>{item.quantity}</span>

                      <button onClick={() => decreaseQuantity(item.id)}>
                        -
                      </button>
                    </div>
                  </div>

                  <div className="cart-actions">
                    <h4>
                      {(item.price * item.quantity).toLocaleString()}
                      تومان
                    </h4>
                    <button
                      className="remove-btn"
                      onClick={() => removeFromCart(item.id)}
                    >
                      حذف
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h2>خلاصه سفارش</h2>
              <div className="summary-row">
                <span>تعداد محصولات</span>
                <span>{cart.length}</span>
              </div>

              <div className="summary-row">
                <span>هزینه ارسال</span>
                <span>رایگان</span>
              </div>

              <div className="summary-row total">
                <span>مبلغ کل</span>
                <span>
                  {totalPrice.toLocaleString()}
                  تومان
                </span>
              </div>

              <button className="checkout-btn">ادامه فرآیند خرید</button>
            </div>
          </>
        )}
      </div>

      <Footer />
    </>
  );
}

export default CartPage;
