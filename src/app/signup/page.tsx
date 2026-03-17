"use client";
import React, { useState } from "react";
import Link from "next/link";

export default function SignupPage() {
    const [role, setRole] = useState("candidate"); // candidate or employer

    return (
        <div className="container py-12 lg:py-20 flex justify-center items-center">
            <div className="section-container max-w-lg w-full !p-8 lg:!p-12">
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-black text-gray-900 mb-2">Create Account</h1>
                    <p className="text-gray-500 font-medium">Join 100k+ users in the future of work</p>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-10">
                    <button
                        onClick={() => setRole("candidate")}
                        className={`p-6 rounded-2xl border-2 transition-all text-center glass-surface ${role === "candidate"
                            ? "border-primary bg-primary/10"
                            : "border-transparent hover:border-blue-200"
                            }`}
                    >
                        <div className="text-3xl mb-2">👨‍💻</div>
                        <div className="text-xs font-black text-gray-900 uppercase tracking-widest">Candidate</div>
                    </button>
                    <button
                        onClick={() => setRole("employer")}
                        className={`p-6 rounded-2xl border-2 transition-all text-center glass-surface ${role === "employer"
                            ? "border-primary bg-primary/10"
                            : "border-transparent hover:border-blue-200"
                            }`}
                    >
                        <div className="text-3xl mb-2">🏢</div>
                        <div className="text-xs font-black text-gray-900 uppercase tracking-widest">Employer</div>
                    </button>
                </div>

                <form className="grid grid-cols-2 gap-6">
                    <div className="col-span-2 sm:col-span-1">
                        <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">First Name</label>
                        <input type="text" placeholder="John" className="w-full glass-input px-6 py-4 rounded-xl outline-none focus:border-primary transition-all font-bold text-gray-700" />
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                        <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Last Name</label>
                        <input type="text" placeholder="Doe" className="w-full glass-input px-6 py-4 rounded-xl outline-none focus:border-primary transition-all font-bold text-gray-700" />
                    </div>
                    <div className="col-span-2">
                        <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Email Address</label>
                        <input type="email" placeholder="john@example.com" className="w-full glass-input px-6 py-4 rounded-xl outline-none focus:border-primary transition-all font-bold text-gray-700" />
                    </div>
                    <div className="col-span-2">
                        <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Password</label>
                        <input type="password" placeholder="••••••••" className="w-full glass-input px-6 py-4 rounded-xl outline-none focus:border-primary transition-all font-bold text-gray-700" />
                    </div>

                    <div className="col-span-2">
                        <label className="flex items-center gap-3 cursor-pointer group">
                            <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary" />
                            <span className="text-sm text-gray-500 font-medium group-hover:text-gray-700">
                                I agree to the <Link href="#" className="text-primary no-underline font-bold">Terms & Conditions</Link>
                            </span>
                        </label>
                    </div>

                    <button type="submit" className="col-span-2 btn-primary !py-4 transition-transform hover:scale-[1.01] active:scale-[0.99]">
                        Create {role === "candidate" ? "Candidate" : "Employer"} Account
                    </button>
                </form>

                <p className="mt-8 text-center text-sm text-gray-500 font-medium">
                    Already have an account?{" "}
                    <Link href="/login" className="text-primary font-black no-underline hover:underline">
                        Log in
                    </Link>
                </p>
            </div>
        </div>
    );
}
