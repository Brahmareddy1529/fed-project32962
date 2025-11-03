"use client"

import { useEffect, useState } from "react"
import { Navbar } from "@/components/shared/navbar"
import { Plus, Edit2, Trash2, Megaphone, CalendarIcon, Eye } from "lucide-react"

interface Announcement {
  id: number
  title: string
  content: string
  type: "Webinar" | "Update" | "Event" | "Opportunity"
  date: string
  status: "Published" | "Draft"
  views?: number
}

const mockAnnouncements: Announcement[] = [
  {
    id: 1,
    title: "Tech Career Fair 2024",
    content: "Join us for our annual tech career fair featuring top companies like Google, Amazon, and Microsoft.",
    type: "Event",
    date: "2024-03-15",
    status: "Published",
    views: 328,
  },
  {
    id: 2,
    title: "Webinar: AI Career Opportunities",
    content: "Expert insights into AI and machine learning career paths with Dr. Priya Sharma.",
    type: "Webinar",
    date: "2024-02-28",
    status: "Published",
    views: 245,
  },
  {
    id: 3,
    title: "Internship Opportunities",
    content: "Multiple internship opportunities open for summer 2024. Apply now!",
    type: "Opportunity",
    date: "2024-02-25",
    status: "Published",
    views: 412,
  },
]

export default function AnnouncementsPage() {
  const [email, setEmail] = useState("")
  const [mounted, setMounted] = useState(false)
  const [announcements, setAnnouncements] = useState<Announcement[]>(mockAnnouncements)
  const [showAddModal, setShowAddModal] = useState(false)
  const [newAnnouncement, setNewAnnouncement] = useState({
    title: "",
    content: "",
    type: "Update" as const,
  })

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

  const handleAddAnnouncement = () => {
    if (newAnnouncement.title && newAnnouncement.content) {
      const announcement: Announcement = {
        id: Math.max(...announcements.map((a) => a.id), 0) + 1,
        title: newAnnouncement.title,
        content: newAnnouncement.content,
        type: newAnnouncement.type,
        date: new Date().toISOString().split("T")[0],
        status: "Published",
        views: 0,
      }
      setAnnouncements([...announcements, announcement])
      setNewAnnouncement({ title: "", content: "", type: "Update" })
      setShowAddModal(false)
    }
  }

  const handleDelete = (id: number) => {
    setAnnouncements(announcements.filter((a) => a.id !== id))
  }

  const typeColors = {
    Webinar: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400",
    Update: "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400",
    Event: "bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-400",
    Opportunity: "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-400",
  }

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-background">
      <Navbar role="admin" email={email} />

      <main className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">Announcements & Events</h1>
              <p className="text-muted-foreground">Post webinars, events, and opportunities</p>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-lg flex items-center gap-2 transition"
            >
              <Plus className="w-5 h-5" />
              New Announcement
            </button>
          </div>

          {/* Announcements */}
          <div className="space-y-4">
            {announcements.map((announcement) => (
              <div
                key={announcement.id}
                className="bg-card rounded-2xl border border-border p-6 hover:shadow-md transition"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="p-3 bg-primary/10 rounded-lg text-primary mt-1">
                      <Megaphone className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-foreground mb-1">{announcement.title}</h3>
                      <p className="text-muted-foreground mb-3">{announcement.content}</p>
                      <div className="flex items-center gap-4 flex-wrap">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            {
                              Webinar: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400",
                              Update: "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400",
                              Event: "bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-400",
                              Opportunity: "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-400",
                            }[announcement.type]
                          }`}
                        >
                          {announcement.type}
                        </span>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <CalendarIcon className="w-4 h-4" />
                          {announcement.date}
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Eye className="w-4 h-4" />
                          {announcement.views || 0} views
                        </div>
                        <span className="text-xs bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400 px-2 py-1 rounded-full">
                          {announcement.status}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-muted rounded-lg text-muted-foreground hover:text-primary transition">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(announcement.id)}
                      className="p-2 hover:bg-muted rounded-lg text-muted-foreground hover:text-destructive transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Add Announcement Modal */}
          {showAddModal && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
              <div className="bg-card rounded-2xl p-8 w-full max-w-md border border-border">
                <h2 className="text-2xl font-bold text-foreground mb-6">Post Announcement</h2>

                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Title</label>
                    <input
                      type="text"
                      value={newAnnouncement.title}
                      onChange={(e) => setNewAnnouncement({ ...newAnnouncement, title: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Announcement title"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Type</label>
                    <select
                      value={newAnnouncement.type}
                      onChange={(e) => setNewAnnouncement({ ...newAnnouncement, type: e.target.value as any })}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="Update">Update</option>
                      <option value="Webinar">Webinar</option>
                      <option value="Event">Event</option>
                      <option value="Opportunity">Opportunity</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Content</label>
                    <textarea
                      value={newAnnouncement.content}
                      onChange={(e) => setNewAnnouncement({ ...newAnnouncement, content: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Announcement content"
                      rows={4}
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
                    onClick={handleAddAnnouncement}
                    className="flex-1 px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg transition"
                  >
                    Post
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
