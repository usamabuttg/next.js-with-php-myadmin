"use client"
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

export default function SignupPage() {
    const router = useRouter();
    const [user, setUser] = useState({
        email: "",
        password: "",
        username: "",
    })
    const [loading, setLoading] = useState(false);
    const buttonDisabled =
        user.email.length === 0 ||
        user.password.length === 0 ||
        user.username.length === 0;

    const onSignup = async () => {
        try {
            setLoading(true);
            const response = await axios.post("/api/user/signup", user);
            console.log("Signup success", response.data);
            toast.success("User created successfully!");
            router.push("/login"); // Signup ke baad login page par bhejain
        } catch (error: unknown) {
            console.log("Signup failed", error);
            if (axios.isAxiosError<{ error?: string }>(error)) {
                toast.error(error.response?.data?.error || "Something went wrong");
            } else {
                toast.error("Something went wrong");
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-gray-900 text-white">
            <h1 className="text-3xl mb-4">{loading ? "Processing..." : "Signup"}</h1>
            <hr className="w-1/3 border-gray-600 mb-4" />
            
            <label htmlFor="username" className="mb-1">Username</label>
            <input
                className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600 bg-transparent text-white placeholder-gray-400 w-80"
                id="username"
                type="text"
                value={user.username}
                onChange={(e) => setUser({ ...user, username: e.target.value })}
                placeholder="username"
            />

            <label htmlFor="email" className="mb-1">Email</label>
            <input
                className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600 bg-transparent text-white placeholder-gray-400 w-80"
                id="email"
                type="text"
                value={user.email}
                onChange={(e) => setUser({ ...user, email: e.target.value })}
                placeholder="email"
            />

            <label htmlFor="password" className="mb-1">Password</label>
            <input
                className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600 bg-transparent text-white placeholder-gray-400 w-80"
                id="password"
                type="password"
                value={user.password}
                onChange={(e) => setUser({ ...user, password: e.target.value })}
                placeholder="password"
            />

            <button
                onClick={onSignup}
                disabled={buttonDisabled || loading}
                className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 w-80 font-semibold"
            >
                {buttonDisabled ? "No signup" : "Signup"}
            </button>
            
            <Link href="/login" className="text-blue-400 hover:underline mt-2">Visit login page</Link>
        </div>
    )
}