"use client";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 text-center">
      {/* Heading */}
      <h1 className="text-4xl font-extrabold text-gray-900 mb-6">
        About <span className="text-blue-600">DevNotes</span>
      </h1>

      {/* Subheading */}
      <p className="text-lg text-gray-600 leading-relaxed mb-10">
        DevNotes is a <span className="font-semibold">Markdown-based notes app</span> 
        built as a <span className="text-blue-600 font-semibold">Tutorial Project </span> 
        to learn and practice Next.js.  
        <br />
        It demonstrates API routes, Prisma database, and modern UI styling with Tailwind CSS.
      </p>

      {/* Illustration */}
      <div className="flex justify-center">
        <Image
          src="/Add notes-amico.svg" // 👈 place image in public/about-illustration.svg
          alt="About DevNotes Illustration"
          width={500}
          height={350}
          className="rounded-lg shadow-lg"
        />
      </div>
    </div>
  );
}
