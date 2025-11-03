"use client"

import { useEffect, useState } from "react"
import { Navbar } from "@/components/shared/navbar"
import { Briefcase, Star, Users, Clock, ArrowRight } from "lucide-react"
import Link from "next/link"

const featuredCareers = [
  {
    id: 1,
    title: "Software Engineer",
    domain: "Technology",
    demand: "High",
    salary: "$80-120k",
    description: "Build scalable systems and applications",
    color: "bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400",
  },
  {
    id: 2,
    title: "UX Designer",
    domain: "Design",
    demand: "High",
    salary: "$60-90k",
    description: "Create intuitive user experiences",
    color: "bg-purple-50 text-purple-600 dark:bg-purple-950 dark:text-purple-400",
  },
  {
    id: 3,
    title: "Data Analyst",
    domain: "Analytics",
    demand: "Very High",
    salary: "$70-100k",
    description: "Extract insights from complex data",
    color: "bg-green-50 text-green-600 dark:bg-green-950 dark:text-green-400",
  },
  {
    id: 4,
    title: "Product Manager",
    domain: "Management",
    demand: "High",
    salary: "$90-130k",
    description: "Lead product strategy and vision",
    color: "bg-orange-50 text-orange-600 dark:bg-orange-950 dark:text-orange-400",
  },
]

export default function StudentDashboard() {
  const [email, setEmail] = useState("")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const userRole = localStorage.getItem("userRole")
    const userEmail = localStorage.getItem("userEmail")

    if (userRole !== "student") {
      window.location.href = "/"
      return
    }

    setEmail(userEmail || "")
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-background">
      <Navbar role="student" email={email} />

      <main className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Welcome Back!</h1>
            <p className="text-muted-foreground">Explore career paths and schedule counseling sessions</p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="bg-card rounded-xl p-6 border border-border">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-accent/10 rounded-lg text-accent">
                  <Clock className="w-5 h-5" />
                </div>
                <span className="text-sm text-muted-foreground">Upcoming Sessions</span>
              </div>
              <p className="text-2xl font-bold text-foreground">3</p>
            </div>

            <div className="bg-card rounded-xl p-6 border border-border">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  <Briefcase className="w-5 h-5" />
                </div>
                <span className="text-sm text-muted-foreground">Explored Careers</span>
              </div>
              <p className="text-2xl font-bold text-foreground">12</p>
            </div>

            <div className="bg-card rounded-xl p-6 border border-border">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-secondary/10 rounded-lg text-secondary">
                  <Star className="w-5 h-5" />
                </div>
                <span className="text-sm text-muted-foreground">Saved Resources</span>
              </div>
              <p className="text-2xl font-bold text-foreground">8</p>
            </div>
          </div>

          {/* Featured Careers */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Featured Career Paths</h2>
                <p className="text-muted-foreground">Popular and in-demand careers for 2024</p>
              </div>
              <Link href="/student/careers" className="text-accent hover:text-accent/80 flex items-center gap-2">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {featuredCareers.map((career) => (
                <div
                  key={career.id}
                  className="bg-card rounded-xl p-6 border border-border hover:border-accent/50 hover:shadow-md transition cursor-pointer group"
                >
                  <div className={`p-3 rounded-lg ${career.color} mb-4 w-fit`}>
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">{career.title}</h3>
                  <p className="text-xs text-muted-foreground mb-3">{career.domain}</p>
                  <p className="text-sm text-muted-foreground mb-4">{career.description}</p>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-accent font-medium">High Demand</span>
                    <span className="text-foreground font-semibold">{career.salary}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Available Counselors */}
          <div className="bg-card rounded-xl p-6 border border-border">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Available Counselors</h2>
                <p className="text-muted-foreground">Expert guidance from experienced professionals</p>
              </div>
              <Link href="/student/counselors" className="text-accent hover:text-accent/80 flex items-center gap-2">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { name: "Dr. Priya Sharma", specialization: "Tech & Engineering", available: "Available" },
                { name: "Mr. Rajesh Patel", specialization: "Business & Management", available: "Available" },
                { name: "Ms. Anjali Verma", specialization: "Arts & Design", available: "Busy" },
              ].map((counselor, idx) => (
                <div key={idx} className="border border-border rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{counselor.name}</p>
                      <p className="text-xs text-muted-foreground">{counselor.specialization}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded-full ${
                        counselor.available === "Available"
                          ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400"
                          : "bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400"
                      }`}
                    >
                      {counselor.available}
                    </span>
                    <button className="text-accent hover:text-accent/80 text-sm font-medium">Book</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
