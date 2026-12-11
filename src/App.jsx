import { Suspense, useState } from "react";
import Banner from "./component/banner/Banner";
import Navbar from "./component/navbar/Navbar";
import AvailableProduct from "./component/availableProduct/AvailableProduct";
import SectionTab from "./ui/sectionTab/SectionTab";
import Cart from "./component/cart/Cart";

const getResponse = async() => {
  const response = await fetch('/data.json');
  return response.json();
}

const responseData = getResponse();

function App() {

  const [tab, setTab] = useState('View All')
  const [cart, setCart] = useState([])

  console.log(cart);

  return (
    <>
      <div className="max-w-7xl mx-auto space-y-10">
        <Navbar></Navbar>
        <Banner></Banner>

        <SectionTab tab={tab} setTab={setTab}></SectionTab>

        <Suspense fallback={'Lodding....'}>
          {tab === 'View All' && <AvailableProduct cart={cart} setCart={setCart} responseData={responseData}></AvailableProduct>}
          {tab === 'Add Card' && <Cart cart={cart}></Cart>}
        </Suspense>
      </div>
    </>
  )
}

export default App;
