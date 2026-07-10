

import { Elements } from '@stripe/react-stripe-js'
import { loadStripe } from '@stripe/stripe-js'
import { CheckoutForm } from './CheckoutForm'
import useCart from '../../hook/useCart'
const stripePromise = loadStripe(import.meta.env.VITE_Stripe_PK)
const Payment = () => {
    const [cart] = useCart();
    // console.log(import.meta.env.VITE_Stripe_PK)
    const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);
    const totalPrice = parseFloat(cartTotal.toFixed(2))

    return (
        <div className="max-w-screen-2xl container mx-auto xl:px-24 px-4 py-28">
            <Elements stripe={stripePromise}>
                <CheckoutForm price={totalPrice} cart={cart} />
            </Elements>
        </div>
    )
}
export default Payment