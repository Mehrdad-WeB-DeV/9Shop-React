import './App.css'
import React, { useState } from 'react'
import { Route, Routes, useSearchParams } from 'react-router-dom'
import HomePage from './components/HomePage'
import NotFund404 from './components/NotFund404'
import Login from './components/Login'
import Articles from './components/Articles'
import Category from './components/Category'
import Cart from './components/Cart'
import CartProvider from './components/CartProvider'
import CartPage from './components/CartPage'
import Footer from './components/Footer'
import UserProfile from './components/UserProfile'
import About from './components/About'

function App() {

    const [islogin, setIslogin] = useState(() => {
        const saved = localStorage.getItem('islogin')
        return saved === 'true' ? true : true
    });
    const getlogin = (value) => {
        setIslogin(value)
    }
    return (
        <>

            <CartProvider>
                <Routes >
                    <Route path='/login' element={<Login sendToParent={getlogin} />} />
                    <Route path='/' element={islogin ? <HomePage /> : <Login sendToParent={getlogin} />} />
                    <Route path="/category/:CategoryName" element={islogin ? <Category /> : <NotFund404 />} />
                    <Route path='/category/:CategoryName/:title' element={
                        <Cart />
                    } />
                    <Route path='/articles' element={<Articles />} />
                    <Route path='/profile' element={<UserProfile/>}/>
                    <Route path='/about' element={<About/>}/>
                    {/* <Route path='/cartbox' element={<CartProvider />} /> */}
                    <Route path='/buybox' element={<CartPage/>}/>
                    <Route path='*' element={<NotFund404 />} />

                </Routes>   
                
            </CartProvider>

        </>
    )
}

export default App






// import './App.css';
// import React, { useState, useEffect } from 'react'; // useState و useEffect را اینجا هم لازم داریم برای islogin
// import { Route, Routes } from 'react-router-dom';

// // کامپوننت‌های صفحات
// import HomePage from './components/HomePage';
// import NotFund404 from './components/NotFund404';
// import Login from './components/Login';
// import Articles from './components/Articles';
// import Category from './components/Category';
// import Cart from './components/Cart';

// // وارد کردن CartProvider از فایل جداگانه
// import { CartProvider } from './components/CartContext'; // فرض می‌کنیم CartContext.jsx در پوشه context است

// function App() {
//     // // مدیریت وضعیت ورود کاربر
//     // const [islogin, setIslogin] = useState(() => {
//     //     const saved = localStorage.getItem('islogin');
//     //     // اصلاح مقداردهی اولیه islogin
//     //     return saved === 'true';
//     // });

//     // // تابع برای به‌روزرسانی وضعیت ورود از کامپوننت Login
//     // const getlogin = (value) => {
//     //     setIslogin(value);
//     //     localStorage.setItem('islogin', value); // ذخیره در localStorage هنگام تغییر
//     // };

//     return (
//         // CartProvider کل بخش Routes را در بر می‌گیرد تا سبد خرید در همه صفحات در دسترس باشد
//         <CartProvider>
//             <Routes>
//                 {/* مسیر ورود */}
//                 <Route path='/login' element={<Login sendToParent={getlogin} />} />

//                 {/* مسیر اصلی: اگر لاگین باشد HomePage، در غیر این صورت به صفحه Login هدایت شود */}
//                 <Route path='/' element={islogin ? <HomePage /> : <Login />} />

//                 {/* مسیر دسته‌بندی محصولات */}
//                 <Route path="/category/:CategoryName" element={islogin ? <Category /> : <NotFund404 />} />

//                 {/* مسیر جزئیات محصول و سبد خرید (اینجا فقط Cart را نشان می‌دهیم) */}
//                 {/* دیگر نیازی به Provider اینجا نیست چون سراسری شده */}
//                 <Route path='/category/:CategoryName/:title' element={islogin ? <Category /> : <NotFund404 />} /> {/* یا یک کامپوننت PageDetails */}

//                 {/* مسیر مقالات */}
//                 <Route path='/articles' element={islogin ? <Articles /> : <NotFund404 />} />

//                 {/* مسیر خطای 404 */}
//                 <Route path='*' element={<NotFund404 />} />
//             </Routes>
//         </CartProvider>
//     );
// }
