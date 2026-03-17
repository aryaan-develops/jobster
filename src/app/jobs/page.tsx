"use client";
import React from "react";

export default function JobsPage() {
    return (
        <div className="container py-12 lg:py-20 reveal">
            <div className="section-container border-primary/10">
                <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-8 text-center md:text-left">
                    <div>
                        <h1 className="text-3xl lg:text-4xl font-black text-foreground">Explore Premium Jobs</h1>
                        <p className="text-muted-foreground font-medium mt-2">Discover your next career move from 12,000+ opportunities</p>
                    </div>
                    <div className="flex items-center gap-4 w-full md:w-auto">
                        <button className="btn-outline flex-1 md:flex-none">Filter</button>
                        <button className="btn-primary flex-1 md:flex-none shadow-blue-500/20">Post a Job</button>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className="glass-card p-6 flex flex-col md:flex-row items-center justify-between gap-6 hover:border-primary/50 cursor-pointer group transition-all duration-300">
                            <div className="flex flex-col md:flex-row items-center gap-6 w-full text-center md:text-left">
                                <div className="w-20 h-20 bg-primary/5 dark:bg-primary/20 rounded-2xl flex items-center justify-center text-4xl shadow-sm group-hover:scale-110 transition-transform">
                                    {["💼", "💻", "🌐", "📈", "🚀", "📱"][i-1]}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-foreground">Senior Software Engineer</h3>
                                    <p className="text-primary font-bold text-sm">TechCorp Global Inc.</p>
                                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-3 text-sm text-muted-foreground font-medium">
                                        <span className="flex items-center gap-1"><span className="text-primary opacity-70">📍</span> New York, USA</span>
                                        <span className="flex items-center gap-1"><span className="text-primary opacity-70">🕑</span> Full Time</span>
                                        <span className="flex items-center gap-1 font-bold text-foreground"><span className="text-primary opacity-70">💰</span> $120k - $160k</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 w-full md:w-auto">
                                <button className="btn-outline !py-2 !px-8 text-sm flex-1 md:flex-none">Details</button>
                                <button className="btn-primary !py-2 !px-8 text-sm flex-1 md:flex-none">Apply</button>
                            </div>
                        </div>
                    ))}
                </div>
                
                <div className="mt-12 text-center">
                    <p className="text-muted-foreground text-sm font-medium">Showing top 6 of 12,840 jobs</p>
                </div>
            </div>
        </div>
    );
}
