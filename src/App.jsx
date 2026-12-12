import { Suspense, useState } from "react";
import Banner from "./component/banner/Banner";
import Navbar from "./component/navbar/Navbar";
import AvailableProduct from "./component/availableProduct/AvailableProduct";
import SectionTab from "./ui/sectionTab/SectionTab";
import Cart from "./component/cart/Cart";
import { ToastContainer } from "react-toastify";

const getResponse = async() => {
  const response = await fetch('/data.json');
  return response.json();
}

const responseData = getResponse();

function App() {

  const [tab, setTab] = useState('View All')

  const [cart, setCart] = useState([])

  return (
    <>
      <div className="max-w-7xl mx-auto space-y-10">
        <Navbar cart={cart}></Navbar>
        <Banner></Banner>

        <SectionTab cart={cart} setTab={setTab}></SectionTab>

        <Suspense fallback={'Loading....'}>
          {tab === 'View All' && <AvailableProduct cart={cart} setCart={setCart} responseData={responseData}></AvailableProduct>}
          {tab === 'Add Card' && <Cart cart={cart} setCart={setCart}></Cart>}
        </Suspense>


        <ToastContainer />
      </div>
    </>
  )
}

export default App;
