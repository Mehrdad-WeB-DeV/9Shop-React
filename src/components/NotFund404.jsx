import React from 'react'
import Footer from './Footer'
import Header from './Header'

function NotFund404() {
  return (
    <>
      <Header />
      <div className='empty-cart-page'>
        <h2>
          خطای 404
        </h2>
        <h5 >صفحه مورد نظر یافت نشد.</h5>
      </div>
      <Footer />
    </>
  )
}

export default NotFund404