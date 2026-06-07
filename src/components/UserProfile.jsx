import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

function UserProfile() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logoutHandler = () => {
    localStorage.removeItem("islogin");
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (!user) {
    setTimeout(() => {
      navigate("/login");
    }, 500);
    return <h2 className="not-login">کاربری پیدا نشد</h2>;
  }

  return (
    <>
      <Header />
      <div className="profile-page">
        <div className="profile-card">
          <div className="profile-top">
            <div className="profile-avatar">{user.name}</div>
            <h2>{user.name}</h2>

            <p>خوش اومدی به 9Shop</p>
          </div>

          <div className="profile-info">
            <div className="info-box">
              <span>ایمیل</span>
              <h4>{user.email}</h4>
            </div>

            <div className="info-box">
              <span>یوزرنیم</span>
              <h4>{user.username}</h4>
            </div>

            <div className="info-box">
              <span>شماره تماس</span>
              <h4>{user.phone}</h4>
            </div>
          </div>

          <button className="logout-btn" onClick={logoutHandler}>
            خروج از حساب
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default UserProfile;
