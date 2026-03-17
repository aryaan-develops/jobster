"use client";
import React from "react";

export default function CandidatesPage() {
    const candidates = [
        { name: "John Doe", role: "Frontend Developer", exp: "5 years", tags: ["React", "Vue", "Tailwind"] },
        { name: "Jane Smith", role: "Product Manager", exp: "8 years", tags: ["Agile", "Scrum", "SaaS"] },
        { name: "Alex Johnson", role: "UI Designer", exp: "3 years", tags: ["Figma", "Sketch", "Dribbble"] },
    ];

    return (
        <div className="container py-12 lg:py-20">
            <div className="section-container">
                <div className="mb-12">
                    <h1 className="text-3xl lg:text-4xl font-black text-gray-900">Find Talent</h1>
                    <p className="text-gray-500 font-medium mt-2">Connect with world-class specialists</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {candidates.map((person) => (
                        <div key={person.name} className="glass-card p-8 hover:border-primary/50 transition-all cursor-pointer">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center text-4xl shadow-sm">
                                    👤
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900">{person.name}</h3>
                                    <p className="text-gray-500 text-sm font-medium">{person.role}</p>
                                </div>
                            </div>
                            <div className="mb-6">
                                <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">EXPERIENCE</p>
                                <span className="text-gray-700 font-bold">{person.exp}</span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {person.tags.map(tag => (
                                    <span key={tag} className="tag !text-[10px] !px-3 !py-1">{tag}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
