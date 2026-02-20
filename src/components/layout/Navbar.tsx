'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const countries = [
    { name: 'UAE', href: '/uae', flag: '🇦🇪' },
    { name: 'Canada', href: '/canada', flag: '🇨🇦' },
    { name: 'Singapore', href: '/singapore', flag: '🇸🇬' },
    { name: 'Germany', href: '/germany', flag: '🇩🇪' },
    { name: 'Australia', href: '/australia', flag: '🇦🇺' },
    { name: 'UK', href: '/uk', flag: '🇬🇧' },
  ];

  return (
    <nav className="bg-[#003366] text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Globe className="h-8 w-8 text-yellow-400" />
            <div>
              <span className="font-bold text-xl">DSF Global</span>
              <span className="block text-xs text-blue-200">International Portal</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {countries.map((country) => (
              <Link
                key={country.name}
                href={country.href}
                className="px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors flex items-center space-x-1"
              >
                <span>{country.flag}</span>
                <span>{country.name}</span>
              </Link>
            ))}
            <Link
              href="/admin/login"
              className="ml-4 px-4 py-2 bg-yellow-500 text-gray-900 rounded-md text-sm font-bold hover:bg-yellow-400 transition-colors"
            >
              Admin
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-md hover:bg-blue-700"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <div className="grid grid-cols-2 gap-2">
              {countries.map((country) => (
                <Link
                  key={country.name}
                  href={country.href}
                  className="px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
                  onClick={() => setIsOpen(false)}
                >
                  <span>{country.flag}</span>
                  <span>{country.name}</span>
                </Link>
              ))}
            </div>
            <Link
              href="/admin/login"
              className="mt-2 block px-4 py-2 bg-yellow-500 text-gray-900 rounded-md text-sm font-bold hover:bg-yellow-400 transition-colors text-center"
              onClick={() => setIsOpen(false)}
            >
              Admin Portal
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
