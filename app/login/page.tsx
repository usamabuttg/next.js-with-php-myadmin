"use client";

import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import toast from "react-hot-toast";

export default function LoginPage() {
    const router = useRouter();
    const [credentials, setCredentials] = useState({
        email: "",
        password: "",
    });
    const [loading, setLoading] = useState(false);
    const buttonDisabled =
        credentials.email.length === 0 ||
        credentials.password.length === 0;

    const onLogin = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        try {
            setLoading(true);
            await axios.post("/api/user/login", credentials);
            toast.success("Login successful!");
            router.push("/");
            router.refresh();
        } catch (error: unknown) {
            if (axios.isAxiosError<{ error?: string }>(error)) {
                toast.error(error.response?.data?.error || "Login failed");
            } else {
                toast.error("Login failed");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gray-900 px-4 text-white">
            <form
                onSubmit={onLogin}
                className="flex w-full max-w-sm flex-col items-center rounded-lg border border-gray-700 p-6"
            >
                <h1 className="mb-4 text-3xl">
                    {loading ? "Processing..." : "Login"}
                </h1>
                <hr className="mb-4 w-full border-gray-600" />

                <label htmlFor="email" className="mb-1 self-start">
                    Email
                </label>
                <input
                    className="mb-4 w-full rounded-lg border border-gray-300 bg-transparent p-2 text-white placeholder-gray-400 focus:border-gray-600 focus:outline-none"
                    id="email"
                    type="email"
                    value={credentials.email}
                    onChange={(event) =>
                        setCredentials({
                            ...credentials,
                            email: event.target.value,
                        })
                    }
                    placeholder="email"
                    autoComplete="email"
                />

                <label htmlFor="password" className="mb-1 self-start">
                    Password
                </label>
                <input
                    className="mb-4 w-full rounded-lg border border-gray-300 bg-transparent p-2 text-white placeholder-gray-400 focus:border-gray-600 focus:outline-none"
                    id="password"
                    type="password"
                    value={credentials.password}
                    onChange={(event) =>
                        setCredentials({
                            ...credentials,
                            password: event.target.value,
                        })
                    }
                    placeholder="password"
                    autoComplete="current-password"
                />

                <button
                    type="submit"
                    disabled={buttonDisabled || loading}
                    className="mb-4 w-full rounded-lg border border-gray-300 bg-blue-600 p-2 font-semibold hover:bg-blue-700 disabled:opacity-50"
                >
                    {loading ? "Logging in..." : "Login"}
                </button>

                <Link
                    href="/signup"
                    className="mt-2 text-blue-400 hover:underline"
                >
                    Create a new account
                </Link>
            </form>
        </div>
    );
}