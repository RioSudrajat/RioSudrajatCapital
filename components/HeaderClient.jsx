// File: components/HeaderClient.jsx

"use client"; // <-- Tandai sebagai Client Component
import React, { useState } from "react";
import { SignInButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import { LayoutDashboard, PenBox, Menu, X, TrendingUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";

const HeaderClient = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLinkClick = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false); // Tutup menu setelah diklik
  };

  // Seluruh JSX dari header Anda pindahkan ke sini
  return (
    <div className="fixed top-0 w-full bg-white/95 backdrop-blur-lg z-50 border-b border-gray-200/50 shadow-sm">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-gray-900">Rio Sudrajat</h1>
              <p className="text-xs text-blue-600 font-medium -mt-1">Capital</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <SignedOut>
            <div className="hidden md:flex items-center space-x-8">
              <span
                onClick={() => handleLinkClick("features")}
                className="text-gray-600 hover:text-blue-600 font-medium transition-colors duration-200 cursor-pointer"
              >
                Features
              </span>
              <span
                onClick={() => handleLinkClick("services")}
                className="text-gray-600 hover:text-blue-600 font-medium transition-colors duration-200 cursor-pointer"
              >
                Services
              </span>
              <span
                onClick={() => handleLinkClick("testimonials")}
                className="text-gray-600 hover:text-blue-600 font-medium transition-colors duration-200 cursor-pointer"
              >
                Testimonials
              </span>
            </div>
          </SignedOut>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-3">
            <SignedIn>
              <Link href="/dashboard">
                <Button
                  variant="outline"
                  className="flex items-center gap-2 border-blue-200 text-blue-700 hover:bg-blue-50 hover:border-blue-300 transition-all duration-200"
                >
                  <LayoutDashboard size={16} />
                  Dashboard
                </Button>
              </Link>
              <Link href="/transactions/create">
                <Button className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-md hover:shadow-lg transition-all duration-200">
                  <PenBox size={16} />
                  Add Transaction
                </Button>
              </Link>
            </SignedIn>
            <SignedOut>
              <SignInButton forceRedirectUrl="/dashboard">
                <Button
                  variant="outline"
                  className="border-blue-200 text-blue-700 hover:bg-blue-50 hover:border-blue-300 transition-all duration-200"
                >
                  Login
                </Button>
              </SignInButton>
              <Link href="/dashboard">
                <Button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-md hover:shadow-lg transition-all duration-200">
                  Get Started Free
                </Button>
              </Link>
            </SignedOut>
            <SignedIn>
              <UserButton
                appearance={{
                  elements: {
                    avatarBox:
                      "w-9 h-9 ring-2 ring-blue-100 hover:ring-blue-200 transition-all duration-200",
                  },
                }}
              />
            </SignedIn>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <SignedIn>
              <UserButton appearance={{ elements: { avatarBox: "w-8 h-8" } }} />
            </SignedIn>
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleMobileMenu}
              className="p-2"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-200/50">
            <div className="flex flex-col space-y-3 pt-4">
              <SignedOut>
                <span
                  onClick={() => handleLinkClick("features")}
                  className="text-gray-600 hover:text-blue-600 font-medium py-2 transition-colors duration-200 cursor-pointer"
                >
                  Features
                </span>
                <span
                  onClick={() => handleLinkClick("services")}
                  className="text-gray-600 hover:text-blue-600 font-medium py-2 transition-colors duration-200 cursor-pointer"
                >
                  Services
                </span>
                <span
                  onClick={() => handleLinkClick("testimonials")}
                  className="text-gray-600 hover:text-blue-600 font-medium py-2 transition-colors duration-200 cursor-pointer"
                >
                  Testimonials
                </span>
                <div className="border-t border-gray-200/50 my-2"></div>
              </SignedOut>
              <SignedIn>
                <Link
                  href="/dashboard"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-2 border-blue-200 text-blue-700 hover:bg-blue-50"
                  >
                    <LayoutDashboard size={16} />
                    Dashboard
                  </Button>
                </Link>
                <Link
                  href="/transactions/create"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Button className="w-full justify-start gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 mt-2">
                    <PenBox size={16} />
                    Add Transaction
                  </Button>
                </Link>
              </SignedIn>
              <SignedOut>
                <SignInButton forceRedirectUrl="/dashboard">
                  <Button
                    variant="outline"
                    className="w-full border-blue-200 text-blue-700 hover:bg-blue-50"
                  >
                    Login
                  </Button>
                </SignInButton>
                <Link
                  href="/dashboard"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 mt-2">
                    Get Started Free
                  </Button>
                </Link>
              </SignedOut>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
};

export default HeaderClient;
