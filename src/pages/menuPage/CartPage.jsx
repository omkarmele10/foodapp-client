import { FaTrash } from "react-icons/fa";
import useCart from "../../hook/useCart";
import { notify } from "../../Components/ToastNotification";
import { useContext, useState } from "react";
import { AuthContext } from "../../contexts/AuthProvider";
import { Link } from "react-router-dom";
import bannerImg from "../../../public/images/cartpageBannerImg.png"


const CartPage = () => {
  const [cart, refetch] = useCart();
  const { user } = useContext(AuthContext)
  const [cartItems, setCartItems] = useState([]);

  // calculate price
  const calculatePrice = (item) => {
    // console.log(item)
    return item.price * item.quantity;
  }

  const handleDecrease = (item) => {
    fetch(`https://foodapp-server-fs7m.onrender.com/carts/${item._id}`, {
      method: "PUT",
      headers: {
        "content-type": "application/json; charset=UTF-8"
      },
      body: JSON.stringify({ quantity: item.quantity - 1 })
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.message || 'Unable to update item quantity');
        }
        return data;
      })
      .then(() => {
        const updateCart = cartItems.map((cartItem) => {
          if (cartItem._id === item._id) {
            return {
              ...cartItem,
              quantity: cartItem.quantity - 1
            };
          }
          return cartItem;
        });
        setCartItems(updateCart);
        refetch();
      })
      .catch((error) => {
        notify('error', error.message || 'Unable to update item quantity');
      });
  }

  const handleIncrease = (item) => {
    fetch(`https://foodapp-server-fs7m.onrender.com/carts/${item._id}`, {
      method: "PUT",
      headers: {
        "content-type": "application/json; charset=UTF-8"
      },
      body: JSON.stringify({ quantity: item.quantity + 1 })
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.message || 'Unable to update item quantity');
        }
        return data;
      })
      .then(() => {
        const updateCart = cartItems.map((cartItem) => {
          if (cartItem._id === item._id) {
            return {
              ...cartItem,
              quantity: cartItem.quantity + 1
            };
          }
          return cartItem;
        });
        setCartItems(updateCart);
        refetch();
      })
      .catch((error) => {
        notify('error', error.message || 'Unable to update item quantity');
      });
  }
  const handleDelete = (item) => {
    fetch(`https://foodapp-server-fs7m.onrender.com/carts/${item._id}`, { method: "DELETE" })
      .then(res => res.json()).then(data => {
        if (data.message) {
          // give notification item is deleted
          refetch(); // refetch cart so that it will show updated cart length & cart items
          notify('success', 'Item has been deleted');
        }
      })
  }

  const cartSubTotal = cart?.reduce((total, item) => {
    return total + calculatePrice(item);
  }, 0);
  const orderTotal = cartSubTotal;
  return (
    <div className="section-container pt-10 ">
      <div className="bg-center  w-full overflow-hidden md:h-[45%vh]  " >
        <img
          src={bannerImg}
          alt="Banner"
          className="h-[40vh%]  md:w-full  object-cover"
        />
      </div>
      {/* table for cart */}
      <div>
        <div className="overflow-x-auto my-10">
          <table className="table">
            {/* head */}
            <thead className="bg-blue text-white">
              <tr>
                <th>S.N.</th>
                <th>Item</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Amount</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {/* row 1 */}
              {cart.map((item, index) => (
                <tr key={index}>
                  <td>
                    {/* items serial number */}
                    {index + 1}
                  </td>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                          <img
                            src={item.image}
                            alt="Avatar Tailwind CSS Component" />
                        </div>
                      </div>
                      <div>
                        <div className="font-bold">{item.name}</div>
                        {/* <div className="text-sm opacity-50">{item}</div> */}
                      </div>
                    </div>
                  </td>

                  <td>
                    <button className="btn btn-xs" onClick={() => handleDecrease(item)}>-</button>
                    <input type="number" value={item.quantity} readOnly className="w-10 mx-2 text-sm text-center overflow-hidden appearance-none" />
                    <button className="btn btn-xs" onClick={() => handleIncrease(item)}>+</button>
                  </td>
                  <td>{item.price}</td>
                  <td>{calculatePrice(item).toFixed(2)}</td>
                  <th>
                    <button className="btn btn-ghost text-red" onClick={() => handleDelete(item)}> <FaTrash /> </button>
                  </th>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* customer details */}
      <div className="flex flex-col md:flex-row my-12 justify-center items-center">
        <div className="md:w-1/3 space-y-3">
          <h3 className="font-medium">Customer Details</h3>
          <p>Name:{"  "}{user.displayName}</p>
          <p>Email:{"  "} {user.email}</p>
        </div>

        <div className="md:w-1/3 space-y-3">
          <h3 className="font-medium">Shipping Details</h3>
          <p>Total Items : <span className="text-red">{cart.length}</span></p>
          <p>Total Price : <span className="text-red">${orderTotal.toFixed(2)}</span></p>
          <Link to="/process-checkout">
            <button className="btn bg-blue text-white ">Proceed to Checkout</button>
          </Link>
        </div>
      </div>
    </div>
  )
}
export default CartPage
