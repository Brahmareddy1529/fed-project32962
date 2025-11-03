"use client"

import { useEffect, useState } from "react"
import { Navbar } from "@/components/shared/navbar"
import { CheckCircle, Clock, XCircle, Search } from "lucide-react"

interface Session {
  id: number
  studentName: string
  counselor: string
  date: string
  time: string
  status: "Pending" | "Approved" | "Completed" | "Cancelled"
  topic: string
}

const mockSessions: Session[] = [
  {
    id: 1,
    studentName: "Raj Kumar",
    counselor: "Dr. Priya Sharma",
    date: "2024-02-15",
    time: "10:00 AM",
    status: "Pending",
    topic: "Career in Tech",
  },
  {
    id: 2,
    studentName: "Priya Singh",
    counselor: "Mr. Rajesh Patel",
    date: "2024-02-14",
    time: "2:00 PM",
    status: "Approved",
    topic: "MBA Path",
  },
  {
    id: 3,
    studentName: "Vikram Joshi",
    counselor: "Ms. Anjali Verma",
    date: "2024-02-10",
    time: "11:30 AM",
    status: "Completed",
    topic: "Design Career",
  },
  {
    id: 4,
    studentName: "Neha Desai",
    counselor: "Dr. Priya Sharma",
    date: "2024-02-08",
    time: "3:30 PM",
    status: "Cancelled",
    topic: "Freelancing",
  },
]

export default function SessionsPage() {
  const [email, setEmail] = useState("")
  const [mounted, setMounted] = useState(false)
  const [sessions, setSessions] = useState<Session[]>(mockSessions)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<"All" | "Pending" | "Approved" | "Completed">("All")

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

  const updateSessionStatus = (id: number, newStatus: Session["status"]) => {
    setSessions(sessions.map((s) => (s.id === id ? { ...s, status: newStatus } : s)))
  }

  const filteredSessions = sessions.filter(
    (s) =>
      (filterStatus === "All" || s.status === filterStatus) &&
      (s.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.counselor.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  const statusConfig = {
    Pending: {
      icon: Clock,
      color: "bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400",
      bgIcon: "bg-yellow-100 text-yellow-600",
    },
    Approved: {
      icon: CheckCircle,
      color: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400",
      bgIcon: "bg-blue-100 text-blue-600",
    },
    Completed: {
      icon: CheckCircle,
      color: "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400",
      bgIcon: "bg-green-100 text-green-600",
    },
    Cancelled: {
      icon: XCircle,
      color: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400",
      bgIcon: "bg-red-100 text-red-600",
    },
  }

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-background">
      <Navbar role="admin" email={email} />

      <main className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Session Management</h1>
            <p className="text-muted-foreground">Approve and manage student counseling sessions</p>
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search student or counselor..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="flex gap-2">
              {(["All", "Pending", "Approved", "Completed"] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-4 py-2 rounded-lg transition ${
                    filterStatus === status
                      ? "bg-primary text-primary-foreground"
                      : "bg-card border border-border text-foreground hover:bg-muted"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* Sessions Table */}
          <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Student</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Counselor</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Date & Time</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Topic</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Status</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSessions.map((session) => {
                    const StatusIcon = statusConfig[session.status].icon
                    return (
                      <tr key={session.id} className="border-b border-border hover:bg-muted/50 transition">
                        <td className="px-6 py-4 text-foreground font-medium">{session.studentName}</td>
                        <td className="px-6 py-4 text-foreground">{session.counselor}</td>
                        <td className="px-6 py-4 text-foreground text-sm">
                          {session.date} {session.time}
                        </td>
                        <td className="px-6 py-4 text-foreground">{session.topic}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className={`p-1 rounded-full ${statusConfig[session.status].bgIcon}`}>
                              <StatusIcon className="w-4 h-4" />
                            </div>
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-medium ${statusConfig[session.status].color}`}
                            >
                              {session.status}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-2">
                            {session.status === "Pending" && (
                              <>
                                <button
                                  onClick={() => updateSessionStatus(session.id, "Approved")}
                                  className="px-3 py-1 bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400 rounded-lg text-xs font-medium hover:bg-green-200 dark:hover:bg-green-900 transition"
                                >
                                  Approve
                                </button>
                                <button
                                  onClick={() => updateSessionStatus(session.id, "Cancelled")}
                                  className="px-3 py-1 bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400 rounded-lg text-xs font-medium hover:bg-red-200 dark:hover:bg-red-900 transition"
                                >
                                  Reject
                                </button>
                              </>
                            )}
                            {session.status === "Approved" && (
                              <button
                                onClick={() => updateSessionStatus(session.id, "Completed")}
                                className="px-3 py-1 bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400 rounded-lg text-xs font-medium hover:bg-blue-200 dark:hover:bg-blue-900 transition"
                              >
                                Mark Done
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
