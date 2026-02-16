// import React from "react";
// import { NavLink } from "react-router-dom";

// const MainNavigation = () => {
//     return (
//         <section>
//             {/* <nav className="sticky top-0 z-10"> */}
//             <div className="flex justify-between items-center sticky top-0 h-20 px-10 z-10">
//                 <div className="">
//                     <img src="/images/logo.png" alt="logo" className="h-28 w-44" />
//                 </div>
//                 <div className="flex items-center justify-center gap-14 font-bold">
//                     <NavLink to="/" className={({ isActive }) => isActive ? "text-amber-400" : "text-white hover:text-amber-400"}>HOME</NavLink>
//                     <NavLink to="/about" className={({ isActive }) => isActive ? "text-amber-400" : "text-white hover:text-amber-400"}>ABOUT</NavLink>
//                     <NavLink to="/burgers" className={({ isActive }) => isActive ? "text-amber-400" : "text-white hover:text-amber-400"}>BURGERS</NavLink>
//                     <NavLink to="/contact" className={({ isActive }) => isActive ? "text-amber-400" : "text-white hover:text-amber-400"}>CONTACT</NavLink>
//                 </div>
//             </div>
//             {/* </nav/> */}
//         </section>
//     )
// }

// export default MainNavigation

import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { BiCartAlt } from "react-icons/bi";

const MainNavigation = () => {
    const [isScrolled, setIsScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        handleScroll()

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className={`sticky top-0 z-50 transition-all duration-500 w-full ${isScrolled ? "bg-gray-50 shadow-md" : "bg-transparent bg-opacity-90"}`}>
            <div className="max-w-full mx-auto h-20 px-16 flex items-center justify-between">
                <Link to="/">
                    <img src="/images/logo-new.png" alt="logo" className="h-44 w-60" />
                </Link>
                <div className={`flex items-center gap-14 font-bold ${isScrolled ? "text-black" : "text-white"}`}>
                    <NavLink to="/" className={({ isActive }) => isActive ? "text-amber-400" : "hover:text-amber-400"}>HOME</NavLink>
                    <NavLink to="/about" className={({ isActive }) => isActive ? "text-amber-400" : "hover:text-amber-400"}>ABOUT</NavLink>
                    <NavLink to="/burgers" className={({ isActive }) => isActive ? "text-amber-400" : "hover:text-amber-400"}>BURGERS</NavLink>
                    <NavLink to="/contact" className={({ isActive }) => isActive ? "text-amber-400" : "hover:text-amber-400"}>CONTACT</NavLink>
                    <NavLink to="/login" className={({ isActive }) => isActive ? "text-amber-400" : "hover:text-amber-400"}>LOGIN</NavLink>
                    {/* <div className=""> */}
                    <NavLink to="/cart" className={({ isActive }) => isActive ? "flex gap-2 group cursor-pointer items-center text-amber-400" : "flex gap-2 group cursor-pointer items-center hover:text-amber-400"}>
                        <BiCartAlt className="text-3xl" />
                        <div className="hover:text-amber-400">0</div>
                    </NavLink>
                    {/* </div> */}
                </div>
            </div>
        </nav>
    );
};

export default MainNavigation;