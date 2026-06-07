import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "./CartProvider";

function CartDropdown() {
  const { cart, totalPrice } = useCart();

  return (
    <div className="showdatacart">
      {cart.length === 0 ? (
        <p>سبد خرید خالی است</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <div>
                <h5>{item.title}</h5>
                <p>تعداد: {item.quantity}</p>
                <span>
                  {(item.price * item.quantity).toLocaleString()}
                  تومان
                </span>
              </div>

              <img src={item.image} alt={item.title} />
            </div>
          ))}

          <div className="cart-footer">
            <h4>
              <span>مجموع سبد:</span>
              <span>
                {totalPrice.toLocaleString()}
                تومان
              </span>
            </h4>
            <Link to="/buybox">مشاهده سبد خرید</Link>
          </div>
        </>
      )}
    </div>
  );
}

export default CartDropdown;
