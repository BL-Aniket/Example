import React from "react";

const HowItWorks = () => {
    return (
        <section className="px-5">
            <div className="text-center text-6xl text-blue-950" style={{ fontFamily: "Montserrat-Bold" }}>HOW IT WORKS</div>
            <div className="grid grid-cols-3 justify-center items-center mt-10">
                <div className="w-1/2 mx-auto">
                    <div className="relative h-60 rounded-full bg-orange-400">
                        <img src="/images/burger-coke.png" alt="burger-coke" className="left-3 scale-150 absolute inset-0 hover:-top-3 transition-all duration-500" />
                    </div>
                    <div className="mt-5 text-center">
                        <div className="text-3xl font-semibold text-blue-950">Select your food</div>
                        <div className="mt-5 text-gray-700 text-sm">Lorem ipsum dolor sit ametlorem ipsum dolor sit amet</div>
                    </div>
                </div>
                <div className="w-1/2 mx-auto">
                    <div className="mt-5 text-center">
                        <div className="text-3xl font-semibold text-blue-950">Pay with Card or Cash</div>
                        <div className="my-5 text-gray-700 text-sm">Quisque nec libero dictum commodo. Nam ac felis id libero</div>
                    </div>
                    <div className="relative h-60 rounded-full bg-orange-400">
                        <img src="/images/fries-nugget.png" alt="fries-nugget" className="scale-150 absolute inset-0 hover:-top-3 transition-all duration-500" />
                    </div>
                </div>
                <div className="w-1/2 mx-auto">
                    <div className="relative h-60 rounded-full bg-orange-400">
                        <img src="/images/pizza-delivery.png" alt="pizza-delivery" className="scale-150 absolute inset-0 hover:-top-3 transition-all duration-500" />
                    </div>
                    <div className="mt-5 text-center">
                        <div className="text-3xl font-semibold text-blue-950">Pickup or Delivery</div>
                        <div className="mt-5 text-gray-700 text-sm">Lorem ipsum dolor sit ametlorem ipsum dolor sit amet</div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HowItWorks