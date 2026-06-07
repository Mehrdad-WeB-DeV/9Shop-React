import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import users from "./Users";

function Login(props) {
  const [getusers, setGetusers] = useState(users);
  const [TextLogin, setTextLogin] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const [user, setUser] = useState({
    Email: "",
    Password: "",
  });

  // useEffect(() => {

  //     axios.get('https://fakestoreapi.com/users')
  //         .then(res => setGetusers(res.data))
  //         .catch(error => console.log(error));

  // }, [])
  // تاز زمانی مه نت ها اوکی بشه /////////////////////////////

  ///////////////////////////////////////
  const inpHandler = (e) => {
    let val = e.target.value;
    let name = e.target.name;

    setUser((pre) => ({
      ...pre,
      [name]: val,
    }));
  };

  const LoginHandler = () => {
    setLoading(true);

    const fuondUser = getusers.find(
      (item) => user.Email == item.email && user.Password == item.password,
    );

    setTimeout(() => {
      if (fuondUser) {
        props.sendToParent(true);

        localStorage.setItem("islogin", "true");
        console.log("ایف عمل کرده درست");
        navigate("/");
        localStorage.setItem("user", JSON.stringify(fuondUser));
      } else {
        setTextLogin("ایمیل یا رمز عبور اشتباه است");
      }

      setLoading(false);
    }, 1000);
  };

  return (
    <div className="login-page">
      <div className="login-overlay"></div>

      <div className="login-box">
        <div className="login-left">
          <h1>ناین شاپ</h1>

          <h2>ورود به حساب کاربری</h2>

          <p>
            به فروشگاه ناین شاپ خوش اومدی 👋
            <br />
            برای ادامه وارد حساب خودت شو
          </p>

          <div className="login-inputs">
            <div className="input-group">
              <label>ایمیل</label>

              <input
                type="text"
                name="Email"
                placeholder="example@gmail.com"
                onChange={inpHandler}
              />
            </div>

            <div className="input-group">
              <label>رمز عبور</label>

              <input
                type="password"
                name="Password"
                placeholder="••••••••"
                onChange={inpHandler}
              />
            </div>

            {TextLogin && <span className="login-error">{TextLogin}</span>}

            <button type="send" onClick={LoginHandler} className="login-btn">
              {loading ? "درحال ورود..." : "ورود به حساب"}
            </button>

            <button
              onClick={() => {
                navigate("/");
              }}
              className="login-btn"
            >
              ورود به سایت بدون لاگین
            </button>

            <button
              className="login-btn"
              onClick={() => {
                alert(
                  "1. sara@example.com | pass: 6hgfhfgh6\n2. nima@example.com | pass: safjkuk7",
                );
              }}
            >
              ورود با نام کاربری پیشنهادی
            </button>
          </div>
        </div>

        <div className="login-right">
          <div className="glass-card">
            <h2 className="text-en">Welcome To 9Shop</h2>

            <p>تجربه خرید مدرن، سریع و حرفه‌ای برای عاشقان تکنولوژی</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
