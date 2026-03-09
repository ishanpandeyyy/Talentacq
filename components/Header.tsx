'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <div className="relative w-12 h-12">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/company%20logo_updated-clUa4yePgzAH1g5cFMQbbkuw5ewANx.png"
              alt="AS Global AI Logo"
              width={48}
              height={48}
              priority
              className="object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold text-gray-900">AS Global</span>
            <span className="text-xs text-blue-600 font-semibold">AI</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
            Home
          </Link>
          <Link href="/#services" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
            Services
          </Link>
          <Link href="/#features" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
            Features
          </Link>
          <Link href="/careers" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
            Careers
          </Link>
          <a
            href="mailto:contact@asglobalservicesai.com"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Contact
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <div className="w-6 h-0.5 bg-gray-900"></div>
          <div className="w-6 h-0.5 bg-gray-900"></div>
          <div className="w-6 h-0.5 bg-gray-900"></div>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <nav className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-4">
            <Link
              href="/"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/#services"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Services
            </Link>
            <Link
              href="/#features"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Features
            </Link>
            <Link
              href="/careers"
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Careers
            </Link>
            <a
              href="mailto:contact@asglobalservicesai.com"
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium text-center"
            >
              Contact
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
