"use client";
import React from "react";

export default function BlogPage() {
    const posts = [
        { title: "How to land your dream job in 2026", date: "Feb 24, 2026", category: "Career Advice" },
        { title: "The rise of AI in recruitment", date: "Feb 20, 2026", category: "Technology" },
        { title: "Working remotely: Best practices", date: "Feb 15, 2026", category: "Remote Work" },
    ];

    return (
        <div className="container py-12 lg:py-20">
            <div className="section-container">
                <div className="mb-12">
                    <h1 className="text-3xl lg:text-4xl font-black text-gray-900">Career Insights</h1>
                    <p className="text-gray-500 font-medium mt-2">Latest news and tips from the job market</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {posts.map((post) => (
                        <div key={post.title} className="group cursor-pointer">
                            <div className="aspect-video bg-gray-100 rounded-[24px] mb-6 overflow-hidden relative shadow-sm border border-gray-100">
                                <div className="w-full h-full bg-gradient-to-br from-blue-100 to-indigo-100 opacity-50 group-hover:scale-110 transition-transform duration-500"></div>
                                <span className="absolute top-4 left-4 bg-white/80 backdrop-blur-md px-4 py-1.5 rounded-xl text-[10px] font-black text-primary uppercase border border-white">
                                    {post.category}
                                </span>
                            </div>
                            <p className="text-gray-400 font-bold text-xs uppercase tracking-widest mb-2">{post.date}</p>
                            <h3 className="text-xl lg:text-2xl font-black text-gray-900 group-hover:text-primary transition-colors leading-tight">
                                {post.title}
                            </h3>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
