import { useContext } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { FaHeart, FaRegHeart } from "react-icons/fa"
import { AuthContext } from '../contexts/AuthProvider';
import Swal from 'sweetalert2'
import { notify } from "./ToastNotification.jsx";

const Cards = ({ item }) => {
    const { name, image, price, recipe, _id } = item;
    const { user, toggleWishlist, isWishlisted } = useContext(AuthContext)
    const isItemWishlisted = isWishlisted(_id);

    const navigate = useNavigate();
    const location = useLocation();


    const handleAddToCart = (item) => {
        if (user && user?.email) {
            const cartItem = {
                menuItemId: item._id,
                name,
                recipe,
                quantity: 1,
                image,
                price,
                email: user.email
            };

            fetch("https://foodapp-server-fs7m.onrender.com/carts", {
                method: "POST",
                headers: { 'content-type': "application/json" },
                body: JSON.stringify(cartItem)
            })
                .then(async (res) => {
                    const data = await res.json().catch(() => ({}));

                    if (!res.ok) {
                        throw new Error(data.message || "Unable to add item to cart");
                    }

                    if (data._id) {
                        Swal.fire({
                            title: "Item Added to Cart",
                            icon: "success",
                            draggable: true
                        });
                    } else if (data.message) {
                        notify('error', data.message);
                    }
                })
                .catch((error) => {
                    console.error(error);
                    notify('error', error.message || 'Unable to add item to cart');
                });
        } else {
            notify('error', 'Please Login to add Item !');
            navigate('/signup', { state: { from: location } })
        }
    }
    const handleHeartClick = (event) => {
        event.preventDefault();
        event.stopPropagation();

        if (user && user?.email) {
            toggleWishlist(item);
            notify('success', isItemWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
            return;
        }

        notify('error', 'Please Login to save Item !');
        navigate('/login', { state: { from: location } });
    }

    return (
        <div className="card shadow-xl relative bg-base-200 border border-gray-800  mr-5 md:my-5 ">
            <div className={`gap-1 absolute right-2 top-2 p-4 heartStar bg-blue z-10 ${isItemWishlisted ? "text-rose-500" : "text-white"}`}
                onClick={handleHeartClick}
            >
                {isItemWishlisted ? <FaHeart className="h-5 w-5 cursor-pointer" /> : <FaRegHeart className="h-5 w-5 cursor-pointer" />}
            </div>
            <Link >
                <figure>
                    <img
                        src={item.image}
                        className="hover:scale-105 transition-all duration-200  h-35 md:h-52 p-2  "
                        alt="img" />
                </figure>
            </Link>
            <div className="card-body">
                <h2 className="card-title">{item.name}</h2>
                <p className="">{item.recipe}</p>
                <div className="card-actions justify-between items-center mt-2" >
                    <h5 className="font-semibold"><span className="text-sm text-red">$</span>{item.price}</h5>
                    <button className="btn bg-blue text-white"
                        onClick={() => handleAddToCart(item)}>
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    )

}
export default Cards
