import React from "react";
import { Outlet, useNavigation } from "react-router-dom";
import MainNavigation from "../components/Navbar/MainNavigation";
import Footer from "../components/Footer/Footer";


const RootLayout = () => {
    const navigation = useNavigation()

    return (
        <section>
            {/* <div className="sticky top-0 z-50"> */}
            <MainNavigation />
            {/* </div> */}
            <main className="-mt-20">
                {navigation.state === "loading" && <p className="">Loading...</p>}
                <Outlet />
            </main>
            <Footer />
        </section>
    )
}

export default RootLayout