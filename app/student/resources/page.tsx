"use client"

import { useEffect, useState } from "react"
import { Navbar } from "@/components/shared/navbar"
import { BookOpen, Video, FileText, Search, Filter, Download } from "lucide-react"

interface Resource {
  id: number
  title: string
  type: "article" | "video" | "guide"
  category: string
  description: string
  views: number
  url?: string
}

const resourcesData: Resource[] = [
  {
    id: 1,
    title: "The Complete Career Planning Guide",
    type: "guide",
    category: "Planning",
    description: "Comprehensive guide covering career assessment, goal setting, and action planning.",
    views: 1205,
    url: "#",
  },
  {
    id: 2,
    title: "Interview Preparation Masterclass",
    type: "video",
    category: "Skills",
    description: "Learn proven techniques for acing technical and behavioral interviews.",
    views: 892,
    url: "#",
  },
  {
    id: 3,
    title: "LinkedIn Profile Optimization Tips",
    type: "article",
    category: "Networking",
    description: "Step-by-step guide to creating a compelling LinkedIn profile.",
    views: 654,
    url: "#",
  },
  {
    id: 4,
    title: "Resume Writing Workshop",
    type: "guide",
    category: "Documents",
    description: "Learn to craft a resume that gets noticed by recruiters.",
    views: 1540,
    url: "#",
  },
  {
    id: 5,
    title: "Salary Negotiation Strategies",
    type: "article",
    category: "Career Growth",
    description: "Expert tips on negotiating salary and benefits.",
    views: 723,
    url: "#",
  },
  {
    id: 6,
    title: "Career Transition Guide",
    type: "guide",
    category: "Planning",
    description: "Navigate career changes and transitions successfully.",
    views: 456,
    url: "#",
  },
]

export default function ResourcesPage() {
  const [email, setEmail] = useState("")
  const [mounted, setMounted] = useState(false)
  const [resources, setResources] = useState<Resource[]>(resourcesData)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterCategory, setFilterCategory] = useState<string>("All")
  const [filterType, setFilterType] = useState<string>("All")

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

  const categories = ["All", ...new Set(resources.map((r) => r.category))]
  const types = ["All", "article", "video", "guide"] as const

  const filteredResources = resources.filter(
    (r) =>
      (r.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.description.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (filterCategory === "All" || r.category === filterCategory) &&
      (filterType === "All" || r.type === filterType),
  )

  const typeConfig = {
    article: {
      icon: FileText,
      color: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400",
      label: "Article",
    },
    video: { icon: Video, color: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400", label: "Video" },
    guide: {
      icon: BookOpen,
      color: "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400",
      label: "Guide",
    },
  }

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-background">
      <Navbar role="student" email={email} />

      <main className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Learning Resources</h1>
            <p className="text-muted-foreground">Articles, videos, and guides to advance your career</p>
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
                    placeholder="Search resources..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Category</label>
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Type</label>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  {types.map((type) => (
                    <option key={type} value={type}>
                      {type === "All" ? "All Types" : type.charAt(0).toUpperCase() + type.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-end">
                <button
                  onClick={() => {
                    setSearchTerm("")
                    setFilterCategory("All")
                    setFilterType("All")
                  }}
                  className="w-full px-4 py-2 bg-muted hover:bg-muted/80 text-foreground rounded-lg transition flex items-center justify-center gap-2"
                >
                  <Filter className="w-4 h-4" />
                  Reset
                </button>
              </div>
            </div>
          </div>

          {/* Resources Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredResources.map((resource) => {
              const Type = typeConfig[resource.type]
              return (
                <div
                  key={resource.id}
                  className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg transition group"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className={`p-3 rounded-lg ${Type.color}`}>
                        <Type.icon className="w-5 h-5" />
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${Type.color}`}>{Type.label}</span>
                    </div>

                    <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-accent transition">
                      {resource.title}
                    </h3>

                    <p className="text-sm text-muted-foreground mb-4">{resource.description}</p>

                    <div className="flex items-center justify-between mb-4 pb-4 border-b border-border">
                      <span className="text-xs text-muted-foreground">Category</span>
                      <span className="text-sm font-medium text-accent">{resource.category}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{resource.views.toLocaleString()} views</span>
                      <button className="flex items-center gap-2 text-accent hover:text-accent/80 font-medium text-sm transition">
                        <Download className="w-4 h-4" />
                        Access
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {filteredResources.length === 0 && (
            <div className="text-center py-12">
              <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground text-lg">No resources found matching your criteria</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
