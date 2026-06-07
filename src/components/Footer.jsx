
import React from 'react'
import { Link } from 'react-router-dom'
// import './footer.css'

function Footer() {
    return (
        <footer className='footer'>

            <div className='footer-top'>

                <div className='footer-brand'>
                    <h2>ناین شاپ</h2>
                    <p>
                        فروشگاه اینترنتی ناین شاپ، مرجع خرید انواع موبایل،
                        لپ‌تاپ، ساعت هوشمند و تجهیزات دیجیتال با بهترین قیمت.
                    </p>

                    <div className='socials'>
                        <a href="#">Instagram</a>
                        <a href="#">Telegram</a>
                        <a href="#">YouTube</a>
                    </div>
                </div>

                <div className='footer-links'>
                    <h3>دسترسی سریع</h3>

                    <Link to="/">خانه</Link>
                    <Link to="/category/mobile">موبایل</Link>
                    <Link to="/category/laptop">لپ تاپ</Link>
                    <Link to="/category/smartwatch">ساعت هوشمند</Link>
                    <Link to="/articles">مقالات</Link>
                </div>

                <div className='footer-links'>
                    <h3>خدمات مشتریان</h3>

                    <a href="#">پیگیری سفارش</a>
                    <a href="#">قوانین سایت</a>
                    <a href="#">حریم خصوصی</a>
                    <a href="#">پشتیبانی</a>
                    <a href="#">سوالات متداول</a>
                </div>

                <div className='footer-newsletter'>
                    <h3>خبرنامه</h3>

                    <p>
                        برای دریافت تخفیف‌ها و جدیدترین محصولات ایمیل خود را وارد کنید.
                    </p>

                    <div className='newsletter-box'>
                        <input type="email" placeholder='ایمیل شما...' />
                        <button>ثبت</button>
                    </div>
                </div>

            </div>

            <div className='footer-bottom'>
                <p className='text-en'>
                    تمامی حقوق برای 9Shop محفوظ است © 2026
                </p>
            </div>

        </footer>
    )
}

export default Footer