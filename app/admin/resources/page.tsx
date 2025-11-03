"use client"

import { useEffect, useState } from "react"
import { Navbar } from "@/components/shared/navbar"
import { Plus, Edit2, Trash2, Search, BookOpen } from "lucide-react"

interface Resource {
  id: number
  title: string
  type: "article" | "video" | "guide"
  category: string
  views: number
  dateAdded: string
}

const mockResources: Resource[] = [
  {
    id: 1,
    title: "Career Planning Guide 2024",
    type: "guide",
    category: "Planning",
    views: 1205,
    dateAdded: "2024-01-15",
  },
  {
    id: 2,
    title: "Interview Preparation Tips",
    type: "article",
    category: "Skills",
    views: 892,
    dateAdded: "2024-01-20",
  },
  {
    id: 3,
    title: "LinkedIn Profile Optimization",
    type: "video",
    category: "Networking",
    views: 654,
    dateAdded: "2024-01-25",
  },
  {
    id: 4,
    title: "Resume Writing Workshop",
    type: "guide",
    category: "Documents",
    views: 1540,
    dateAdded: "2024-02-01",
  },
  {
    id: 5,
    title: "Salary Negotiation Strategies",
    type: "article",
    category: "Career Growth",
    views: 723,
    dateAdded: "2024-02-05",
  },
]

export default function ResourcesPage() {
  const [email, setEmail] = useState("")
  const [mounted, setMounted] = useState(false)
  const [resources, setResources] = useState<Resource[]>(mockResources)
  const [searchTerm, setSearchTerm] = useState("")
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [newResource, setNewResource] = useState({ title: "", type: "article" as const, category: "" })

  useEffect(() => {
    const userRole = localStorage.getItem("userRole")
    const userEmail = localStorage.getItem("userEmail")

    if (userRole !== "admin") {
      window.location.href = "/"
      return
    }

    setEmail(userEmail || "")
    setMounted(true)
  }, [])

  const handleAddResource = () => {
    if (newResource.title && newResource.category) {
      const resource: Resource = {
        id: Math.max(...resources.map((r) => r.id), 0) + 1,
        title: newResource.title,
        type: newResource.type,
        category: newResource.category,
        views: 0,
        dateAdded: new Date().toISOString().split("T")[0],
      }
      setResources([...resources, resource])
      setNewResource({ title: "", type: "article", category: "" })
      setShowAddModal(false)
    }
  }

  const handleDelete = (id: number) => {
    setResources(resources.filter((r) => r.id !== id))
  }

  const filteredResources = resources.filter(
    (r) =>
      r.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.category.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-background">
      <Navbar role="admin" email={email} />

      <main className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">Career Resources</h1>
              <p className="text-muted-foreground">Manage articles, videos, and guides</p>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-lg flex items-center gap-2 transition"
            >
              <Plus className="w-5 h-5" />
              Add Resource
            </button>
          </div>

          {/* Search */}
          <div className="mb-6 relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search resources..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Resources Table */}
          <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Title</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Type</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Category</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Views</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Added</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredResources.map((resource) => (
                    <tr key={resource.id} className="border-b border-border hover:bg-muted/50 transition">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-primary/10 rounded-lg text-primary">
                            <BookOpen className="w-4 h-4" />
                          </div>
                          <span className="text-foreground font-medium">{resource.title}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-medium">
                          {resource.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-foreground">{resource.category}</td>
                      <td className="px-6 py-4 text-foreground font-medium">{resource.views}</td>
                      <td className="px-6 py-4 text-muted-foreground text-sm">{resource.dateAdded}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button className="p-2 hover:bg-muted rounded-lg text-muted-foreground hover:text-primary transition">
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(resource.id)}
                            className="p-2 hover:bg-muted rounded-lg text-muted-foreground hover:text-destructive transition"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Add Resource Modal */}
          {showAddModal && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
              <div className="bg-card rounded-2xl p-8 w-full max-w-md border border-border">
                <h2 className="text-2xl font-bold text-foreground mb-6">Add New Resource</h2>

                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Title</label>
                    <input
                      type="text"
                      value={newResource.title}
                      onChange={(e) => setNewResource({ ...newResource, title: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Resource title"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Type</label>
                    <select
                      value={newResource.type}
                      onChange={(e) => setNewResource({ ...newResource, type: e.target.value as any })}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="article">Article</option>
                      <option value="video">Video</option>
                      <option value="guide">Guide</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Category</label>
                    <input
                      type="text"
                      value={newResource.category}
                      onChange={(e) => setNewResource({ ...newResource, category: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="e.g., Skills, Planning"
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 px-4 py-2 rounded-lg border border-border text-foreground hover:bg-muted transition"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddResource}
                    className="flex-1 px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg transition"
                  >
                    Add Resource
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
