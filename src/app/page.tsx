"use client";
import React, { useState } from "react";
import Link from "next/link";

const CATEGORIES = [
  { id: 1, name: "Business Development", icon: "📊", open: 124 },
  { id: 2, name: "Construction", icon: "🏗️", open: 45 },
  { id: 3, name: "Customer Service", icon: "💬", open: 89 },
  { id: 4, name: "Finance", icon: "📈", open: 67 }
];

const FEATURED_JOBS = [
  {
    id: 1,
    title: "Financial Analyst",
    company: "Gramware",
    location: "San Diego, CA",
    category: "Finance",
    type: "Full Time",
    date: "June 8, 2022",
    logo: "💼",
    logoBg: "#000"
  },
  {
    id: 2,
    title: "Fullstack Web Developer",
    company: "Syspresoft",
    location: "San Francisco, CA",
    category: "Software Engineering",
    type: "Internship",
    date: "June 8, 2022",
    logo: "🌐",
    logoBg: "#3498db"
  },
  {
    id: 3,
    title: "Human Resources Coordinator",
    company: "DataRes",
    location: "San Diego, CA",
    category: "Human Resources",
    type: "Full Time",
    date: "June 8, 2022",
    logo: "📋",
    logoBg: "#2ecc71"
  },
  {
    id: 4,
    title: "Technical Writer",
    company: "Croftgenics",
    location: "Los Angeles, CA",
    category: "Business Development",
    type: "Remote",
    date: "June 7, 2022",
    logo: "✍️",
    logoBg: "#e67e22"
  }
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="bg-hero relative overflow-hidden py-16 lg:py-32">
        <div className="container relative z-10 flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-3/5 text-center lg:text-left reveal">
            <h1 className="mb-6 leading-[1.1] text-foreground transition-colors">
              Find the perfect<br className="hidden md:block" /> job for your <span className="text-primary italic">future</span>
            </h1>
            <p className="text-lg lg:text-xl text-muted-foreground mb-10 font-medium max-w-xl mx-auto lg:mx-0 opacity-80">
              Search your dream career opportunity through 12,800+ premium jobs from top tech companies worldwide.
            </p>

            {/* Search Bar */}
            <div className="glass-input p-3 rounded-[24px] lg:rounded-full shadow-2xl flex flex-col md:flex-row items-center gap-3 max-w-3xl mb-12 border-primary/20">
              <div className="flex-[1.5] w-full flex items-center px-6 gap-3">
                <span className="text-primary text-xl">🔍</span>
                <input
                  type="text"
                  placeholder="Job Title or Keyword"
                  className="w-full border-none outline-none py-4 font-bold bg-transparent placeholder:text-muted-foreground/50"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="flex-1 w-full flex items-center px-6 md:border-l border-gray-200 dark:border-gray-700 gap-3">
                <span className="text-primary text-xl">📍</span>
                <select className="flex-1 border-none outline-none bg-transparent font-bold cursor-pointer py-4 appearance-none">
                  <option>All Locations</option>
                  <option>Remote</option>
                  <option>New York</option>
                </select>
              </div>
              <button className="btn-primary w-full md:w-16 h-16 rounded-2xl md:rounded-full flex items-center justify-center text-white border-none cursor-pointer shadow-lg transition-all hover:scale-105 active:scale-95">
                <span className="text-2xl font-bold">→</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <span className="text-sm font-bold text-muted-foreground mr-2">Popular Tags:</span>
              {["UI/UX", "Fullstack", "Product", "Senior"].map(tag => (
                <span key={tag} className="tag cursor-pointer hover:bg-primary hover:text-white transition-all transform hover:-translate-y-1">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="w-full lg:w-2/5 relative flex justify-center mt-12 lg:mt-0 reveal" style={{animationDelay: '0.2s'}}>
            <div className="relative">
              {/* Profile Image Mockup */}
              <div className="w-72 h-[410px] lg:w-80 lg:h-[480px] bg-white dark:bg-gray-800 rounded-[40px] overflow-hidden shadow-2xl relative z-20 border-[12px] border-white/20 dark:border-gray-700/50">
                <div className="w-full h-full bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center text-[10rem]">
                  🤵
                </div>
              </div>
              <div className="absolute -right-6 -bottom-6 w-full h-full bg-primary/20 rounded-[40px] -z-10 shadow-xl blur-xl"></div>
              <div className="absolute -left-6 -top-6 w-full h-full bg-accent/10 rounded-[40px] -z-10 shadow-xl blur-xl"></div>

              {/* Floating Stat Card */}
              <div className="absolute -right-12 lg:-right-16 top-16 section-container !p-6 w-56 lg:w-64 z-30 scale-95 lg:scale-100 border border-white/20 shadow-2xl backdrop-blur-3xl">
                <div className="space-y-6">
                  <div>
                    <div className="text-2xl font-black leading-none text-primary">319+</div>
                    <div className="text-[10px] font-extrabold text-muted-foreground uppercase mt-1 tracking-wider">Business Roles</div>
                  </div>
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-5">
                    <div className="text-2xl font-black leading-none text-accent">265+</div>
                    <div className="text-[10px] font-extrabold text-muted-foreground uppercase mt-1 tracking-wider">Creative Roles</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Sections */}
      <div className="container py-12 lg:py-20 space-y-24 lg:space-y-40">

        {/* Categories Section */}
        <section className="section-container reveal" style={{animationDelay: '0.4s'}}>
          <div className="flex flex-col md:flex-row items-center justify-between mb-12 text-center md:text-left gap-4">
            <div>
              <h2 className="mb-2">Search by Category</h2>
              <p className="text-muted-foreground font-medium">Explore high-impact opportunities across all industries</p>
            </div>
            <Link href="#" className="group flex items-center gap-3 text-primary font-black no-underline transition-all hover:gap-5">
              SEE ALL <span className="text-2xl transition-transform group-hover:translate-x-2">→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {CATEGORIES.map(cat => (
              <div key={cat.id} className="glass-card p-10 text-center group cursor-pointer border-transparent hover:border-primary/30">
                <div className="text-5xl mb-6 flex justify-center">
                  <div className="w-24 h-24 bg-primary/5 group-hover:bg-primary group-hover:text-white rounded-[2rem] flex items-center justify-center transition-all duration-500 shadow-sm border border-primary/10">
                    {cat.icon}
                  </div>
                </div>
                <h3 className="mb-2 text-xl font-bold">{cat.name}</h3>
                <p className="text-xs font-black text-primary uppercase tracking-widest leading-none opacity-80">{cat.open} OPEN POSITIONS</p>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Jobs Section */}
        <section className="reveal" style={{animationDelay: '0.6s'}}>
          <div className="text-center mb-16">
            <h2 className="mb-3">Featured Opportunities</h2>
            <p className="text-muted-foreground font-medium max-w-2xl mx-auto">Handpicked roles from the world's most innovative fintech, health-tech, and AI companies</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {FEATURED_JOBS.map(job => (
              <div key={job.id} className="glass-card p-7 hover:border-primary/50 flex flex-col h-full bg-white dark:bg-gray-800/50 relative overflow-hidden group">
                {/* Decorative Accent */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full transform translate-x-12 -translate-y-12 group-hover:translate-x-8 group-hover:-translate-y-8 transition-transform"></div>
                
                <div className="mb-6 flex justify-between items-start relative z-10">
                  <span className="text-[10px] text-primary font-black uppercase tracking-[0.1em] bg-primary/10 px-3 py-1.5 rounded-lg border border-primary/10">
                    {job.category}
                  </span>
                  <button className="text-lg opacity-40 hover:opacity-100 hover:text-primary transition-all transform hover:scale-125">🔖</button>
                </div>
                
                <h3 className="mb-6 text-xl font-black leading-tight flex-grow cursor-pointer hover:text-primary transition-colors pr-8">
                  {job.title}
                </h3>
                
                <div className="space-y-4 mb-10 relative z-10">
                  <div className="flex items-center text-sm font-bold text-muted-foreground gap-2">
                    <span className="text-primary opacity-70">📍</span> {job.location}
                  </div>
                  <div className="flex items-center text-sm font-bold text-muted-foreground/60 gap-2">
                    <span className="text-primary opacity-70">🕑</span> {job.type}
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-6 border-t border-gray-200 dark:border-gray-700 relative z-10 mt-auto">
                  <div>
                    <div className="text-[10px] font-black text-muted-foreground uppercase tracking-tight mb-1 opacity-50">PUBLISHED BY</div>
                    <div className="text-sm font-bold">{job.company}</div>
                  </div>
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-lg border border-white/20 transform group-hover:scale-110 transition-transform"
                    style={{ backgroundColor: job.logoBg }}
                  >
                    {job.logo}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <button className="btn-outline px-12 py-4 text-lg">Load More Premium Jobs</button>
          </div>
        </section>
      </div>
    </div>
  );
}
