"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/notes", label: "Notes" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        
        {/* Logo / Brand */}
        <Link href="/" className="text-2xl font-extrabold text-blue-600 tracking-tight">
          DevNotes
        </Link>

        {/* Navigation Links */}
        <div className="flex space-x-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors duration-200 
                ${pathname === link.href 
                  ? "text-blue-600 border-b-2 border-blue-600 pb-1" 
                  : "text-gray-700 hover:text-blue-600 hover:border-b-2 hover:border-blue-400 pb-1"
                }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
