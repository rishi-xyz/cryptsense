import Link from "next/link";
import { Button } from "./ui/button";
import Image from "next/image";
import { NavbarMenu } from "./navbar-menu";
import { cn } from "@/src/lib/utils";

export function Navbar() {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center p-4 md:p-6">
            <nav className="relative w-full max-w-7xl mx-auto">
                <div className={cn(
                    "relative backdrop-blur-xl bg-white/70 dark:bg-black/70",
                    "border border-white/20 dark:border-white/10",
                    "rounded-2xl shadow-xl shadow-black/5 dark:shadow-black/20",
                    "flex items-center justify-between px-6 md:px-8 py-4",
                    "transition-all duration-300 ease-out",
                    "hover:shadow-2xl hover:shadow-black/10 dark:hover:shadow-black/30"
                )}>
                    {/* Subtle gradient overlay */}
                    <div className="absolute inset-0 rounded-2xl bg-linear-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5 pointer-events-none" />

                    {/**Logo */}
                    <div className="relative flex items-center gap-3 group">
                        <div className="relative">
                            <Image
                                src={"/logo.png"}
                                alt="logo"
                                width={32}
                                height={32}
                                className="rounded-full transition-transform duration-300 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 rounded-full bg-linear-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                        </div>
                        <span className="font-sans text-xl font-bold bg-linear-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent tracking-tight">
                            CryptSense
                        </span>
                    </div>

                    {/**Navigations */}
                    <div className="hidden md:flex items-center gap-8">
                        {[
                            { href: "#", label: "Features" },
                            { href: "#", label: "About" },
                            { href: "#", label: "Contact" },
                            { href: "#", label: "Alerts" }
                        ].map((item) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                className={cn(
                                    "relative text-sm font-medium",
                                    "text-gray-600 dark:text-gray-300",
                                    "hover:text-gray-900 dark:hover:text-white",
                                    "transition-colors duration-200",
                                    "after:absolute after:bottom-0.5 after:left-0 after:w-0",
                                    "after:h-0.5 after:bg-linear-to-r after:from-blue-500 after:to-purple-500",
                                    "after:transition-all after:duration-300",
                                    "hover:after:w-full"
                                )}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>

                    {/**Platform Button */}
                    <div className="hidden md:flex items-center gap-4">
                        <Button
                            asChild
                            className={cn(
                                "relative overflow-hidden",
                                "bg-linear-to-r from-blue-600 to-purple-600",
                                "hover:from-blue-700 hover:to-purple-700",
                                "text-white font-semibold",
                                "px-6 py-2.5",
                                "rounded-xl",
                                "shadow-lg shadow-blue-500/25",
                                "transition-all duration-300",
                                "hover:shadow-xl hover:shadow-blue-500/30",
                                "hover:scale-[1.02]",
                                "active:scale-[0.98]"
                            )}
                        >
                            <Link href={"/platform"}>
                                Platform
                            </Link>
                        </Button>
                    </div>

                    <NavbarMenu />
                </div>
            </nav>
        </header>
    );
}