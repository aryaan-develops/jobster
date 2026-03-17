"use client";
import React, { useState } from "react";
import Link from "next/link";

export default function PostJob() {
    const [formData, setFormData] = useState({
        title: "",
        company: "",
        location: "",
        category: "Design",
        type: "Full-time",
        salary: "",
        description: "",
        tags: ""
    });

    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Form Data:", formData);
        setSubmitted(true);
        // In a real app, this would be a Prisma action
    };

    if (submitted) {
        return (
            <div className="min-h-screen flex items-center justify-center p-6">
                <div className="glass p-12 text-center max-w-md">
                    <div className="text-6xl mb-6">🎉</div>
                    <h2 className="text-3xl font-bold mb-4">Job Posted Successfully!</h2>
                    <p className="text-muted mb-8">Your job listing is now live on HireHub. Good luck with your hiring!</p>
                    <Link href="/" className="btn-primary inline-flex">Go back Home</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-20 px-6">
            <div className="container max-w-2xl">
                <Link href="/" className="inline-flex items-center gap-2 text-muted hover:text-white transition-colors mb-12 no-underline">
                    <span>←</span> Back to Home
                </Link>

                <h1 className="text-4xl font-bold mb-2">Post a <span className="gradient-text">new role</span></h1>
                <p className="text-muted mb-12">Reach thousands of talented designers and engineers across the globe.</p>

                <form onSubmit={handleSubmit} className="glass p-8 md:p-12 space-y-8">
                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium mb-2 text-muted">Job Title</label>
                            <input
                                required
                                type="text"
                                placeholder="e.g. Senior Frontend Engineer"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-primary transition-colors"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium mb-2 text-muted">Company Name</label>
                                <input
                                    required
                                    type="text"
                                    placeholder="e.g. DesignFlow"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-primary transition-colors"
                                    value={formData.company}
                                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2 text-muted">Location</label>
                                <input
                                    required
                                    type="text"
                                    placeholder="e.g. Remote or NYC, USA"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-primary transition-colors"
                                    value={formData.location}
                                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium mb-2 text-muted">Category</label>
                                <select
                                    className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-primary transition-colors appearance-none"
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                >
                                    <option>Design</option>
                                    <option>Engineering</option>
                                    <option>Marketing</option>
                                    <option>Sales</option>
                                    <option>AI & ML</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2 text-muted">Salary Range</label>
                                <input
                                    type="text"
                                    placeholder="e.g. $120k - $150k"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-primary transition-colors"
                                    value={formData.salary}
                                    onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2 text-muted">Job Description</label>
                            <textarea
                                required
                                rows={6}
                                placeholder="Describe the role, responsibilities, and requirements..."
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-primary transition-colors"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            />
                        </div>
                    </div>

                    <button type="submit" className="btn-primary w-full py-4 text-lg">
                        Publish Job Listing
                    </button>
                </form>
            </div>
        </div>
    );
}
