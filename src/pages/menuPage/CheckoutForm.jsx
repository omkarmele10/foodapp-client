import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { FaPaypal } from 'react-icons/fa';
import { useEffect, useState } from 'react';
import useAuth from '../../hook/useAuth';
import useAxiosSecure from '../../hook/useAxiosSecure';
import { useNavigate } from 'react-router-dom';



export const CheckoutForm = ({ price, cart }) => {
    const navigate = useNavigate();
    const stripe = useStripe();
    const elements = useElements();
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();

    const [cardError, setCardError] = useState('');
    const [clientSecret, setClientSecret] = useState("");

    // Customer details state
    const [customerName, setCustomerName] = useState('');
    const [mobileNo, setMobileNo] = useState('');
    const [address, setAddress] = useState('');
    const [pincode, setPincode] = useState('');
    const [formError, setFormError] = useState('');
    useEffect(() => {
        if (!user) {
            navigate("/login"); // Redirect to login if user is not authenticated;
        }
    }, [user, navigate]);
    if (!user) {
        return null;
    }
    useEffect(() => {
        if (typeof price !== 'number' || price < 1) {
            // console.log("price is not a number")
            return;
        }

        axiosSecure.post("/create-payment-intent", { price })
            .then(res => {
                setClientSecret(res.data.clientSecret);
            })
            .catch(error => {
                console.log(error);
                setCardError("Unable to prepare payment. Please try again.");
            })
    }, [price, axiosSecure])

    const handleSubmit = async (event) => {
        event.preventDefault();

        // Validate customer details
        if (!customerName.trim() || !mobileNo.trim() || !address.trim() || !pincode.trim()) {
            setFormError("Please fill in all customer details");
            return;
        }

        // Validate mobile number (basic validation)
        if (!/^\d{10}$/.test(mobileNo.replace(/\D/g, ''))) {
            setFormError("Please enter a valid 10-digit mobile number");
            return;
        }

        setFormError("");

        if (!stripe || !elements || !clientSecret) {
            return;
        }
        const card = elements.getElement(CardElement);

        if (card == null) {
            return;
        }
        const { error, paymentMethod } = await stripe.createPaymentMethod({
            type: 'card',
            card,
        });

        if (error) {
            console.log('[error]', error);
            setCardError(error.message);
            return;
        } else {
            setCardError("");
            console.log('[PaymentMethod]', paymentMethod);
        }
        //  
        const { paymentIntent, error: confirmError } = await stripe.confirmCardPayment(
            clientSecret,
            {

                payment_method: {
                    card: card,
                    billing_details: {
                        name: user?.displayName || "anonymous",
                        email: user?.email || "unknown"
                    },
                },
            });
        // console.log(user);
        if (confirmError) {
            console.log(confirmError)
            setCardError(confirmError.message);
            return;
        }
        // console.log(paymentIntent)
        if (paymentIntent?.status === "succeeded") {
            // console.log(paymentIntent.id);
            setCardError(`Your transaction id is ${paymentIntent.id}`)
            const paymentInfo = {
                email: user.email,
                transitionId: paymentIntent.id,
                price,
                quantity: cart.length,
                status: "Ordered",
                itemName: cart.map((item) => item.name),
                cartItems: cart.map((item) => item._id),
                customerName,
                mobileNo,
                address,
                pincode
            }
            // console.log(paymentInfo)
            // send info to backend
            axiosSecure.post("/payments", paymentInfo).then(res => {
                // console.log(res.data)
                navigate("/order")
                notify('success', 'Payment successful')
            })
        }
    }

    return (
        <div className="flex flex-col lg:flex-row justify-start gap-8">
            {/* Left side - Customer Details Form */}
            <div className="lg:w-1/3 w-full space-y-3 card bg-base-100 shadow-2xl px-4 py-8">
                <h4 className="text-lg text-green font-semibold">Delivery Details</h4>

                <div className="form-control">
                    <label className="label">
                        <span className="label-text">Full Name</span>
                    </label>
                    <input
                        type="text"
                        placeholder="Enter your name"
                        className="input input-bordered"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                    />
                </div>

                <div className="form-control">
                    <label className="label">
                        <span className="label-text">Mobile Number</span>
                    </label>
                    <input
                        type="tel"
                        placeholder="10-digit mobile number"
                        className="input input-bordered"
                        value={mobileNo}
                        onChange={(e) => setMobileNo(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    />
                </div>

                <div className="form-control">
                    <label className="label">
                        <span className="label-text">Address</span>
                    </label>
                    <textarea
                        placeholder="Enter your address"
                        className="textarea textarea-bordered"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        rows="3"
                    ></textarea>
                </div>

                <div className="form-control">
                    <label className="label">
                        <span className="label-text">Pincode</span>
                    </label>
                    <input
                        type="text"
                        placeholder="6-digit pincode"
                        className="input input-bordered"
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    />
                </div>

                {formError && <p className='text-red-500 text-sm'>{formError}</p>}
            </div>

            {/* Middle - Order Summary */}
            <div className="lg:w-1/3 w-full space-y-3 card bg-base-100 shadow-2xl px-4 py-8">
                <h4 className="text-lg text-green font-semibold">Order Summary</h4>
                <div className="divider"></div>
                <p className="flex justify-between"><span>Total Price:</span> <span className="font-bold">${price}</span></p>
                <p className="flex justify-between"><span>Number of Items:</span> <span className="font-bold">{cart.length}</span></p>
                <div className="divider"></div>
                <div className="max-h-40 overflow-y-auto">
                    {cart.map((item) => (
                        <div key={item._id} className="flex justify-between text-sm py-1">
                            <span>{item.name}</span>
                            <span>${item.price}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right side - Payment Form */}
            <div className="lg:w-1/3 w-full space-y-3 card bg-base-100 shadow-2xl px-4 py-8">
                <h4 className="text-lg text-green font-semibold">Process your payment</h4>
                <p className="text-sm">Credit/Debit Card</p>

                {/* stripe form */}
                <form onSubmit={handleSubmit}>

                    <CardElement
                        options={{
                            style: {
                                base: {
                                    fontSize: '16px',
                                    color: '#424770',
                                    '::placeholder': {
                                        color: '#aab7c4',
                                    },
                                },
                                invalid: {
                                    color: '#9e2146',
                                },
                            },
                        }}
                    />
                    <button type="submit" disabled={!stripe || !clientSecret}
                        className='btn btn-sm mt-5 bg-blue hover:bg-blue-900 btn-primary w-full'
                    >
                        Pay
                    </button>
                </form>
                {cardError && <p className='text-red-500 text-sm'>{cardError}</p>}

                {/* paypal */}
                <div className='mt-3 text-center'>
                    <hr />
                    <button type="submit"
                        className='btn btn-sm mt-5 bg-blue  hover:bg-blue-900 '>
                        <FaPaypal /> Pay with PayPal
                    </button>
                </div>
            </div>
        </div>
    )
}
