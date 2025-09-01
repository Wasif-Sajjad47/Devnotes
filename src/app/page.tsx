"use client";
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center px-6 md:px-12">
        
        {/* Left Side - Text */}
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
            Tutorial Project on <span className="text-blue-600">Next.js</span>
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            This project demonstrates how to build a simple note-taking
            application with <strong>Next.js</strong>, <strong>Prisma</strong>,
            and <strong>Tailwind CSS</strong>.  
            Write, edit, and delete your notes — all in markdown ✍️
          </p>
          <a
            href="/notes"
            className="inline-block px-6 py-3 text-white font-medium bg-blue-600 rounded-lg shadow hover:bg-blue-700 transition"
          >
            Get Started →
          </a>
        </div>

        {/* Right Side - Image */}
        <div className="flex justify-center">
          <Image
            src="/undraw_design-notes_vwa7.svg" // place your SVG/PNG inside public folder
            alt="Note taking illustration"
            width={450}
            height={450}
            className="drop-shadow-lg"
          />
        </div>
      </div>
    </div>
  );
}
