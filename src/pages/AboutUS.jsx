import React, { Suspense } from "react";

const AboutUS = () => {
    return (
        <Suspense fallback={<div className="text-5xl text-black">...Loading</div>}>
            <section className="relative bg-[url('/images/banner-about.jpg')] min-h-[500px] bg-cover bg-no-repeat bg-center py-20 px-20 z-0">
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="relative text-white mt-20 text-[100px]" style={{ fontFamily: "Montserrat-ExtraBold, sans-serif" }}>ABOUT US</div>
            </section>
        </Suspense>
    )
}

export default AboutUS