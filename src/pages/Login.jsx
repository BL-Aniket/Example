import React, { useState } from "react";
import Input from "../UI/Input";

const Login = () => {
    const [userName, setUsername] = useState("")
    const [password, setPassword] = useState("")

    return (
        <section className="">
            <div className="relative bg-[url('/images/Login-Banner-1.png')] min-h-[500px] bg-cover bg-no-repeat bg-center py-20 px-20 z-0">
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="relative text-white text-[100px] mt-20 tracking-wide" style={{ fontFamily: "Montserrat-ExtraBold" }}>LOGIN</div>
            </div>
            <div className="grid grid-cols-3 items-center my-10 justify-center px-20">
                <div className="relative bg-[url('/images/login-form-2.png')] h-[400px] bg-contain bg-no-repeat bg-center py-20 px-20 z-0">
                </div>
                <div className="bg-white shadow-xl rounded-2xl h-full">
                    <div className="flex justify-center items-center max-h-[150px]">
                        <img src="/images/logo-new.png" alt="Logo" className="object-cover h-[150px]" />
                    </div>
                    <div className="text-3xl text-amber-400 font-bold text-center">Welcome to BurgerKart!</div>
                    <div className="p-8">
                        <div className="">
                            <Input id="username" type="text" name="Username" placeholder="Username" value={userName} onChange={(e) => {
                                setUsername(e.target.value)
                            }} />
                        </div>
                        <div className="mt-10">
                            <Input id="username" type="text" name="Password" placeholder="Password" value={password} onChange={(e) => {
                                setUsername(e.target.value)
                            }} />
                        </div>
                    </div>

                </div>
                <div className="relative bg-[url('/images/login-form-1.png')] h-[400px] bg-contain bg-no-repeat bg-center py-20 px-20 z-0">
                </div>
            </div>
        </section>
    )
}

export default Login