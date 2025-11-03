"use client"

import { Briefcase, LogOut, Menu, X } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

export function Navbar({ role, email }: { role: string; email: string }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    localStorage.removeItem("userRole")
    localStorage.removeItem("userEmail")
    window.location.href = "/"
  }

  return (
    <nav className="bg-sidebar border-b border-sidebar-border">
      <div className="px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href={role === "admin" ? "/admin/dashboard" : "/student/dashboard"} className="flex items-center gap-3">
            <div className="bg-primary p-2 rounded-lg">
              <Briefcase className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-sidebar-foreground hidden sm:inline">CareerPath</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <nav className="flex items-center gap-6">
              {role === "admin" ? (
                <>
                  <Link href="/admin/dashboard" className="text-sidebar-foreground hover:text-primary transition">
                    Dashboard
                  </Link>
                  <Link href="/admin/resources" className="text-sidebar-foreground hover:text-primary transition">
                    Resources
                  </Link>
                  <Link href="/admin/counselors" className="text-sidebar-foreground hover:text-primary transition">
                    Counselors
                  </Link>
                  <Link href="/admin/sessions" className="text-sidebar-foreground hover:text-primary transition">
                    Sessions
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/student/dashboard" className="text-sidebar-foreground hover:text-accent transition">
                    Dashboard
                  </Link>
                  <Link href="/student/careers" className="text-sidebar-foreground hover:text-accent transition">
                    Careers
                  </Link>
                  <Link href="/student/counselors" className="text-sidebar-foreground hover:text-accent transition">
                    Counselors
                  </Link>
                  <Link href="/student/sessions" className="text-sidebar-foreground hover:text-accent transition">
                    My Sessions
                  </Link>
                  <Link href="/student/resources" className="text-sidebar-foreground hover:text-accent transition">
                    Resources
                  </Link>
                  <Link href="/student/announcements" className="text-sidebar-foreground hover:text-accent transition">
                    Announcements
                  </Link>
                </>
              )}
            </nav>

            <div className="flex items-center gap-4 pl-6 border-l border-sidebar-border">
              <span className="text-sm text-muted-foreground">{email}</span>
              <button
                onClick={handleLogout}
                className="text-sidebar-foreground hover:text-destructive transition"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-sidebar-foreground">
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4">
            {role === "admin" ? (
              <>
                <Link href="/admin/dashboard" className="block text-sidebar-foreground hover:text-primary">
                  Dashboard
                </Link>
                <Link href="/admin/resources" className="block text-sidebar-foreground hover:text-primary">
                  Resources
                </Link>
                <Link href="/admin/counselors" className="block text-sidebar-foreground hover:text-primary">
                  Counselors
                </Link>
                <Link href="/admin/sessions" className="block text-sidebar-foreground hover:text-primary">
                  Sessions
                </Link>
              </>
            ) : (
              <>
                <Link href="/student/dashboard" className="block text-sidebar-foreground hover:text-accent">
                  Dashboard
                </Link>
                <Link href="/student/careers" className="block text-sidebar-foreground hover:text-accent">
                  Careers
                </Link>
                <Link href="/student/counselors" className="block text-sidebar-foreground hover:text-accent">
                  Counselors
                </Link>
                <Link href="/student/sessions" className="block text-sidebar-foreground hover:text-accent">
                  My Sessions
                </Link>
                <Link href="/student/resources" className="block text-sidebar-foreground hover:text-accent">
                  Resources
                </Link>
                <Link href="/student/announcements" className="block text-sidebar-foreground hover:text-accent">
                  Announcements
                </Link>
              </>
            )}
            <button
              onClick={handleLogout}
              className="block w-full text-left text-destructive hover:text-destructive/80 mt-4"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}
