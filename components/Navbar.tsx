"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, Bookmark, User, Heart, LogOut, Menu, Film } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string) => pathname === path;

  const navItems = [
    { href: "/home", label: "Home", icon: Home },
    { href: "/browse", label: "Browse", icon: Film },
    { href: "/search", label: "Search", icon: Search },
    { href: "/watchlist", label: "My List", icon: Bookmark },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-md supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/home" className="flex items-center space-x-2 group transition-transform duration-300 hover:scale-105">
            <div className="relative">
              <Heart className="h-6 w-6 text-primary fill-primary transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12" />
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <span className="text-xl font-bold gradient-text">LoveWorld Streams</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href} className="animate-slideIn" style={{ animationDelay: `${index * 0.1}s` }}>
                  <Button
                    variant={isActive(item.href) ? "default" : "ghost"}
                    className="flex items-center space-x-2 transition-all duration-300 hover:scale-105 relative group"
                  >
                    <Icon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                    <span className="relative">
                      {item.label}
                      {isActive(item.href) && (
                        <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary animate-scaleIn" />
                      )}
                    </span>
                  </Button>
                </Link>
              );
            })}
          </div>

          {/* Right side - Theme Toggle, Profile & Logout */}
          <div className="hidden md:flex items-center space-x-2">
            <ThemeToggle />
            <Link href="/profile">
              <Button variant="ghost" size="icon" className="transition-all duration-300 hover:scale-110">
                <User className="h-5 w-5" />
              </Button>
            </Link>
            <Button variant="ghost" size="icon" className="transition-all duration-300 hover:scale-110">
              <LogOut className="h-5 w-5" />
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t py-4 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href} onClick={() => setIsMobileMenuOpen(false)}>
                  <Button
                    variant={isActive(item.href) ? "default" : "ghost"}
                    className="w-full justify-start space-x-2"
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Button>
                </Link>
              );
            })}
            <div className="flex items-center space-x-2 pt-2">
              <div className="flex-1">
                <ThemeToggle />
              </div>
              <Link href="/profile" className="flex-1" onClick={() => setIsMobileMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start space-x-2">
                  <User className="h-4 w-4" />
                  <span>Profile</span>
                </Button>
              </Link>
              <Button variant="ghost" className="flex-1 justify-start space-x-2">
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

