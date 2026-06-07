import React, { useEffect, useState } from 'react'
import Header from './Header'
import products from './product'
import baaner from '../../src/assets/laptoptofasus.png'
import { Link } from 'react-router-dom';
import Footer from './Footer';
import img1 from '../assets/banner1.jpg'
import img2 from '../assets/banner2.jpg'
import img3 from '../assets/banner3.jpg'
import img4 from '../assets/banner4.jpg'
// import { useNavigate } from 'react-router-dom';


function HomePage() {

  const smartwatch = products.filter(i => i.category === 'smartwatch').slice(0, 5);
  const laptop = products.filter(i => i.category === 'laptop').slice(0, 5);
  const mobile = products.filter(i => i.category === 'mobile').slice(0, 5);
  // const modfashion = products.filter(i => i.category === '');
  // const navigate = useNavigate()
  console.log(smartwatch)

  const images = [
    img1,
    img2,
    img3,
    img4
  ]

  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(prev => (prev + 1) % images.length)
    }, 3000)

    return () => clearInterval(timer)
  }, [])

  const next = () => {
    setIndex(prev => (prev + 1) % images.length)
  }

  const prev = () => {
    setIndex(prev => (prev - 1 + images.length) % images.length)
  }



  return (
    < >
      <Header />

      <div className='bannerstart'>
        <div>
          <h2>
            لپ‌تاپ ایسوس مدل
          </h2>
          <h4>TUF Gaming A14 FA401UV</h4>
          <p>لپ‌تاپ TUF Gaming A14 FA401UV ایسوس، یکی از محبوب‌ترین لپ‌تاپ‌های رده TUF این شرکت است.
            پردازنده AMD Ryzen 7 HS 8845 با حافظه کش ۲۴ مگابایت، لپ‌تاپ حتی سنگین‌ترین پردازش‌ها
            را نیز با سرعت بالایی انجام می‌دهد. کارت گرافیک ۸ گیگابایتی انویدیا GeForce RTX 4050 نیز کیفیت اجرای بازی‌ها را به سطح جدیدی ارتقا می‌دهد.
            بالابودن عمر باتری، رفرش ریت ۱۶۵ هرتزی صفحه‌نمایش و اجرای بازی‌ها با کیفیت 1600p، از دیگر نقاط قوت مهم لپ‌تاپ TUF Gaming A14 FA401UV هستند.
          </p>
        </div>
        <img src={baaner} alt="" />
      </div>


      <div className="slider">
        <button className="nav left" onClick={prev}>›</button>
        <img src={images[index]} alt="slider" />
        <button className="nav right" onClick={next}>‹</button>
      </div>


      <div className='subcat'>

        <div className='show4cat'>
          <div className='seeall'>
            <Link to="/category/laptop">
              مشاهده همه
            </Link>
          </div>
          <div className='product4'>
            {laptop.map(item => {
              return (
                <Link key={item.id} to={`/category/${item.category}/${item.title}`}>
                  <div >
                    <img src={item.image} alt="" />
                    <h6>{item.title}</h6>
                    <span>{item.price.toLocaleString()}</span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>

        <div className='show4cat'>
          <div className='seeall'>
            <Link to="/category/mobile">
              مشاهده همه
            </Link>
          </div>
          <div className='product4'>
            {mobile.map(item => {
              return (
                <Link key={item.id} to={`/category/${item.category}/${item.title}`}>
                  <div >
                    <img src={item.image} alt="" />
                    <h6>{item.title}</h6>
                    <span>{item.price.toLocaleString()}</span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>

        <div className='show4cat'>
          <div className='seeall'>
            <Link to='/category/smartwatch'>
              مشاهده همه
            </Link>
          </div>
          <div className='product4'>
            {smartwatch.map(item => {
              return (
                <Link key={item.id} to={`/category/${item.category}/${item.title}`}>
                  <div >
                    <img src={item.image} alt="" />
                    <h6>{item.title}</h6>
                    <span>{item.price.toLocaleString()}</span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </div>

      <div className='minbanner'>
        <img src='https://www.technolife.com/image/banner_FirstTwinBanners_Aw5ddC_440fb0c3-a8c4-4bad-99fc-66c69ef3e05f.png' alt="" />
        <img src="https://www.technolife.com/image/banner_FirstTwinBanners_Fgq6te_90be6c83-6073-4bb5-bde0-08e9a3b6c11c.png" alt="" />
      </div>
      <Footer />
    </>
  )
}

export default HomePage