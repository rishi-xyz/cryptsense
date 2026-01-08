"use client";

import { Menu, X } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import Link from "next/link";
import { Button } from "./ui/button";
import { cn } from "@/src/lib/utils";
import { useState } from "react";

export const NavbarMenu = () => {
    const [isOpen, setIsOpen] = useState(false);

    const menuItems = [
        { href: "/", label: "Home" },
        { href: "/", label: "Features" },
        { href: "/", label: "About" },
        { href: "/", label: "Contact Us" }
    ];

    return (
        <div className="block md:hidden">
            <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
                <DropdownMenuTrigger
                    className={cn(
                        "relative group",
                        "p-3 rounded-xl",
                        "hover:bg-gray-100 dark:hover:bg-white/10",
                        "transition-all duration-200",
                        "data-[state=open]:bg-gray-100 dark:data-[state=open]:bg-white/10"
                    )}
                >
                    <div className="relative">
                        <Menu className={cn(
                            "w-5 h-5 text-gray-600 dark:text-gray-300",
                            "transition-all duration-300",
                            isOpen && "rotate-90 opacity-0"
                        )} />
                        <X className={cn(
                            "absolute top-0 left-0 w-5 h-5 text-gray-600 dark:text-gray-300",
                            "transition-all duration-300",
                            !isOpen && "rotate-90 opacity-0"
                        )} />
                    </div>
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                </DropdownMenuTrigger>

                <DropdownMenuContent
                    align="end"
                    className={cn(
                        "min-w-64 w-full",
                        "backdrop-blur-xl bg-white/90 dark:bg-black/90",
                        "border border-white/20 dark:border-white/10",
                        "rounded-2xl shadow-2xl shadow-black/10 dark:shadow-black/30",
                        "p-2",
                        "animate-in slide-in-from-top-2 duration-200"
                    )}
                >
                    {/* Gradient overlay for menu */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 pointer-events-none" />

                    <div className="relative space-y-1">
                        {menuItems.map((item, index) => (
                            <DropdownMenuItem key={item.label} asChild>
                                <Link
                                    href={item.href}
                                    className={cn(
                                        "relative w-full px-4 py-3 rounded-xl",
                                        "text-gray-700 dark:text-gray-200",
                                        "hover:bg-gray-100 dark:hover:bg-white/10",
                                        "transition-all duration-200",
                                        "hover:translate-x-1",
                                        "group/item"
                                    )}
                                    style={{
                                        animationDelay: `${index * 50}ms`
                                    }}
                                >
                                    <span className="relative z-10 font-medium">{item.label}</span>
                                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover/item:opacity-100 transition-opacity duration-200" />
                                </Link>
                            </DropdownMenuItem>
                        ))}

                        <div className="pt-2 border-t border-gray-200 dark:border-white/10">
                            <DropdownMenuItem asChild>
                                <Button
                                    asChild
                                    className={cn(
                                        "relative w-full overflow-hidden",
                                        "bg-gradient-to-r from-blue-600 to-purple-600",
                                        "hover:from-blue-700 hover:to-purple-700",
                                        "text-white font-semibold",
                                        "rounded-xl",
                                        "shadow-lg shadow-blue-500/25",
                                        "transition-all duration-300",
                                        "hover:shadow-xl hover:shadow-blue-500/30",
                                        "hover:scale-[1.02]",
                                        "active:scale-[0.98]"
                                    )}
                                >
                                    <Link href={"/platform"} className="flex items-center justify-center">
                                        Platform
                                    </Link>
                                </Button>
                            </DropdownMenuItem>
                        </div>
                    </div>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
};