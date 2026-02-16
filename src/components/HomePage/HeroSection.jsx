import React from "react";
import { Link } from "react-router-dom";

const HeroSection = () => {
    return (
        <section className="relative bg-[url('/images/banner-home.jpg')] min-h-screen bg-cover bg-no-repeat bg-center py-20 px-20 z-0">
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="relative py-20 ps-16">
                <div className="flex gap-2 text-xl items-center font-semibold">
                    <div className="text-amber-400">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="size-5">
                            <path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm.75-13a.75.75 0 0 0-1.5 0v5c0 .414.336.75.75.75h4a.75.75 0 0 0 0-1.5h-3.25V5Z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <div className="text-white">FROM 12 PM TO 12 AM</div>
                </div>
                <div className="text-white text-[100px]">
                    <div className="leading-[100px] font-extrabold tracking-wide mt-4" style={{ fontFamily: "Montserrat-ExtraBold, sans-serif" }}>
                        BEST
                    </div>
                    <div className="leading-[100px] font-extrabold tracking-wide mt-4" style={{ fontFamily: "Montserrat-ExtraBold, sans-serif" }}>
                        BURGERS
                    </div>
                </div>
                <div className="text-white text-3xl mt-4">
                    <div className="font-extrabold tracking-wide">
                        Where <span className="text-amber-400">QUALITY</span> Meets <span className="text-amber-400">CRAVINGS</span>
                    </div>
                </div>
                <div className="text-white text-xl mt-4">
                    <div className="font-extrabold tracking-wide italic">
                        Ready to take a bite? Your perfect meal is just a click away!
                    </div>
                </div>
                <button type="submit" className="text-black animate-bounce hover:animate-none transition-all duration-500 text-sm mt-6 px-8 py-5 bg-amber-400 rounded-md hover:bg-amber-500 cursor-pointer font-semibold" onClick={() => {
                    const targetElement = document.getElementById("products")
                    targetElement.scrollIntoView({ behavior: "smooth", block: "start" })
                }}>
                    BUY NOW
                </button>
            </div>
        </section>
    )
}

export default HeroSection