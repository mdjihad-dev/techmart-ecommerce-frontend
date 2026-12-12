import { useState } from "react";
import { toast } from "react-toastify";

const ProductCart = ({data, cart, setCart}) => {
    const {
        name,
        category,
        image,
        imageAlt,
        regularPrice,
        discountPrice,
        discount,
        rating,
        badge
    } = data;

    const [items, setItems] = useState(false);

    const handleBtnFuntion = () => {

        setItems(true)

        const findData = cart.find(c => c.id === data.id)

        if(findData){
            toast.error('This product is already in your cart!')
            return;
        }

        setCart([...cart, data])
        toast.success("Product added to cart successfully!");
    }

    return (
        <div className="card bg-base-100 w-96 h-full shadow-sm shrink-0">
            <figure className="h-64 w-full bg-gray-50 relative p-4">
                <img
                    className="w-full h-full object-contain"
                    src={image}
                    alt={imageAlt}
                />

                {badge && (
                    <span className="badge badge-secondary absolute top-3 left-3">
                        {badge}
                    </span>
                )}

                <span className="badge badge-error text-white absolute top-3 right-3">
                    {discount}% OFF
                </span>
            </figure>

            <div className="card-body">
                <p className="text-sm text-gray-500">{category}</p>

                <h2 className="card-title min-h-14">{name}</h2>

                <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-primary">
                        ৳{discountPrice}
                    </span>

                    <del className="text-gray-400">
                        ৳{regularPrice}
                    </del>
                </div>

                <p className="text-sm">⭐ {rating} / 5</p>

                <div className="card-actions justify-end mt-3">
                    <button onClick={handleBtnFuntion} className={`btn btn-primary w-full ${items ? 'bg-green-700 text-white' : ''}`}>
                        {items ? 'Checkout Page' : 'Buy Now'} 
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCart;