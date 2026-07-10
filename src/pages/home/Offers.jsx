const offers = [
    {
        title: "HDFC Credit Card",
        offer: "Flat 5% off",
        description: "Enjoy a flat 5% discount on your order with HDFC credit cards. Valid on orders above ₹599.",
        accent: "from-indigo-500 to-blue-500"
    },
    {
        title: "SBI Credit Card",
        offer: "Flat 8% off",
        description: "Get an extra flat 8% off on SBI credit cards for a limited time on all prepaid purchases.",
        accent: "from-emerald-500 to-green-500"
    },
    {
        title: "Rupay Debit Cards",
        offer: "Flat 2% off",
        description: "Using all Rupay debit cards get a flat 2% instant discount on dine-in and takeaway orders.",
        accent: "from-amber-500 to-orange-500"
    },
    {
        title: "Axis Bank Cards",
        offer: "Buy 1 Get 1 Free",
        description: "Celebrate with a complimentary item on Axis Bank offers for orders above ₹999.",
        accent: "from-pink-500 to-rose-500"
    }
];

const Offers = () => {
    return (
        <div className="min-h-screen bg-base-100 pt-24">
            <div className="section-container py-16">
                <div className="text-center max-w-3xl mx-auto space-y-4">
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue">Exclusive Offers</p>
                    <h1 className="text-4xl md:text-5xl font-bold">Enjoy amazing savings on every bite</h1>
                    <p className="text-lg text-gray-600">
                        Check out our latest payment offers for Indian credit and debit cards and make every meal even better.
                    </p>
                </div>

                <div className="mt-12 grid gap-6 md:grid-cols-2">
                    {offers.map((offer) => (
                        <div key={offer.title} className={`rounded-3xl bg-gradient-to-r ${offer.accent} p-[1px] shadow-lg`}>
                            <div className="rounded-[calc(1.5rem-1px)] p-8 h-full">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-2xl font-semibold text-slate-800">{offer.title}</h2>
                                    <span className="rounded-full bg-slate-900 px-3 py-1 text-sm font-semibold text-white">
                                        {offer.offer}
                                    </span>
                                </div>
                                <p className="mt-4 text-slate-600">{offer.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Offers;
