import { createBrowserRouter } from "react-router-dom"
import Main from "../layout/Main";
import Home from "../pages/home/Home"
import Menu from "../pages/menuPage/Menu";
import Signup from "../Components/Signup"
import UpdateProfile from "../pages/Dashboard/UpdateProfile";
import CartPage from '../pages/menuPage/CartPage';
import DashboardLayout from "../layout/DashboardLayout";
import PrivateRoute from '../PrivateRoute/PrivateRoute';
import Users from "../pages/Dashboard/admin/Users";
import Login from '../Components/Login';
import AddMenu from '../pages/Dashboard/admin/addMenu';
import ManageItems from "../pages/Dashboard/admin/ManageItems";
import UpdateMenu from "../pages/Dashboard/admin/UpdateMenu";
import Payment from '../pages/menuPage/Payment';
import Order from '../pages/Dashboard/Order';
import OrderDetails from '../pages/Dashboard/OrderDetails';
import Offers from '../pages/home/Offers';
import Wishlist from '../pages/menuPage/Wishlist';


const router = createBrowserRouter([
    // users
    {
        path: "/",
        element: <Main />,
        children: [
            {
                path: "/",
                element: <Home />
            }, {
                path: "/menu",
                element: <Menu />
            }, {
                path: "/order",
                element: <Order />
            }, {
                path: "/order/:id",
                element: <OrderDetails />,
                loader: async ({ params }) => {
                    const token = localStorage.getItem("access-token");
                    const response = await fetch(`https://foodapp-server-fs7m.onrender.com/payments/${params.id}`, {
                        headers: {
                            authorization: `Bearer ${token}`,
                        },
                    });
                    if (!response.ok) {
                        throw new Response("Order not found", { status: response.status });
                    }
                    return response.json();
                }
            }, {
                path: "/offers",
                element: <Offers />
            }, {
                path: "/wishlist",
                element: (
                    <PrivateRoute>
                        <Wishlist />
                    </PrivateRoute>
                )
            }, {
                path: "/signup",
                element: <Signup />
            }, {
                path: "/login",
                element: <Login />
            }, {
                path: "/update-profile",
                element: <UpdateProfile />
            }, {
                path: "/cart-page",
                element: (
                    <PrivateRoute>
                        <CartPage />
                    </PrivateRoute>
                )
            }, {
                path: "/process-checkout",
                element: (
                    <PrivateRoute>
                        <Payment />
                    </PrivateRoute>
                )
            },
            // admin
            {
                path: "/dashboard",
                element: (
                    <PrivateRoute>
                        <DashboardLayout />
                    </PrivateRoute>

                ), children: [
                    {
                        path: 'users',
                        element: <Users />
                    },
                    {
                        path: 'add-menu',
                        element: <AddMenu />
                    },
                    {
                        path: 'manage-items',
                        element: <ManageItems />
                    },
                    {
                        path: 'update-menu/:id',
                        element: <UpdateMenu />,
                        loader: ({ params }) => fetch(`https://foodapp-server-fs7m.onrender.com/menu/${params.id}`)
                    }
                ]
            }
        ]
    },
]);
export default router;
