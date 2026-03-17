"use client";
import React, { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
    const [formData, setFormData] = useState({ email: "", password: "" });

    return (
        <div className="container py-12 lg:py-20 flex justify-center items-center">
            <div className="section-container max-w-md w-full !p-8 lg:!p-12">
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-black text-gray-900 mb-2">Welcome Back</h1>
                    <p className="text-gray-500 font-medium">Log in to your Jobster account</p>
                </div>

                <form className="space-y-6">
                    <div>
                        <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Email Address</label>
                        <input
                            type="email"
                            placeholder="name@company.com"
                            className="w-full glass-input px-6 py-4 rounded-xl outline-none focus:border-primary transition-all font-bold text-gray-700"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>
                    <div>
                        <div className="flex justify-between items-center mb-2">
                            <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Password</label>
                            <Link href="#" className="text-[10px] font-black text-primary uppercase no-underline hover:underline">Forgot password?</Link>
                        </div>
                        <input
                            type="password"
                            placeholder="••••••••"
                            className="w-full glass-input px-6 py-4 rounded-xl outline-none focus:border-primary transition-all font-bold text-gray-700"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        />
                    </div>

                    <button type="submit" className="btn-primary w-full !py-4 transition-transform hover:scale-[1.02] active:scale-[0.98]">
                        Log In
                    </button>
                </form>

                <div className="mt-8 pt-8 border-t border-gray-100 text-center">
                    <p className="text-sm text-gray-500 font-medium">
                        Don't have an account?{" "}
                        <Link href="/signup" className="text-primary font-black no-underline hover:underline">
                            Sign up for free
                        </Link>
                    </p>
                </div>

                <div className="mt-8 flex items-center gap-4">
                    <div className="flex-1 h-[1px] bg-gray-100"></div>
                    <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">OR CONTINUE WITH</span>
                    <div className="flex-1 h-[1px] bg-gray-100"></div>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4">
                    <button className="glass-card !p-4 flex items-center justify-center gap-3 hover:bg-white/40 transition-all group">
                        <span className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-[10px] text-white font-black group-hover:scale-110 transition-transform">G</span>
                        <span className="text-xs font-black text-gray-700 uppercase tracking-widest">Google</span>
                    </button>
                    <button className="glass-card !p-4 flex items-center justify-center gap-3 hover:bg-white/40 transition-all group">
                        <span className="w-6 h-6 bg-blue-600 rounded-lg flex items-center justify-center text-[10px] text-white font-black group-hover:scale-110 transition-transform">in</span>
                        <span className="text-xs font-black text-gray-700 uppercase tracking-widest">LinkedIn</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
