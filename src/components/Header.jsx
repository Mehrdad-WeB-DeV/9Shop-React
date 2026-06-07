import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "./../assets/ninShop2.png";
import shopingcart from "./../assets/shoppingcart.svg";
import user from "./../assets/user.svg";
import { useCart } from "./CartProvider";
import CartDropdown from "./CartDropdown";

function Header() {
  const { cart } = useCart();

  const [showCart, setShowCart] = useState(false);

  const locationn = useLocation();
  const hideDropdown = locationn.pathname === "/buybox";

  // const navigate = useNavigate()
  const [shoownav, setShownav] = useState(false);

  const navhidden = () => {
    setShownav(!shoownav);
  };
  const [scrooled, setscrooled] = useState(false);
  useEffect(() => {
    const onScroll = () => setscrooled(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  // navopen
  const [classnavopen, setclassnavopen] = useState("");
  const [navopen, setnavopen] = useState(true);
  const menuhandler = () => {
    setnavopen(!navopen);
    if (navopen) {
      setclassnavopen("navopen");
    } else {
      setclassnavopen("");
    }
  };
  return (
    <>
      <nav className={`${scrooled ? "fixedheader" : ""} header`}>
        <button className="navmenu" onClick={menuhandler}>
          {navopen ? "☰" : "✕"}
        </button>

        <a className="logo" href="/">
          <img className="logo" src={logo} alt="logo" />
        </a>
        <div className={`navlist ${classnavopen}`}>
          {/* <a href="/">9Shop</a> */}
          <ul>
            <li>
              <a href="/">خانه</a>
            </li>
            {/* <button onClick={navhidden}>show</button> */}
            <li onClick={navhidden}>
              <a href="#">دسته بندی</a>
              <ul className={`category-menu ${shoownav ? "active" : ""}`}>
                <li>
                  <Link to="/category/laptop">لپ تاپ </Link>
                </li>
                <li>
                  <Link to="/category/smartwatch">ساعت ها </Link>
                </li>
                <li>
                  <Link to="/category/mobile">موبایل </Link>
                </li>
                <li>
                  <Link to="/category/headphones">هدفون و هندزفری</Link>
                </li>
                <li>
                  <Link to="/category/gaming">گیمینگ</Link>
                </li>
                <li>
                  <Link to="/category/homeware">لوازم خانگی</Link>
                </li>
                <li>
                  <Link to="/category/jewelry">طلا و جواهرات، ساعت</Link>
                </li>
                <li>
                  <Link to="/category/cosmetics">آرایشی بهداشتی</Link>
                </li>
                <li>
                  <Link to="/category/health-beauty">زیبایی و سلامت</Link>
                </li>
                <li>
                  <Link to="/category/sports">ورزش و سفر</Link>
                </li>
                <li>
                  <Link to="/category/tools">ابزارآلات و تجهیزات</Link>
                </li>
                <li>
                  <Link to="/category/arts-culture">فرهنگ و هنر</Link>
                </li>
                <li>
                  <Link to="/category/kitchenware">خانه و آشپزخانه</Link>
                </li>
              </ul>
              <div
                className={`category-overlay ${shoownav ? "active" : ""}`}
                onClick={() => setShownav(false)}
              />
            </li>
            <li className="mx-3">
              <a href="/articles">مقالات</a>
            </li>
            <li className="mx-3">
              <a href="/about">درباره ما</a>
            </li>
            <li className="mx-3 profshow">
              <a href="/profile">پروفایل</a>
            </li>
          </ul>
        </div>

        <div className="acc-cart">
          <Link to="/profile" className="profhide">
            <img className="user" src={user} alt="" />
          </Link>
          {/* <button className='' onClick={() => { localStorage.removeItem('islogin'), navigate('/') }}>Logout</button> */}

          <div
            className="cart-wrapper"
            onMouseEnter={() => {
              if (!hideDropdown) {
                setShowCart(true);
              }
            }}
            onMouseLeave={() => setShowCart(false)}
          >
            <Link to="/buybox">
              <span className="lengthbuy">
                {cart.length == 0 ? "" : cart.length}
              </span>
              <img src={shopingcart} alt="cart" />
              {showCart && (
                <div className="">
                  <CartDropdown />
                </div>
              )}
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Header;
