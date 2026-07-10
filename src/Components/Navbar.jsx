import { FaRegUser } from "react-icons/fa";
import { useContext, useEffect, useState } from "react";
import logo from "/logo.png"
import { AuthContext } from "../contexts/AuthProvider";
import Profile from './Profile';
import { NavLink, useNavigate } from "react-router-dom";
import useCart from "../hook/useCart";
import useAuth from "../hook/useAuth";
import useAdmin from "../hook/useAdmin";
import { notify } from "./ToastNotification";



const Navbar = () => {
    const { logOut } = useContext(AuthContext);
    const navigate = useNavigate();
    const [isSticky, setSticky] = useState(false);
    const { user } = useAuth();
    const [isAdmin] = useAdmin();
    const [cart, refetch] = useCart();
    // console.log(cart)
    const handleLogOut = () => { // from Profile.jsx
        logOut()
            .then(() => {
                notify('success', 'Logged Out');
                navigate('/')
            })
    }

    // console.log(user);
    // handling scroll of sticky navbar
    useEffect(() => {
        const handleScroll = () => {
            const offset = window.scrollY;
            if (offset > 80) setSticky(true);
            else setSticky(false)
        }
        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
        }
    }, [])
    return (
        <header className="max-w-screen-2xl container mx-auto fixed top-0 left-0 right-0 transition-all duration-400 ease-in-out">
            <div className={`navbar xl:px-24 ${isSticky ? "shadow-md bg-base-100 transition-all duration-400 ease-in-out" : ""}`}>
                <div className=" w-full navbar-start flex flex-row-reverse justify-between md:flex-row md:justify-start">
                    <div className="dropdown ">
                        <label tabIndex={0} className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="fixed right-4 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </label>
                        <ul tabIndex={0} className="-ml-45 menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow">
                            <li><NavLink to="/">Home</NavLink></li>
                            <li><NavLink to="/menu">Menu</NavLink></li>
                            <li><NavLink to="/offers">Offers</NavLink></li>
                            <hr />
                            <li>
                                <NavLink to="/cart-page">Cart <span className="badge badge-sm ml-2">{cart.length || 0}</span></NavLink>
                            </li>

                            {user && <li><NavLink to="/wishlist">Wishlist</NavLink></li>}
                            {user && <li><NavLink to="/order">Orders </NavLink></li>}
                            {user && <li><NavLink to="/update-profile">Update Profile</NavLink></li>}
                            {isAdmin && <li><NavLink to="/dashboard">Dashboard</NavLink></li>}
                            {!user && <button className="btn bg-blue rounded-full px-6 text-white flex items-center gap-2"
                                onClick={() => navigate("/login")}
                            >
                                <FaRegUser />Login
                            </button>}
                            {user && <button className="btn bg-red-600 rounded-2xl " onClick={handleLogOut}>
                                LogOut
                            </button>}
                        </ul>
                    </div>
                    <a href="/">
                        <img src={logo} alt="" width="100" height="100" className="rounded" />
                    </a>
                </div>
                <div className="navbar-center mr-70 hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        <li><NavLink to="/" end >Home</NavLink></li>
                        <li><NavLink to="/menu">Menu</NavLink></li>
                        {/* tabIndex allow navigation in website according to your order/index */}
                        <li><NavLink to="/offers">Offers</NavLink></li>
                    </ul>
                </div>
                <div className="hidden sm:flex navbar-end">
                    {/* cart items */}
                    <NavLink to="cart-page">
                        <div tabIndex={0} role="button" className="btn btn-ghost btn-circle mr-3 hidden lg:flex">
                            <div className="indicator">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /> </svg>
                                <span className="badge badge-sm indicator-item">{cart.length || 0}</span>
                            </div>
                        </div>
                    </NavLink>
                    {/* login btn  if user is logged in then show profile if not show login*/}
                    {
                        user ? <>
                            <Profile user={user} />
                        </>
                            : <button className="btn bg-blue rounded-full px-6 text-white flex items-center gap-2"
                                onClick={() => navigate("/login")}
                            > <FaRegUser />Login </button>
                    }

                </div>
            </div>
        </header >
    )
}
export default Navbar 
