"use client"

import { useEffect, useState } from "react"
import { Navbar } from "@/components/shared/navbar"
import { Search, Filter, TrendingUp, BookmarkIcon } from "lucide-react"

interface Career {
  id: number
  title: string
  domain: string
  description: string
  salary: string
  demand: "Low" | "Medium" | "High" | "Very High"
  skills: string[]
  growthRate: number
  saved: boolean
}

const careerDatabase: Career[] = [
  {
    id: 1,
    title: "Software Engineer",
    domain: "Technology",
    description: "Design and develop scalable software systems and applications",
    salary: "$80,000 - $150,000",
    demand: "Very High",
    skills: ["Programming", "Problem Solving", "System Design", "Collaboration"],
    growthRate: 22,
    saved: false,
  },
  {
    id: 2,
    title: "Data Scientist",
    domain: "Analytics",
    description: "Extract insights from complex datasets to drive business decisions",
    salary: "$90,000 - $160,000",
    demand: "Very High",
    skills: ["Statistics", "Python", "Machine Learning", "Data Visualization"],
    growthRate: 36,
    saved: false,
  },
  {
    id: 3,
    title: "UX/UI Designer",
    domain: "Design",
    description: "Create intuitive and beautiful user interfaces and experiences",
    salary: "$70,000 - $130,000",
    demand: "High",
    skills: ["Design Thinking", "Prototyping", "User Research", "Wireframing"],
    growthRate: 15,
    saved: false,
  },
  {
    id: 4,
    title: "Product Manager",
    domain: "Management",
    description: "Lead product strategy, roadmap, and go-to-market initiatives",
    salary: "$100,000 - $180,000",
    demand: "High",
    skills: ["Leadership", "Analytics", "Communication", "Strategic Thinking"],
    growthRate: 18,
    saved: false,
  },
  {
    id: 5,
    title: "Cloud Architect",
    domain: "Technology",
    description: "Design and implement enterprise cloud infrastructure solutions",
    salary: "$120,000 - $200,000",
    demand: "Very High",
    skills: ["Cloud Services", "DevOps", "Security", "Architecture Design"],
    growthRate: 28,
    saved: false,
  },
  {
    id: 6,
    title: "Content Strategist",
    domain: "Marketing",
    description: "Develop and execute content strategies for digital platforms",
    salary: "$60,000 - $110,000",
    demand: "Medium",
    skills: ["Writing", "SEO", "Analytics", "Storytelling"],
    growthRate: 12,
    saved: false,
  },
]

export default function CareersPage() {
  const [email, setEmail] = useState("")
  const [mounted, setMounted] = useState(false)
  const [careers, setCareers] = useState<Career[]>(careerDatabase)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterDomain, setFilterDomain] = useState<string>("All")
  const [filterDemand, setFilterDemand] = useState<string>("All")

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

  const toggleSave = (id: number) => {
    setCareers(careers.map((c) => (c.id === id ? { ...c, saved: !c.saved } : c)))
  }

  const domains = ["All", ...new Set(careers.map((c) => c.domain))]
  const demands = ["All", "Low", "Medium", "High", "Very High"] as const

  const filteredCareers = careers.filter(
    (c) =>
      (c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.description.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (filterDomain === "All" || c.domain === filterDomain) &&
      (filterDemand === "All" || c.demand === filterDemand),
  )

  const demandColor = {
    Low: "text-gray-600 dark:text-gray-400",
    Medium: "text-yellow-600 dark:text-yellow-400",
    High: "text-orange-600 dark:text-orange-400",
    "Very High": "text-red-600 dark:text-red-400",
  }

  const demandBg = {
    Low: "bg-gray-100 dark:bg-gray-900",
    Medium: "bg-yellow-100 dark:bg-yellow-900",
    High: "bg-orange-100 dark:bg-orange-900",
    "Very High": "bg-red-100 dark:bg-red-900",
  }

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-background">
      <Navbar role="student" email={email} />

      <main className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Explore Career Paths</h1>
            <p className="text-muted-foreground">Discover in-demand careers aligned with your interests</p>
          </div>

          {/* Filters */}
          <div className="bg-card rounded-2xl p-6 border border-border mb-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Career name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Domain</label>
                <select
                  value={filterDomain}
                  onChange={(e) => setFilterDomain(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  {domains.map((domain) => (
                    <option key={domain} value={domain}>
                      {domain}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Market Demand</label>
                <select
                  value={filterDemand}
                  onChange={(e) => setFilterDemand(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  {demands.map((demand) => (
                    <option key={demand} value={demand}>
                      {demand}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-end">
                <button
                  onClick={() => {
                    setSearchTerm("")
                    setFilterDomain("All")
                    setFilterDemand("All")
                  }}
                  className="w-full px-4 py-2 bg-muted hover:bg-muted/80 text-foreground rounded-lg transition flex items-center justify-center gap-2"
                >
                  <Filter className="w-4 h-4" />
                  Reset
                </button>
              </div>
            </div>
          </div>

          {/* Careers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCareers.map((career) => (
              <div
                key={career.id}
                className="bg-card rounded-2xl border border-border hover:shadow-lg transition overflow-hidden group"
              >
                {/* Card Header */}
                <div className="p-6 pb-4">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-1">{career.title}</h3>
                      <p className="text-sm text-accent font-medium">{career.domain}</p>
                    </div>
                    <button
                      onClick={() => toggleSave(career.id)}
                      className="text-muted-foreground hover:text-accent transition"
                    >
                      <BookmarkIcon className={`w-5 h-5 ${career.saved ? "fill-accent text-accent" : ""}`} />
                    </button>
                  </div>

                  <p className="text-sm text-muted-foreground mb-4">{career.description}</p>

                  {/* Stats */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">Salary Range</span>
                      <span className="text-sm font-semibold text-foreground">{career.salary}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">Growth Rate</span>
                      <div className="flex items-center gap-1">
                        <TrendingUp className="w-4 h-4 text-green-600 dark:text-green-400" />
                        <span className="text-sm font-semibold text-green-600 dark:text-green-400">
                          {career.growthRate}%
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4 pb-4 border-b border-border">
                    <p className="text-xs text-muted-foreground mb-2">Market Demand</p>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${demandBg[career.demand]} ${demandColor[career.demand]}`}
                    >
                      {career.demand}
                    </span>
                  </div>
                </div>

                {/* Skills */}
                <div className="px-6 pb-6">
                  <p className="text-xs font-semibold text-foreground mb-3 uppercase tracking-wide">Key Skills</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {career.skills.map((skill, idx) => (
                      <span key={idx} className="px-3 py-1 bg-accent/10 text-accent text-xs rounded-full font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>

                  <button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-medium py-2 rounded-lg transition">
                    Explore Career
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredCareers.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No careers found matching your criteria</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
