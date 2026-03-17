"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
    const pathname = usePathname();

    const navLinks = [
        { name: "Find Jobs", href: "/jobs" },
        { name: "Companies", href: "/companies" },
        { name: "Candidates", href: "/candidates" },
        { name: "Blog", href: "/blog" },
    ];

    return (
        <nav className="glass-nav py-4 lg:py-5">
            <div className="container flex items-center justify-between">
                <div className="flex items-center gap-10">
                    <Link href="/" className="text-2xl font-black tracking-tight text-foreground dark:text-white no-underline">
                        Job<span className="text-primary italic">ster</span>
                    </Link>
                    <div className="hidden lg:flex items-center gap-8 text-sm font-bold">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`no-underline transition-colors ${pathname === link.href ? "text-primary" : "text-gray-500 hover:text-primary dark:hover:text-white"
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <ThemeToggle />
                    <Link href="/login" className="hidden sm:block text-sm font-bold text-gray-500 hover:text-primary no-underline transition-colors">Login</Link>
                    <Link href="/signup" className="btn-outline no-underline px-6 py-2">Sign in</Link>
                </div>
            </div>
        </nav>
    );
}
