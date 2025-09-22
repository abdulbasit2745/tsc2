"use client";

import Image from "next/image";
import React from "react";

const Home: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-purple-50 via-white to-purple-100 font-sans">
      {/* Navbar */}
      <header className="flex justify-between items-center px-10 py-6 shadow-md bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <h1 className="text-2xl font-extrabold text-purple-600">UniqBrand</h1>
        <nav className="hidden md:flex gap-6 text-gray-700 font-medium">
          <a href="#features" className="hover:text-purple-600 transition">
            Features
          </a>
          <a href="#contact" className="hover:text-purple-600 transition">
            Contact
          </a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-10 md:px-20 py-20">
        <div className="max-w-lg text-center md:text-left">
          <h2 className="text-4xl md:text-6xl font-extrabold text-gray-800 leading-tight">
            Discover a <span className="text-purple-600">Unique Design</span>{" "}
            with Next.js 15 ✨
          </h2>
          <p className="mt-6 text-lg text-gray-600">
            Build powerful and modern apps using <b>Next.js</b> +{" "}
            <b>Tailwind CSS</b>. Fully responsive and designed to impress.
          </p>
          <div className="mt-8 flex gap-4 justify-center md:justify-start">
            <a
              href="#"
              className="px-6 py-3 rounded-lg bg-purple-600 text-white font-semibold shadow hover:bg-purple-700 hover:scale-105 transition"
            >
              Get Started
            </a>
            <a
              href="#"
              className="px-6 py-3 rounded-lg border border-purple-600 text-purple-600 font-semibold hover:bg-purple-50 hover:scale-105 transition"
            >
              Explore
            </a>
          </div>
        </div>

        <div className="mt-10 md:mt-0">
          <Image
            src="/ab.jpg"
            alt="Hero Image"
            width={500}
            height={400}
            className="rounded-2xl shadow-xl"
            priority
          />
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="px-10 md:px-20 py-16 grid md:grid-cols-3 gap-10"
      >
        {[
          {
            title: "⚡ Super Fast",
            desc: "Optimized with Next.js 15 and Tailwind CSS.",
          },
          {
            title: "🎨 Beautiful Design",
            desc: "Clean UI with responsive layouts.",
          },
          {
            title: "🚀 Easy Deploy",
            desc: "One click deploy with Vercel support.",
          },
        ].map((item, index) => (
          <div
            key={index}
            className="p-6 bg-white rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-1 transform transition"
          >
            <h3 className="text-xl font-bold text-purple-600">{item.title}</h3>
            <p className="mt-3 text-gray-600">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-10 md:px-20 py-16 bg-white">
        <h3 className="text-3xl font-bold text-purple-600 mb-6">Contact Us</h3>
        <form className="grid gap-4 max-w-md">
          <input
            type="text"
            placeholder="Your Name"
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <textarea
            placeholder="Your Message"
            rows={4}
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          ></textarea>
          <button
            type="submit"
            className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition font-semibold"
          >
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-6 bg-gray-900 text-gray-400 text-center">
        <p>© {new Date().getFullYear()} UniqBrand. All rights reserved.</p>
        <div className="mt-3 space-x-6">
          <a href="#" className="hover:text-white">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-white">
            Terms
          </a>
        </div>
      </footer>
    </div>
  );
};

export default Home;
