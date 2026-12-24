import React, { useContext, useEffect, useState } from 'react';
import { ThemeContext } from '../../context/reducer/ThemeContext';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';
import { Link, NavLink, useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategory } from '../../redux/slice/category.slice';
import { useSearchCourseQuery } from '../../redux/api/course.api';
import { logout, verifyUser } from '../../redux/slice/auth.slice';


function Header(props) {

    const [searchText, setSearchText] = useState('');

    const { user } = useSelector((state) => state.user);
    console.log("useruseruser", user);


    const navigate = useNavigate()

    const theme = useContext(ThemeContext)
    console.log("Themmmmeeeeeeeee");
    console.log(theme);

    const categoryData = useSelector((state) => state.category)

    console.log(categoryData);
    const dispatch = useDispatch()

    const {
        data: searchData,
        isError,
        isLoading
    } = useSearchCourseQuery(searchText)

    const handleSearch = (e) => {
        e.preventDefault();

        const search = searchText;

        window.location.href = search
            ? `/courses?search=${search}`
            : '/courses';
    };


    const handleLogout = async () => {
        const result = await dispatch(logout());

        if (logout.fulfilled.match(result)) {
            navigate("/login");
        }
    };

    useEffect(() => {
        dispatch(fetchCategory())
        dispatch(verifyUser());
    }, [])

    const fCat = (categoryData?.category || []).filter(
        (v) => v.parent_category_id == null
    )

    console.log(fCat);

    return (


        <header className="navbar-sticky header-static">
            {/* Logo Nav START */}
            <nav className="navbar navbar-expand-xl">
                <div className="container-fluid px-3 px-xl-5">
                    {/* Logo START */}
                    <NavLink to={`/`} className="navbar-brand" >
                        {
                            theme.theme === 'dark' ?
                                <img className="light-mode-item navbar-brand-item" src="assets/images/logo_white.png" alt="logo" />

                                :
                                <img className="light-mode-item navbar-brand-item" src="assets/images/logo.svg" alt="logo" />
                        }

                    </NavLink>
                    {/* Logo END */}
                    {/* Responsive navbar toggler */}
                    <button className="navbar-toggler ms-auto" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse" aria-controls="navbarCollapse" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-animation">
                            <span />
                            <span />
                            <span />
                        </span>
                    </button>
                    {/* Main navbar START */}
                    <div className="navbar-collapse w-100 collapse" id="navbarCollapse">
                        {/* Nav category menu START */}
                        <ul className={"navbar-nav navbar-nav-scroll me-auto"}>
                            {/* Nav item 1 Demos */}
                            <li className="nav-item dropdown dropdown-menu-shadow-stacked">
                                <a className={theme.theme === 'dark' ? 'bodyBG nav-link bg-primary bg-opacity-10 rounded-3 text-primary px-3 py-3 py-xl-0' : `nav-link bg-primary bg-opacity-10 rounded-3 text-primary px-3 py-3 py-xl-0`} href="#" id="categoryMenu" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false"><i className={theme.theme === 'dark' ? ' bodyBG bi bi-ui-radios-grid me-2' : `bi bi-ui-radios-grid me-2`} /><span className={theme.theme === 'dark' ? 'bodyBG' : ``}>


                                    Category

                                </span></a>
                                <ul className={theme.theme == 'dark' ? `bodyBG dropdown-menu` : "dropdown-menu"} aria-labelledby="categoryMenu">
                                    {
                                        fCat.map((v, i) => {
                                            const sCat = categoryData?.category?.filter((v1) => v._id === v1.parent_category_id)
                                            console.log(sCat);

                                            return (
                                                <li className={theme.theme == 'dark' ? `bodyBG dropdown-submenu dropend` : "dropdown-submenu dropend"}>
                                                    <NavLink to={`/courses/${v._id}`} className={sCat.length > 0 ? 'dropdown-item dropdown-toggle' : 'dropdown-item'}>
                                                        {v.name}
                                                    </NavLink>

                                                    <ul className="dropdown-menu dropdown-menu-start" data-bs-popper="none">
                                                        {
                                                            sCat &&
                                                            sCat.map(v2 => {
                                                                const tCat = categoryData?.category?.filter((v3) => v2._id === v3.parent_category_id)
                                                                console.log(tCat);
                                                                return (
                                                                    <li className={theme.theme == 'dark' ? `bodyBG dropdown-submenu dropend` : "dropdown-submenu dropend"}>
                                                                        <NavLink to={`/courses/${v2._id}`} className={tCat.length > 0 ? 'dropdown-item dropdown-toggle' : 'dropdown-item'} href="#">
                                                                            {v2.name}
                                                                        </NavLink>

                                                                        <ul className="dropdown-menu dropdown-menu-start" data-bs-popper="none">
                                                                            {
                                                                                tCat &&
                                                                                tCat.map(v4 => {

                                                                                    return (
                                                                                        <li className={theme.theme == 'dark' ? `bodyBG dropdown-submenu dropend` : "dropdown-submenu dropend"}>
                                                                                            <NavLink to={`/courses/${v4._id}`} className='dropdown-item' href="#">
                                                                                                {v4.name}
                                                                                            </NavLink>



                                                                                        </li>
                                                                                    )
                                                                                })


                                                                            }

                                                                        </ul>

                                                                    </li>
                                                                )
                                                            })

                                                        }

                                                    </ul>

                                                </li>
                                            )

                                        })


                                    }


                                </ul>
                            </li>
                        </ul>
                        {/* Nav category menu END */}
                        {/* Nav Main menu START */}
                        <ul className="navbar-nav navbar-nav-scroll me-auto">
                            {/* Nav item 1 Demos */}
                            <li className="nav-item dropdown">

                                <Link to="/about" className={theme.theme == 'dark' ? `spanText nav-link  active` : "nav-link  active"}>About </Link>

                            </li>

                            <li className="nav-item dropdown">

                                <Link to="/courses" className={theme.theme === 'dark' ? `spanText nav-link ` : "nav-link "}>Courses</Link>
                            </li>
                            <li className="nav-item dropdown">

                                <Link to='/cart' className={theme.theme == 'dark' ? `spanText nav-link ` : "nav-link "}>Cart</Link>


                            </li>

                            <li>
                                <Link to='/wishlist' className={theme.theme == 'dark' ? `spanText nav-link ` : "nav-link "}>Wishlist</Link>
                            </li>

                            <li>
                                <Link to='/checkout' className={theme.theme == 'dark' ? `spanText nav-link ` : "nav-link "}>Checkout</Link>
                            </li>

                            <li>
                                <Link to='/contact' className={theme.theme == 'dark' ? `spanText nav-link ` : "nav-link "}>Contact Us</Link>
                            </li>

                            <li>
                                <Link to='/faqs' className={theme.theme == 'dark' ? `spanText nav-link ` : "nav-link "}>FAQs</Link>
                            </li>



                        </ul>
                        {/* Nav Main menu END */}
                        {/* Nav Search START */}
                        <div className="nav my-3 my-xl-0 px-4 flex-nowrap align-items-center">
                            <div className="nav-item w-100">
                                <form className="position-relative" onSubmit={handleSearch}>
                                    <input className="form-control pe-5 bg-transparent"
                                        type="search"
                                        placeholder="Search"
                                        aria-label="Search"
                                        value={searchText}
                                        onChange={(e) => setSearchText(e.target.value)}
                                    />
                                    <button className="btn bg-transparent px-2 py-0 position-absolute top-50 end-0 translate-middle-y" type="submit"><i className="fas fa-search fs-6 " /></button>
                                </form>
                            </div>
                        </div>
                        {/* Nav Search END */}
                    </div>

                    {user ? (
                        <li>
                            <button
                                className="dropdown-item bg-danger-soft-hover"
                                onClick={handleLogout}
                            >
                                <i className="bi bi-power fa-fw me-2" />
                                Sign Out
                            </button>
                        </li>
                    ) : (
                        <li>
                            <Link to="/login" className="dropdown-item">
                                <i className="bi bi-box-arrow-in-right fa-fw me-2" />
                                Login
                            </Link>
                        </li>
                    )}



                    {/* Main navbar END */}
                    {/* Profile START */}
                    <div className="dropdown ms-1 ms-lg-0">
                        <a className="avatar avatar-sm p-0" href="#" id="profileDropdown" role="button" data-bs-auto-close="outside" data-bs-display="static" data-bs-toggle="dropdown" aria-expanded="false">
                            <img className="avatar-img rounded-circle" src="assets/images/avatar/01.jpg" alt="avatar" />
                        </a>
                        <ul className={theme.theme == 'dark' ? `bodyBG dropdown-menu dropdown-animation dropdown-menu-end shadow pt-3` : "dropdown-menu dropdown-animation dropdown-menu-end shadow pt-3"} aria-labelledby="profileDropdown">
                            {/* Profile info */}
                            <li className="px-3">
                                <div className="d-flex align-items-center">
                                    {/* Avatar */}
                                    <div className="avatar me-3">
                                        <img className="avatar-img rounded-circle shadow" src="assets/images/avatar/01.jpg" alt="avatar" />
                                    </div>
                                    <div>
                                        <a className="h6" href="#">Lori Ferguson</a>
                                        <p className="small m-0">example@gmail.com</p>
                                    </div>
                                </div>
                                <hr />
                            </li>
                            {/* Links */}
                            <li><a className="dropdown-item" href="#"><i className="bi bi-person fa-fw me-2" />Edit Profile</a></li>
                            <li><a className="dropdown-item" href="#"><i className="bi bi-gear fa-fw me-2" />Account Settings</a></li>
                            <li><a className="dropdown-item" href="#"><i className="bi bi-info-circle fa-fw me-2" />Help</a></li>



                            {/* {user ? (
                                <li>
                                    <button
                                        className="dropdown-item bg-danger-soft-hover"
                                        onClick={handleLogout}
                                    >
                                        <i className="bi bi-power fa-fw me-2" />
                                        Sign Out
                                    </button>
                                </li>
                            ) : (
                                <li>
                                    <Link to="/login" className="dropdown-item">
                                        <i className="bi bi-box-arrow-in-right fa-fw me-2" />
                                        Login
                                    </Link>
                                </li>
                            )} */}
                            <li> <hr className="dropdown-divider" /></li>
                            {/* Dark mode switch START */}
                            <li>
                                <FormControlLabel
                                    control={<Switch
                                        onChange={theme.changTheme} />}
                                    label="Change Theme" />
                            </li>
                            {/* Dark mode switch END */}
                        </ul>
                    </div>
                    {/* Profile START */}
                </div>
            </nav>
            {/* Logo Nav END */}
        </header>

    )
}

export default Header;
