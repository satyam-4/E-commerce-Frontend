"use client";
 
import Link from "next/link";
import { useState } from "react";

export default function RegisterForm() {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("fullname:", fullName);
        console.log("email:", email);
        console.log("password:", password);
        console.log("phone:", phone);
        console.log("address:", address);
    }

    return (
        <div className="px-8 py-5 w-1/4 border rounded-md border-zinc-400  bg-white space-y-5">
            <form 
            onSubmit={handleSubmit}
            className="h-full flex flex-col justify-center items-start gap-5"
            >
                <h1 className="mb-5 text-3xl font-semibold tracking-wide">Hello,</h1>
                <input 
                type="text" 
                placeholder="Full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="border border-zinc-400 p-2 w-full"
                />
                <input 
                type="email" 
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border border-zinc-400 p-2 w-full"
                />
                <input 
                type="password" 
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border border-zinc-400 p-2 w-full"
                />
                <input 
                type="tel" 
                placeholder="Phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="border border-zinc-400 p-2 w-full"
                />
                <input 
                type="textarea" 
                placeholder="Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="border border-zinc-400 p-2 w-full"
                />
                <button 
                className="w-full bg-black text-white rounded-md font-semibold px-4 py-2 cursor-pointer"
                type="submit"
                >
                    Create Account
                </button>
            </form>
            <p className="mt-5 text-center mx-auto text-sm">
                {"Already have an Account?"} <Link href={"/login"}><strong>Login.</strong></Link> 
            </p>
        </div>
    )
}