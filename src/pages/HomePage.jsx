import React from "react";
import { Link } from "react-router-dom";
import HeroSection from "../components/HomePage/HeroSection";
import data from "../content/HomeContent";
import LeftImgRightContent from "../components/HomePage/LeftImgRightContent";
import RightImgLeftContent from "../components/HomePage/RightImgLeftContent";
import OurProducts from "../components/HomePage/OurProducts";
import HowItWorks from "../components/HomePage/HowItWorks";
import FollowOnInsta from "../components/HomePage/FollowOnInsta";

const Home = () => {
    return (
        <section className="">
            <HeroSection />
            <LeftImgRightContent PageContent={data.ChickenBurgerData} />
            <RightImgLeftContent PageContent={data.AlooTikkiBurgerData} />
            <LeftImgRightContent PageContent={data.PaneerBurgerData} />
            <OurProducts />
            <HowItWorks />
            <FollowOnInsta />
        </section>
    )
}

export default Home