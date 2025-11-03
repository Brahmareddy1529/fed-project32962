"use client"

import { useState } from "react"
import { Briefcase } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Home() {
  const [role, setRole] = useState<"admin" | "student" | null>(null)

  if (role === "admin") {
    return <AdminLoginPage />
  }

  if (role === "student") {
    return <StudentLoginPage />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-primary p-3 rounded-xl">
              <Briefcase className="w-8 h-8 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-2">CareerPath</h1>
          <p className="text-muted-foreground text-lg">Your Gateway to Professional Success</p>
        </div>

        {/* Role Selection */}
        <div className="space-y-4 bg-card rounded-2xl p-8 border border-border shadow-sm">
          <h2 className="text-xl font-semibold text-foreground mb-6">Select Your Role</h2>

          <Button
            onClick={() => setRole("student")}
            size="lg"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl"
          >
            Student Login
          </Button>

          <Button onClick={() => setRole("admin")} variant="outline" size="lg" className="w-full rounded-xl border-2">
            Admin Login
          </Button>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-muted-foreground mt-8">
          Demo credentials: admin@demo.com / student@demo.com (password: demo123)
        </p>
      </div>
    </div>
  )
}

function AdminLoginPage() {
  const [email, setEmail] = useState("admin@demo.com")
  const [password, setPassword] = useState("demo123")
  const [loading, setLoading] = useState(false)

  const handleLogin = () => {
    setLoading(true)
    setTimeout(() => {
      localStorage.setItem("userRole", "admin")
      localStorage.setItem("userEmail", email)
      window.location.href = "/admin/dashboard"
    }, 500)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-3">
            <div className="bg-primary p-2 rounded-lg">
              <Briefcase className="w-6 h-6 text-primary-foreground" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-foreground">Admin Portal</h2>
          <p className="text-muted-foreground text-sm mt-1">Manage resources, counselors & platform</p>
        </div>

        <div className="bg-card rounded-2xl p-8 border border-border shadow-sm space-y-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="admin@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="••••••••"
            />
          </div>

          <Button
            onClick={handleLogin}
            disabled={loading}
            size="lg"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl"
          >
            {loading ? "Logging in..." : "Sign In"}
          </Button>
        </div>

        <Button
          variant="ghost"
          onClick={() => (window.location.href = "/")}
          className="w-full mt-6 text-muted-foreground hover:text-foreground"
        >
          Back to Role Selection
        </Button>
      </div>
    </div>
  )
}

function StudentLoginPage() {
  const [email, setEmail] = useState("student@demo.com")
  const [password, setPassword] = useState("demo123")
  const [loading, setLoading] = useState(false)

  const handleLogin = () => {
    setLoading(true)
    setTimeout(() => {
      localStorage.setItem("userRole", "student")
      localStorage.setItem("userEmail", email)
      window.location.href = "/student/dashboard"
    }, 500)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-3">
            <div className="bg-accent p-2 rounded-lg">
              <Briefcase className="w-6 h-6 text-accent-foreground" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-foreground">Student Portal</h2>
          <p className="text-muted-foreground text-sm mt-1">Explore careers & book counseling sessions</p>
        </div>

        <div className="bg-card rounded-2xl p-8 border border-border shadow-sm space-y-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              placeholder="student@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              placeholder="••••••••"
            />
          </div>

          <Button
            onClick={handleLogin}
            disabled={loading}
            size="lg"
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground rounded-xl"
          >
            {loading ? "Logging in..." : "Sign In"}
          </Button>
        </div>

        <Button
          variant="ghost"
          onClick={() => (window.location.href = "/")}
          className="w-full mt-6 text-muted-foreground hover:text-foreground"
        >
          Back to Role Selection
        </Button>
      </div>
    </div>
  )
}
