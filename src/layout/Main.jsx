import { Outlet, useLocation } from "react-router-dom"
import Navbar from "../Components/Navbar"
import Footer from "../Components/Footer"
import { useContext } from "react"
import { AuthContext } from "../contexts/AuthProvider"
import LoadingSpinner from "../Components/LoadingSpinner"
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import ScrollToTop from "./ScrollToTop"
import AssistantChat from "../Components/AssistantChat"

const Main = () => {
    const { loading } = useContext(AuthContext);
    const location = useLocation();
    const hideShell = location.pathname.startsWith('/dashboard');
    return (
        <div>
            {loading ? (
                <LoadingSpinner />
            ) : (
                <div>
                    <ScrollToTop />
                    {!hideShell && <Navbar />}
                    <div className="min-h-screen">
                        <Outlet />
                    </div>
                    {!hideShell && <Footer />}
                    {!hideShell && <AssistantChat />}
                </div>
            )}
            <ToastContainer
                position="top-right"
                autoClose={3000}
                style={{ top: "90px", zIndex: 99999 }}
            />
        </div>
    )
}
export default Main
