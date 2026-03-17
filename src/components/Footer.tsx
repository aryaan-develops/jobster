"use client";
import React from "react";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="mt-20 py-20 bg-background border-t border-gray-200 dark:border-gray-800">
            <div className="container flex flex-col md:flex-row items-center justify-between gap-12 text-center md:text-left">
                <div className="text-3xl font-black tracking-tighter text-foreground">
                    <Link href="/" className="no-underline text-foreground">
                        Job<span className="text-primary italic">ster</span>
                    </Link>
                </div>
                <div className="flex flex-wrap justify-center gap-10 text-xs font-black text-muted-foreground uppercase tracking-widest">
                    {["Privacy", "Terms", "Support", "Cookies"].map(item => (
                        <Link key={item} href="#" className="no-underline hover:text-primary transition-colors">{item}</Link>
                    ))}
                </div>
                <div className="text-muted-foreground font-bold text-[10px] uppercase tracking-[0.2em] opacity-50">
                    © {new Date().getFullYear()} JOBSTER GLOBAL INC.
                </div>
            </div>
        </footer>
    );
}
