import React from "react";
import { FiInstagram } from "react-icons/fi";

const FollowOnInsta = () => {
    return (
        <section className="mt-20">
            <div className="text-center text-6xl text-blue-950" style={{ fontFamily: "Montserrat-Bold" }}>FOLLOW ON INSTAGRAM</div>
            <div className="flex justify-center items-center gap-3 mt-5">
                <div className="bg-orange-400 h-12 w-12 rounded-full flex justify-center items-center">
                    <FiInstagram className="text-white text-2xl" />
                </div>
                <div className="text-blue-950 text-xl">&#64;BURGER_KART</div>
            </div>
            {/* <div className="grid grid-cols-6 mt-10">
                    <img src="/images/hamburger.jpg" alt="Burger" />
                    <img src="/images/cheeseBurger-frenchFries.jpg" alt="Burger" />
                    <img src="/images/hamburger-fries-cheese.jpg" alt="Burger" />
                    <img src="/images/sliced-burger-olivefries.jpg" alt="Burger" />
                    <img src="/images/buritos.jpg" alt="Burger" />
                    <img src="/images/foodandburger.jpg" alt="Burger" />
                </div> */}
            <div className="grid grid-cols-6 mt-10">
                {[
                    { src: "/images/hamburger.jpg", text: "BURGER" },
                    { src: "/images/cheeseBurger-frenchFries.jpg", text: "EGG" },
                    { src: "/images/hamburger-fries-cheese.jpg", text: "DRINK" },
                    { src: "/images/sliced-burger-olivefries.jpg", text: "BURGER" },
                    { src: "/images/buritos.jpg", text: "BURITOS" },
                    { src: "/images/foodandburger.jpg", text: "FOOD" },
                ].map((item, idx) => (
                    <div
                        key={idx}
                        className="relative group overflow-hidden cursor-pointer"
                    >
                        {/* Image */}
                        <img
                            src={item.src}
                            alt={item.text}
                            className="w-full h-full object-cover"
                        />

                        {/* Animated Overlay */}
                        <div
                            className="
          absolute inset-0
          bg-amber-400
          origin-top
          scale-y-0
          group-hover:scale-y-100
          transition-transform duration-300 ease-out
          flex items-center justify-center
        "
                        >
                            <span className="text-black text-xl font-semibold opacity-0 group-hover:opacity-100 transition-opacity delay-150">
                                {item.text}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

        </section>
    )
}

export default FollowOnInsta