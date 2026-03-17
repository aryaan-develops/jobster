"use client";
import React from "react";

export default function CompaniesPage() {
    const companies = [
        { name: "TechCorp", jobs: 12, rating: 4.8, icon: "🚀" },
        { name: "Gramware", jobs: 5, rating: 4.5, icon: "💎" },
        { name: "Syspresoft", jobs: 8, rating: 4.7, icon: "☁️" },
        { name: "DataRes", jobs: 3, rating: 4.9, icon: "📊" },
    ];

    return (
        <div className="container py-12 lg:py-20">
            <div className="section-container">
                <div className="mb-12">
                    <h1 className="text-3xl lg:text-4xl font-black text-gray-900">Featured Companies</h1>
                    <p className="text-gray-500 font-medium mt-2">Work with the best in the industry</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {companies.map((company) => (
                        <div key={company.name} className="glass-card p-10 text-center group cursor-pointer hover:shadow-xl transition-all">
                            <div className="w-24 h-24 bg-blue-50 group-hover:bg-primary group-hover:text-white rounded-3xl flex items-center justify-center text-5xl mx-auto mb-6 transition-colors shadow-sm">
                                {company.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">{company.name}</h3>
                            <div className="flex items-center justify-center gap-2 mb-4">
                                <span className="text-yellow-400">★</span>
                                <span className="font-bold text-gray-700">{company.rating}</span>
                            </div>
                            <p className="text-primary font-black text-xs uppercase tracking-widest">
                                {company.jobs} OPEN POSITIONS
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
