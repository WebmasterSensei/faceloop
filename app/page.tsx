"use client";

import { useState, useEffect } from "react";
import {
  Home,
  Users,
  MessageCircle,
  Bell,
  Search,
  ThumbsUp,
  Share2,
  Moon,
  Sun
} from "lucide-react";
import PostComponents from "./components/post-components";

export default function HomeScreen() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
      {/* Top Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-gray-800 shadow">
        <div className="flex items-center justify-between px-4 h-14">
          <div className="flex items-center gap-2">
            <span className="text-blue-600 font-bold text-2xl">Face Loop</span>
            <div className="hidden md:flex items-center bg-gray-100 dark:bg-gray-700 rounded-full px-3 py-1">
              <Search className="w-4 h-4 text-gray-500 dark:text-gray-300" />
              <input
                className="bg-transparent outline-none px-2 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-500"
                placeholder="Aa..."
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <Home className="w-6 h-6 text-blue-600" />
            <Users className="w-6 h-6 text-gray-500 dark:text-gray-300" />
            <MessageCircle className="w-6 h-6 text-gray-500 dark:text-gray-300" />
            <Bell className="w-6 h-6 text-gray-500 dark:text-gray-300" />
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <main className="pt-16 max-w-8xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-4 px-4">
        {/* Left Sidebar */}
        <aside className="hidden md:block col-span-1">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow">
            Profile / Shortcuts
          </div>
        </aside>

        {/* Feed */}
        <section className="col-span-1 md:col-span-2 space-y-4">
          {/* Create Post */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow">
            <input
              className="w-full bg-gray-100 dark:bg-gray-700 rounded-full px-4 py-2 outline-none text-gray-900 dark:text-gray-100"
              placeholder="What's on your mind?"
            />
          </div>

          {/* Post */}
          <div className="h-[calc(100vh-160px)] rounded-xl overflow-y-auto">
            <PostComponents />
            
          </div>
        </section>

        {/* Right Sidebar */}
        <aside className="hidden md:block col-span-1">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow">
            Contacts / Ads
          </div>
        </aside>
      </main>
    </div>
  );
}
