import React from "react"
import { FaPhone } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { IoNavigate } from "react-icons/io5";
import { FaRegClock } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

const Footer = () => {
    const date = new Date()
    const currentYear = date.getFullYear()
    return (
        <section className="bg-cyan-800 h-full px-20 py-10">
            <div className="max-w-full grid grid-cols-4 justify-center items-start gap-10">
                <div>
                    <div className="flex justify-start">
                        <img src="/images/logo-new.png" alt="Logo" className="w-40" />
                    </div>
                    <div className="ps-10 text-white">Pellentesque sed libero nunc. Lorem ipsum dolor sit amet, consec.</div>
                    <div className="flex items-center justify-start mt-5 gap-2 ps-10">
                        <img src="/images/visa-logo.png" alt="visa" className="w-12 h-10 object-cover" />
                        <img src="/images/amex-logo.svg" alt="amex" className="w-12 h-8 object-cover" />
                        <img src="/images/mastercard-logo.jpg" alt="mastercard" className="w-12 h-8 object-cover" />
                    </div>
                </div>
                <div>
                    <div className="text-white text-xl mt-12 font-semibold">
                        CALL US
                    </div>
                    <div className="flex items-center gap-4 font-semibold mt-5">
                        <FaPhone className="text-xl text-amber-400" />
                        <span className="text-amber-400 text-2xl">+ 123 4567 8905</span>
                    </div>
                    <div className="flex items-center gap-4 font-semibold mt-2">
                        <FaPhone className="text-xl text-amber-400" />
                        <span className="text-amber-400 text-2xl">+ 876 5763 3597</span>
                    </div>
                    <div className="flex items-center gap-4 text-xl mt-5 ">
                        <div className="border border-amber-400 rounded-full p-2 group hover:bg-amber-400 hover:cursor-pointer">
                            <FaInstagram className="text-amber-400 group-hover:text-black" />
                        </div>
                        <div className="border border-amber-400 rounded-full p-2 group hover:bg-amber-400 hover:cursor-pointer">
                            <BsTwitterX className="text-amber-400 group-hover:text-black" />
                        </div>
                        <div className="border border-amber-400 rounded-full p-2 group hover:bg-amber-400 hover:cursor-pointer">
                            <FaYoutube className="text-amber-400 group-hover:text-black" />
                        </div>
                    </div>
                </div>
                <div>
                    <div className="text-white text-xl mt-12 font-semibold">
                        CONTACTS
                    </div>
                    <div className="text-white mt-5">
                        <div className="flex items-center font-semibold gap-2">
                            <IoNavigate />
                            <span>Address</span>
                        </div>
                        <div className="text-sm mt-2">
                            LA, Vehicula Street, 58
                        </div>
                    </div>
                    <div className="text-white mt-5">
                        <div className="flex items-center font-semibold gap-2">
                            <FaRegClock />
                            <span>Working Time</span>
                        </div>
                        <div className="flex items-center justify-between text-sm border-b pb-1 border-gray-500 mt-2">
                            <span>Monday - Friday:</span>
                            <span>12:00 - 00:00</span>
                        </div>
                        <div className="flex items-center justify-between text-sm border-b pb-1 border-gray-500 mt-2">
                            <span>Saturday:</span>
                            <span>Off</span>
                        </div>
                    </div>
                    <div className="text-white mt-5">
                        <div className="flex items-center font-semibold gap-2">
                            <MdEmail />
                            <span>Email</span>
                        </div>
                        <div className="flex items-center justify-between text-sm text-white mt-2">
                            support@burgerkart.com
                        </div>
                    </div>
                </div>
                <div>
                    <div className="text-white text-xl mt-12 font-semibold">
                        LATEST POSTS
                    </div>
                    <div className="mt-5">
                        <div className="flex gap-4 items-center mt-2">
                            <img src="/images/footer-post-1.jpg" alt="Post-1" className="w-24 h-16 object-cover" />
                            <div>
                                <div className="text-white cursor-pointer font-semibold hover:text-amber-400">Alternative methods of food delivery logistic</div>
                                <span className="mt-2 text-white text-sm">29 Oct 2020</span>
                            </div>
                        </div>
                        <div className="flex gap-4 items-center mt-2">
                            <img src="/images/footer-post-2.jpg" alt="post-2" className="w-16 h-16 object-cover" />
                            <div>
                                <div className="text-white cursor-pointer font-semibold hover:text-amber-400">Where and how do we keep the ingridients fresh?</div>
                                <span className="mt-2 text-white text-sm">29 Oct 2020</span>
                            </div>
                        </div>
                        <div className="flex gap-4 items-center mt-2">
                            <img src="/images/footer-post-3.jpg" alt="Post-3" className="w-16 h-16 object-cover" />
                            <div className="">
                                <div className="text-white cursor-pointer font-semibold hover:text-amber-400">Not eating meat is decision, eating meat is an instict</div>
                                <span className="mt-2 text-white text-sm">29 Oct 2020</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="border-t-2 border-gray-500 pt-5 mt-16 text-white text-center">
                <div className="">Copyright&nbsp;&copy;&nbsp;{currentYear}&nbsp;<span className="font-semibold">BurgerKart<sup>TM</sup></span>&nbsp;All Rights Reserved.</div>
            </div>
        </section>
    )
}

export default Footer