"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ArrowRight, HelpCircle, Phone, Briefcase, Leaf } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "About Us", href: "about", icon: HelpCircle },
    { name: "Our Services", href: "services", icon: Briefcase },
    { name: "Our Impact", href: "impact", icon: Leaf },
    { name: "Contact", href: "contact", icon: Phone },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-brand-green/10 bg-background/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative flex h-12 w-12 items-center justify-center">
              <Image 
                src="/logo.png" 
                alt="GreenCycle Logo" 
                fill 
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-sans text-lg font-bold tracking-tight text-brand-dark sm:text-xl">
                GREENCYCLE
              </span>
              <span className="font-sans text-[10px] font-semibold tracking-widest text-brand-gold uppercase -mt-1">
                Cameroon Ltd
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.name}
                  href={`${link.href}`}
                  className="group flex items-center gap-2 font-sans text-sm font-medium text-brand-dark/80 transition-colors duration-300 hover:text-brand-green"
                >
                  <Icon className="h-4 w-4 icon-soft-propagate" />
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden md:flex items-center">
            <Link
              href="investors"
              className="group flex items-center gap-2 border border-brand-green bg-brand-green px-5 py-2.5 font-sans text-sm font-semibold text-background transition-all duration-300 hover:bg-brand-dark hover:border-brand-dark"
            >
              Partner With Us
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 text-brand-dark hover:text-brand-green focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out border-b border-brand-green/10 bg-background ${
          isOpen ? "max-h-screen opacity-100 visible" : "max-h-0 opacity-0 invisible overflow-hidden"
        }`}
        id="mobile-menu"
      >
        <div className="space-y-1 px-4 py-6 sm:px-6">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.name}
                href={`${link.href}`}
                onClick={() => setIsOpen(false)}
                className="group flex items-center gap-4 border-b border-brand-green/5 py-4 font-sans text-base font-medium text-brand-dark hover:text-brand-green"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-green/10 bg-brand-green/5">
                  <Icon className="h-4 w-4 icon-soft-propagate" />
                </div>
                {link.name}
              </Link>
            );
          })}
          <div className="pt-6">
            <Link
              href="investors"
              onClick={() => setIsOpen(false)}
              className="group flex w-full items-center justify-center gap-2 border border-brand-green bg-brand-green py-3.5 font-sans text-sm font-semibold text-background transition-all duration-300 hover:bg-brand-dark hover:border-brand-dark"
            >
              Partner With Us
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}