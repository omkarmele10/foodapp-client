import { useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthProvider";
import { notify } from "../../Components/ToastNotification.jsx";

const Wishlist = () => {
    const { user, wishlist, toggleWishlist } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const handleAddToCart = (item) => {
        if (user && user?.email) {
            const cartItem = {
                menuItemId: item._id,
                name: item.name,
                recipe: item.recipe,
                image: item.image,
                price: item.price,
                quantity: 1,
                email: user.email,
            };

            fetch("https://foodapp-server-fs7m.onrender.com/carts", {
                method: "POST",
                headers: { 'content-type': "application/json" },
                body: JSON.stringify(cartItem),
            })
                .then(async (res) => {
                    const data = await res.json().catch(() => ({}));
                    if (!res.ok) {
                        throw new Error(data.message || "Unable to add item to cart");
                    }
                    if (data._id) {
                        toggleWishlist(item);
                        notify('success', 'Item Added to Cart');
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
            navigate('/signup', { state: { from: location } });
        }
    }
    return (
        <div className="min-h-screen bg-base-100 pt-24">
            <div className="section-container py-16">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue">Your Wishlist</p>
                        <h1 className="text-4xl font-bold">Loved dishes, all in one place</h1>
                    </div>
                    <p className="text-gray-600">{wishlist.length} saved item{wishlist.length === 1 ? "" : "s"}</p>
                </div>

                {wishlist.length === 0 ? (
                    <div className="mt-12 rounded-3xl border border-dashed border-slate-300 p-10 text-center">
                        <h2 className="text-2xl font-semibold">No items saved yet</h2>
                        <p className="mt-3 text-gray-600">Tap the heart on any menu item to save it for later.</p>
                        <Link to="/menu" className="btn bg-blue text-white mt-6">Browse Menu</Link>
                    </div>
                ) : (
                    <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                        {wishlist.map((item) => (
                            <div key={item._id} className="card bg-base-100 shadow-xl">
                                <figure>
                                    <img src={item.image} alt={item.name} className="h-50  object-cover" />
                                </figure>
                                <div className="card-body">
                                    <div className="flex items-start justify-between gap-3">
                                        <h2 className="card-title">{item.name}</h2>
                                        <button onClick={() => toggleWishlist(item)} className="btn btn-sm btn-outline btn-error">
                                            Remove
                                        </button>
                                    </div>
                                    <p className="text-sm text-gray-600">{item.recipe}</p>
                                    <div className="card-actions justify-between items-center mt-2">
                                        <span className="font-semibold text-blue">${item.price}</span>
                                        <button className="btn bg-blue text-white"
                                            onClick={() => handleAddToCart(item)}>
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Wishlist;
