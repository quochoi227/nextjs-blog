import { Search } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-6 shadow-sm backdrop-blur-sm lg:px-10">
      {/* Left Section - Logo and Nav Links */}
      <div className="flex items-center gap-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="relative h-12 w-12">
            <Image
              alt="Tech Blog Logo"
              src="/images/my_header_logo.png"
              width={48}
              height={48}
              className="absolute"
            />
          </div>
          <span className="text-base font-semibold tracking-tight text-slate-900">
            Tech Blog
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          <Link href="/" className="hover:text-primary transition">
            Home
          </Link>
          <Link href="/categories" className="hover:text-primary transition">
            Categories
          </Link>
          <Link href="/about" className="hover:text-primary transition">
            About
          </Link>
          <Link href="/contact" className="hover:text-primary transition">
            Contact
          </Link>
        </div>
      </div>

      {/* Right Section - Search and Sign In */}
      <div className="flex items-center gap-4">
        {/* Search Bar */}
        <div className="hidden max-w-xs flex-1 md:block">
          <div className="flex items-center rounded-full bg-slate-50 px-3 py-1.5 ring-1 ring-slate-200">
            <div className="flex items-center justify-center pr-0 pl-4">
              <Search className="text-primary" />
            </div>
            <input
              type="text"
              placeholder="Search posts..."
              className="flex-1 bg-transparent px-2 text-sm text-slate-600 outline-none placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* Create Button */}
        <Link
          href="/create"
          className="bg-primary hover:bg-primary/90 inline-flex h-9 items-center justify-center rounded-full px-4 text-xs font-semibold text-white shadow-sm transition"
        >
          Tạo bài viết
        </Link>
      </div>
    </nav>
  )
}
