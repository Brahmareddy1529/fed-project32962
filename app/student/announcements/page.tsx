"use client"

import { useEffect, useState } from "react"
import { Navbar } from "@/components/shared/navbar"
import { Megaphone, Calendar, Filter, BookmarkIcon } from "lucide-react"

interface Announcement {
  id: number
  title: string
  content: string
  type: "Webinar" | "Update" | "Event" | "Opportunity"
  date: string
  status: "Published" | "Draft"
}

const announcementsData: Announcement[] = [
  {
    id: 1,
    title: "Tech Career Fair 2024",
    content:
      "Join us for our annual tech career fair featuring top companies like Google, Amazon, and Microsoft. Network with recruiters, learn about job opportunities, and explore internship programs.",
    type: "Event",
    date: "2024-03-15",
    status: "Published",
  },
  {
    id: 2,
    title: "Webinar: AI Career Opportunities",
    content:
      "Expert insights into AI and machine learning career paths with Dr. Priya Sharma. Learn about roles, skills needed, and how to break into the AI industry.",
    type: "Webinar",
    date: "2024-02-28",
    status: "Published",
  },
  {
    id: 3,
    title: "Internship Opportunities",
    content:
      "Multiple internship opportunities open for summer 2024. Apply now for roles in engineering, product, design, and marketing across leading tech companies.",
    type: "Opportunity",
    date: "2024-02-25",
    status: "Published",
  },
  {
    id: 4,
    title: "Platform Update: Enhanced Career Matching",
    content:
      "We've upgraded our career matching algorithm to provide better-personalized career recommendations based on your skills and interests.",
    type: "Update",
    date: "2024-02-20",
    status: "Published",
  },
  {
    id: 5,
    title: "Leadership Development Program",
    content:
      "Join our exclusive 6-week leadership development program designed for students with high potential. Apply by March 10, 2024.",
    type: "Opportunity",
    date: "2024-02-18",
    status: "Published",
  },
]

export default function AnnouncementsPage() {
  const [email, setEmail] = useState("")
  const [mounted, setMounted] = useState(false)
  const [announcements, setAnnouncements] = useState<Announcement[]>(announcementsData)
  const [filterType, setFilterType] = useState<string>("All")
  const [savedIds, setSavedIds] = useState<Set<number>>(new Set())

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

  const typeColors = {
    Webinar: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400",
    Update: "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400",
    Event: "bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-400",
    Opportunity: "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-400",
  }

  const typeEmojis = {
    Webinar: "🎓",
    Update: "📢",
    Event: "🎉",
    Opportunity: "💼",
  }

  const filteredAnnouncements =
    filterType === "All" ? announcements : announcements.filter((a) => a.type === filterType)

  const toggleSave = (id: number) => {
    const newSaved = new Set(savedIds)
    if (newSaved.has(id)) {
      newSaved.delete(id)
    } else {
      newSaved.add(id)
    }
    setSavedIds(newSaved)
  }

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-background">
      <Navbar role="student" email={email} />

      <main className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Announcements & Events</h1>
            <p className="text-muted-foreground">Stay updated with webinars, events, and opportunities</p>
          </div>

          {/* Filter Section */}
          <div className="bg-card rounded-2xl border border-border p-6 mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Filter className="w-5 h-5 text-accent" />
              <h2 className="font-semibold text-foreground">Filter by Type</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {["All", "Event", "Webinar", "Opportunity", "Update"].map((type) => (
                <button
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={`px-4 py-2 rounded-full transition font-medium text-sm ${
                    filterType === type
                      ? "bg-accent text-accent-foreground"
                      : "bg-muted text-foreground hover:bg-muted/80"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Announcements List */}
          <div className="space-y-4">
            {filteredAnnouncements.map((announcement) => (
              <div
                key={announcement.id}
                className="bg-card rounded-2xl border border-border p-6 hover:shadow-md transition"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-start gap-4">
                      <div className="text-3xl">{typeEmojis[announcement.type]}</div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-foreground mb-2">{announcement.title}</h3>
                        <p className="text-muted-foreground mb-4">{announcement.content}</p>

                        <div className="flex items-center justify-between flex-wrap gap-4">
                          <div className="flex items-center gap-4">
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-medium ${typeColors[announcement.type]}`}
                            >
                              {announcement.type}
                            </span>
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                              <Calendar className="w-4 h-4" />
                              {new Date(announcement.date).toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              })}
                            </div>
                          </div>

                          <div className="flex gap-3">
                            <button className="px-4 py-2 bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg transition font-medium text-sm">
                              Learn More
                            </button>
                            <button
                              onClick={() => toggleSave(announcement.id)}
                              className={`px-3 py-2 rounded-lg transition ${
                                savedIds.has(announcement.id)
                                  ? "bg-accent/20 text-accent"
                                  : "bg-muted hover:bg-muted/80 text-muted-foreground"
                              }`}
                            >
                              <BookmarkIcon
                                className="w-5 h-5"
                                fill={savedIds.has(announcement.id) ? "currentColor" : "none"}
                              />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredAnnouncements.length === 0 && (
            <div className="text-center py-12">
              <Megaphone className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground text-lg">No announcements found</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
