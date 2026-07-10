import { useContext } from "react";
import { FaUserCircle } from "react-icons/fa";
import { AuthContext } from "../contexts/AuthProvider";
import { NavLink, useNavigate } from 'react-router-dom';
import { notify } from "./ToastNotification";
import useAdmin from "../hook/useAdmin";


const Profile = ({ user }) => {
    const navigate = useNavigate();
    const { logOut } = useContext(AuthContext);
    const [isAdmin, isAdminLoading] = useAdmin();

    const handleLogOut = () => {
        logOut()
            .then(() => {
                notify('success', 'Logged Out');
                navigate('/')
            })
    }
    return (
        <div className="drawer drawer-end z-10">
            <input id="my-drawer-5" type="checkbox" className="drawer-toggle" />
            <div className="drawer-content">
                {/* Page content here */}
                <label htmlFor="my-drawer-5" className="drawer-button btn btn-circle avatar btn-ghost">
                    <div className="w-10 rounded-full ">
                        {
                            user?.photoURL ?
                                <img
                                    alt="profile pic"
                                    src={user.photoURL} />
                                : <FaUserCircle className="w-10 h-10 " />

                        }
                    </div>
                </label>
            </div>
            <div className="drawer-side">
                <label htmlFor="my-drawer-5" aria-label="close sidebar" className="drawer-overlay"></label>
                <ul className="flex flex-col justify-between menu bg-base-200 min-h-full w-65 p-4 ">
                    <div>
                        <li><NavLink to="/update-profile">Update Profile</NavLink></li>
                        <li><NavLink to="/wishlist">Wishlist</NavLink></li>
                        <li><NavLink to="/order">Orders </NavLink></li>
                        {isAdmin && <li><NavLink to="/dashboard">Dashboard</NavLink></li>}
                    </div>
                    <li>
                        <button className="btn bg-red-600 rounded-2xl " onClick={handleLogOut}>
                            LogOut
                        </button>
                    </li>
                </ul>
            </div>
        </div>
    )
}
export default Profile
