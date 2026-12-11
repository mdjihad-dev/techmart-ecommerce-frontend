
const Cart = ({cart}) => {
    
    return (
        <div>
            <h2 className="text-2xl font-bold">Shopping Cart ({cart.length} Items)</h2>
            
            <div className="my-10 space-y-4">


                {cart.map((item, index) => (
                    <div
                        key={item.id || index}
                        className="flex flex-col sm:flex-row items-center gap-5 
                        bg-white border border-gray-200 rounded-2xl 
                        p-4 shadow-sm hover:shadow-md transition"
                    >
                        {/* Product Image */}
                        <div className="bg-gray-50 rounded-xl p-3">
                            <img
                                className="w-28 h-28 object-contain"
                                src={item.image}
                                alt={item.name}
                            />
                        </div>

                        {/* Product Details */}
                        <div className="flex-1 space-y-2">
                            <h3 className="text-lg font-bold text-gray-800">
                                {item.name}
                            </h3>

                            <p className="text-sm text-gray-500">
                                {item.category}
                            </p>

                            <p className="text-xl font-bold text-blue-600">
                                ${item.discountPrice}
                            </p>

                            <span className="text-green-600 text-sm font-medium">
                                In Stock
                            </span>
                        </div>

                        {/* Quantity */}
                        <div className="flex items-center gap-3 border rounded-lg p-2">
                            <button className="btn btn-sm btn-ghost">
                                -
                            </button>
                            <span className="font-semibold">1</span>
                            <button className="btn btn-sm btn-ghost">
                                +
                            </button>
                        </div>

                        {/* Remove */}
                        <button className="btn btn-sm btn-error btn-outline">
                            Remove
                        </button>
                    </div>
                ))}
                <div className="text-center">
                    <div className="mx-auto">
                        <button onClick={} className="btn  bg-primary w-4xl rounded-2xl text-white">Proces to chect out</button>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Cart;