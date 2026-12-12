import { use } from "react";
import ProductCart from "../productCart/ProductCart";

const AvailableProduct = ({responseData, cart, setCart}) => {

    const getData = use(responseData);
    
    return (
        <section>
            <h2 className="text-lg font-bold my-4">Available product</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mx-auto">
                {
                    getData.map(data => <ProductCart cart={cart} setCart={setCart} key={data.id} data={data}></ProductCart>)
                }
            </div>
        </section>
    );
};

export default AvailableProduct;