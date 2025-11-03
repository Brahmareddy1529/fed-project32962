"use client"

import { useEffect, useState } from "react"
import { Navbar } from "@/components/shared/navbar"
import { Calendar, Clock, User, MessageSquare, Star } from "lucide-react"

interface Session {
  id: number
  counselor: string
  specialization: string
  date: string
  time: string
  status: "Upcoming" | "Completed" | "Cancelled"
  topic: string
  notes?: string
}

const sessionsData: Session[] = [
  {
    id: 1,
    counselor: "Dr. Priya Sharma",
    specialization: "Tech & Engineering",
    date: "2024-02-20",
    time: "10:00 AM",
    status: "Upcoming",
    topic: "Career in Software Development",
  },
  {
    id: 2,
    counselor: "Mr. Rajesh Patel",
    specialization: "Business & Management",
    date: "2024-02-15",
    time: "2:30 PM",
    status: "Upcoming",
    topic: "MBA vs Corporate Roles",
  },
  {
    id: 3,
    counselor: "Ms. Anjali Verma",
    specialization: "Arts & Design",
    date: "2024-02-10",
    time: "11:00 AM",
    status: "Completed",
    topic: "UX/UI Career Path",
    notes: "Great discussion about design fundamentals and industry trends.",
  },
]

export default function SessionsPage() {
  const [email, setEmail] = useState("")
  const [mounted, setMounted] = useState(false)
  const [sessions, setSessions] = useState<Session[]>(sessionsData)
  const [feedback, setFeedback] = useState<{ sessionId: number; rating: number; text: string } | null>(null)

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

  const upcomingSessions = sessions.filter((s) => s.status === "Upcoming")
  const completedSessions = sessions.filter((s) => s.status === "Completed")

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-background">
      <Navbar role="student" email={email} />

      <main className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">My Sessions</h1>
            <p className="text-muted-foreground">Track and manage your counseling sessions</p>
          </div>

          {/* Upcoming Sessions */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
              <Calendar className="w-6 h-6 text-accent" />
              Upcoming Sessions
            </h2>

            {upcomingSessions.length > 0 ? (
              <div className="space-y-4">
                {upcomingSessions.map((session) => (
                  <div
                    key={session.id}
                    className="bg-card rounded-2xl border border-border p-6 hover:shadow-md transition"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-4">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Counselor</p>
                        <div className="flex items-center gap-2">
                          <User className="w-5 h-5 text-accent" />
                          <div>
                            <p className="font-semibold text-foreground">{session.counselor}</p>
                            <p className="text-xs text-muted-foreground">{session.specialization}</p>
                          </div>
                        </div>
                      </div>

                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Date & Time</p>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-5 h-5 text-accent" />
                          <div>
                            <p className="font-semibold text-foreground">{session.date}</p>
                            <p className="text-xs text-muted-foreground">{session.time}</p>
                          </div>
                        </div>
                      </div>

                      <div className="md:col-span-2">
                        <p className="text-sm text-muted-foreground mb-1">Topic</p>
                        <p className="font-semibold text-foreground">{session.topic}</p>
                      </div>
                    </div>

                    <div className="flex gap-3 pt-4 border-t border-border">
                      <button className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground font-medium py-2 rounded-lg transition">
                        Join Session
                      </button>
                      <button className="flex-1 border border-border hover:bg-muted text-foreground font-medium py-2 rounded-lg transition">
                        Reschedule
                      </button>
                      <button className="flex-1 border border-destructive hover:bg-destructive/10 text-destructive font-medium py-2 rounded-lg transition">
                        Cancel
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-card rounded-2xl border border-border p-8 text-center">
                <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No upcoming sessions. Book one with a counselor!</p>
              </div>
            )}
          </div>

          {/* Completed Sessions */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
              <Star className="w-6 h-6 text-accent" />
              Completed Sessions
            </h2>

            {completedSessions.length > 0 ? (
              <div className="space-y-4">
                {completedSessions.map((session) => (
                  <div key={session.id} className="bg-card rounded-2xl border border-border p-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-4">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Counselor</p>
                        <p className="font-semibold text-foreground">{session.counselor}</p>
                        <p className="text-xs text-muted-foreground">{session.specialization}</p>
                      </div>

                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Session Date</p>
                        <p className="font-semibold text-foreground">{session.date}</p>
                        <p className="text-xs text-muted-foreground">{session.time}</p>
                      </div>

                      <div className="md:col-span-2">
                        <p className="text-sm text-muted-foreground mb-1">Topic</p>
                        <p className="font-semibold text-foreground">{session.topic}</p>
                      </div>
                    </div>

                    {session.notes && (
                      <div className="mb-4 pb-4 border-b border-border bg-muted/50 rounded-lg p-4">
                        <p className="text-xs text-muted-foreground mb-1">Counselor Notes</p>
                        <p className="text-sm text-foreground">{session.notes}</p>
                      </div>
                    )}

                    <div className="flex gap-3">
                      <button
                        onClick={() => setFeedback({ sessionId: session.id, rating: 5, text: "" })}
                        className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground font-medium py-2 rounded-lg transition flex items-center justify-center gap-2"
                      >
                        <MessageSquare className="w-4 h-4" />
                        Leave Feedback
                      </button>
                      <button className="flex-1 border border-border hover:bg-muted text-foreground font-medium py-2 rounded-lg transition">
                        View Resources
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-card rounded-2xl border border-border p-8 text-center">
                <Star className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No completed sessions yet</p>
              </div>
            )}
          </div>

          {/* Feedback Modal */}
          {feedback && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
              <div className="bg-card rounded-2xl p-8 w-full max-w-md border border-border">
                <h2 className="text-2xl font-bold text-foreground mb-6">Leave Feedback</h2>

                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-3">Rating</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => setFeedback({ ...feedback, rating: star })}
                          className="text-2xl transition"
                        >
                          {star <= feedback.rating ? "⭐" : "☆"}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Your Feedback</label>
                    <textarea
                      value={feedback.text}
                      onChange={(e) => setFeedback({ ...feedback, text: e.target.value })}
                      placeholder="Share your experience..."
                      rows={4}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setFeedback(null)}
                    className="flex-1 px-4 py-2 rounded-lg border border-border text-foreground hover:bg-muted transition"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      alert("Thank you for your feedback!")
                      setFeedback(null)
                    }}
                    className="flex-1 px-4 py-2 bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg transition font-medium"
                  >
                    Submit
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
