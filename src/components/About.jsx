import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import "./about.css";

function About() {
  return (
    <>
      <Header />

      <div className="about-page">
        <div className="about-hero">
          <div className="about-overlay"></div>

          <div className="about-content">
            <h1>درباره ناین شاپ</h1>

            <p>
              ناین شاپ یک فروشگاه مدرن و حرفه‌ای در حوزه تکنولوژی و دیجیتال است
              که با هدف ارائه بهترین محصولات و تجربه خریدی سریع، امن و جذاب
              راه‌اندازی شده است.
            </p>
          </div>
        </div>

        <div className="about-container">
          <div className="about-card">
            <h2>داستان ما</h2>

            <p>
              پروژه 9Shop توسط مهرداد طراحی و توسعه داده شده؛ با تمرکز روی رابط
              کاربری مدرن، تجربه کاربری حرفه‌ای و ساخت یک فروشگاه واقعی مشابه
              سایت‌های بزرگ فروشگاهی.
            </p>
          </div>

          <div className="about-grid">
            <div className="info-box">
              <h3>هدف ما</h3>

              <p>
                ارائه محصولات دیجیتال با بهترین کیفیت، قیمت مناسب و تجربه خرید
                آسان برای کاربران.
              </p>
            </div>

            <div className="info-box">
              <h3>طراحی مدرن</h3>

              <p>
                رابط کاربری سایت با الهام از فروشگاه‌های مدرن و استانداردهای
                UI/UX طراحی شده است.
              </p>
            </div>

            <div className="info-box">
              <h3>توسعه حرفه‌ای</h3>

              <p>
                این پروژه با React و تکنولوژی‌های مدرن فرانت‌اند توسعه داده شده
                و در حال ارتقاء به Next.js است.
              </p>
            </div>
          </div>

          <div className="developer-box">
            <div>
              <span>توسعه دهنده</span>

              <h2>Mehrdad</h2>

              <p>Front-End Developer | <a href="https://www.codemehrdad.ir/" target="">Codemehrdad.ir</a></p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default About;
