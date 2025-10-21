"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";

export const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return alert("Enter a valid email");
    setSubscribed(true);
    setEmail("");
  };

  const LINKS = {
    Product: [
      { name: "Features", href: "/features" },
      { name: "Pricing", href: "/pricing" },
      { name: "Roadmap", href: "/roadmap" },
    ],
    Resources: [
      { name: "Blog", href: "/blog" },
      { name: "Docs", href: "/docs" },
      { name: "Community", href: "/community" },
    ],
    Company: [
      { name: "About", href: "/about" },
      { name: "Careers", href: "/careers" },
      { name: "Contact", href: "/contact" },
    ],
  };

  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <a href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-gradient-to-br from-indigo-600 to-pink-500 text-white font-bold">
                IB
              </div>
              <div>
                <div className="font-semibold text-gray-900 dark:text-white">
                  InsightBoard
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  AI blogging & analytics platform
                </div>
              </div>
            </a>

            <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
              Empower creators with AI-driven insights, SEO, and engagement data.
            </p>
          </div>

          {/* Links */}
          {Object.entries(LINKS).map(([title, items]) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                {title}
              </h4>
              <ul className="space-y-2 text-sm">
                {items.map((i) => (
                  <li key={i.name}>
                    <a
                      href={i.href}
                      className="text-gray-600 dark:text-gray-300 hover:underline"
                    >
                      {i.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
              Subscribe
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Get the latest AI insights and product updates.
            </p>

            <form onSubmit={handleSubscribe} className="mt-3 flex gap-2">
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="flex-1 px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 text-sm"
              >
                Subscribe
              </button>
            </form>

            {subscribed && (
              <p className="text-green-600 text-sm mt-2">
                🎉 Subscribed successfully!
              </p>
            )}
          </div>
        </div>

        <div className="mt-10 border-t border-gray-200 dark:border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600 dark:text-gray-400">
          <p>© {new Date().getFullYear()} InsightBoard. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
