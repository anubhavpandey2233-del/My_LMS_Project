import React, { useContext } from 'react';
import Contact from '../container/Contact';
import Home from '../container/Home/Home';
import { Route, Routes } from 'react-router';
import Header from '../component/Header/Header';
import Footer from '../component/Footer/Footer';
import { ThemeContext } from '../context/reducer/ThemeContext';
import About from '../container/About';
import AllCoursesList from '../container/AllCoursesList';
import Cart from '../container/Cart';
import Wishlist from '../container/Wishlist';
import Checkout from '../container/Checkout';
import Faqs from '../container/Faqs';
import CourseDetail from '../container/CourseDetail';
import Chat from '../container/Chat';

function UserRoutes(props) {
    const theme = useContext(ThemeContext)
    return (
        <div className={theme.theme}>
            <Header />
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/about' element={<About />} />
                <Route path='/courses/:id' element={<AllCoursesList />} />
                <Route path='/courses' element={<AllCoursesList />} />
                <Route path='/cart' element={<Cart />} />
                <Route path='/wishlist' element={<Wishlist />} />
                <Route path='/checkout' element={<Checkout />} />
                <Route path='/course-detail/:id' element={<CourseDetail/>}/>
                <Route path='/faqs' element={<Faqs />} />
                <Route path='/contact' element={<Contact />} />
                <Route path='/socket' element={<Chat/>}/>
            </Routes>
            <Footer />
        </div>
    );
}

export default UserRoutes;