import { useLoaderData, useNavigate } from "react-router-dom";

const OrderDetails = () => {
    const order = useLoaderData();
    const navigate = useNavigate();
    // console.log("Order details:", order); 

    const formatDate = (dateString) => {
        if (!dateString) return "-";
        return new Date(dateString).toLocaleString();
    };

    return (
        <div className="section-container min-h-screen bg-base-100 py-24 ">
            <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue">Order Details</p>
                    <p className="text-gray-600 mt-2">Placed on {formatDate(order.createdAt)}</p>
                </div>
                <button className="btn btn-outline btn-primary" onClick={() => navigate('/order')}>
                    Back to Orders
                </button>
            </div>

            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                    <h2 className="text-2xl text-blue font-semibold mb-4">Order summary</h2>
                    <div className="space-y-4 text-sm text-slate-700">
                        <div className="grid md:grid-cols-2 gap-1">
                            <span className="font-semibold">Transaction ID:</span>
                            <span className="text-sm">{order.transitionId}</span>
                        </div>
                        <div className="grid md:grid-cols-2 gap-1">
                            <span className="font-semibold">Status:</span>
                            <span>{order.status}</span>
                        </div>
                        <div className="grid md:grid-cols-2 gap-1">
                            <span className="font-semibold">Amount:</span>
                            <span>${order.price}</span>
                        </div>
                        <div className="grid md:grid-cols-2 gap-1">
                            <span className="font-semibold">Quantity:</span>
                            <span>{order.quantity}</span>
                        </div>
                        <div className="grid md:grid-cols-2 gap-1">
                            <span className="font-semibold">Customer:</span>
                            <span>{order.customerName || "-"}</span>
                        </div>
                        <div className="grid md:grid-cols-2 gap-1">
                            <span className="font-semibold">Phone:</span>
                            <span>{order.mobileNo || "-"}</span>
                        </div>
                        <div className="grid md:grid-cols-2 gap-1">
                            <span className="font-semibold">Email:</span>
                            <span>{order.email || "-"}</span>
                        </div>
                        <div className="grid md:grid-cols-2 gap-1">
                            <span className="font-semibold">Address:</span>
                            <span>{order.address || "-"}</span>
                        </div>
                        <div className="grid md:grid-cols-2 gap-1">
                            <span className="font-semibold">Pincode:</span>
                            <span>{order.pincode || "-"}</span>
                        </div>
                    </div>
                </div>

                <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                    <h3 className="text-xl text-blue font-semibold mb-4">Items Ordered</h3>
                    <div className="space-y-2 text-slate-700">
                        {Array.isArray(order.itemName) && order.itemName.length > 0 ? (
                            order.itemName.map((name, index) => (
                                <div key={index} className="rounded-2xl bg-slate-50 p-4">
                                    {name}
                                </div>
                            ))
                        ) : (
                            <p className="text-sm text-gray-500">No item details available.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderDetails;
