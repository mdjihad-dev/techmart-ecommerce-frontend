import { IoMdLogIn } from 'react-icons/io';
import navbarLogo from '../../assets/image/image.png'
import { FaCartShopping } from 'react-icons/fa6';
import { useState } from 'react';
import { GiHamburgerMenu } from 'react-icons/gi';
import { IoCloseSharp } from 'react-icons/io5';
const Navbar = ({cart}) => {

    const [menu, setMenu] = useState(false);

    return (
        <div className="sticky z-30 top-0 max-lg:collapse w-full rounded-md">
            <input id="navbar-1-toggle" className="peer hidden" type="checkbox" />
            <label htmlFor="navbar-1-toggle" className="fixed inset-0 hidden max-lg:peer-checked:block"></label>
            <div className="collapse-title navbar flex flex-col md:block">

                <div className="flex">
                    <div className="navbar-start">
                        <button
                            onClick={() => setMenu(!menu)}
                            className="btn btn-ghost lg:hidden"
                        >
                            {menu ? <IoCloseSharp />: <GiHamburgerMenu />}
                        </button>
                        <div className="">
                            <img src={navbarLogo} alt="navbarLogo" />
                        </div>
                    </div>
                    <div className="navbar-center hidden md:block">
                        <input type="text" placeholder="Search for product, brand or more" className="input my-5 lg:w-3xl" />
                    </div>


                    <div className="navbar-end lg:flex space-x-3 hidden md:block">


                        <button className='btn text-base'><IoMdLogIn />Login</button>


                        
                        <button className="btn btn-ghost gap-2">
                            <div className="indicator">
                                <span className="indicator-item badge badge-sm bg-red-500 text-white border-none">
                                    {cart.length}
                                </span>
                                <FaCartShopping className="text-xl" />
                            </div>
                            Cart
                        </button>
                    </div>
                    <div className="navbar-end  space-x-3 md:hidden">
                        <button className='btn text-base'><IoMdLogIn /></button>
                        <button className='btn text-base'><FaCartShopping className='text-base'/></button>
                    </div>
                </div>
                <div className="navbar-center md:hidden block">
                    <input type="text" placeholder="Search for product, brand or more" className="input w-80 my-5 md:py-0 lg:w-3xl" />
                </div>

            </div>

            
            {/* Mobile Navigation */}
            <ul
                className={`
                    fixed top-17 left-0 z-50

                    h-[calc(100dvh-5rem)]
                    w-1/2 sm:w-2/5 md:w-1/3
                    max-w-xs

                    flex flex-col gap-4
                    overflow-y-auto
                    p-5

                    bg-gray-300
                    shadow-xl

                    transition-transform
                    duration-300
                    ease-in-out

                    lg:hidden

                    ${menu ? "translate-x-0" : "-translate-x-full"}
                `}>
                <li>
                    <button onClick={() => setMenu(false)}>
                        Item 1
                    </button>
                </li>
                <li>
                    <button onClick={() => setMenu(false)}>
                        Item 2
                    </button>
                </li>
            </ul>
        </div>
    )
};
export default Navbar;