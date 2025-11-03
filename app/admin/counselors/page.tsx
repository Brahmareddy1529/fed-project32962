"use client"

import { useEffect, useState } from "react"
import { Navbar } from "@/components/shared/navbar"
import { Plus, Edit2, Trash2, Search, Mail, Phone } from "lucide-react"

interface Counselor {
  id: number
  name: string
  specialization: string
  experience: number
  email: string
  phone: string
  availability: "Available" | "Busy"
  rating: number
}

const mockCounselors: Counselor[] = [
  {
    id: 1,
    name: "Dr. Priya Sharma",
    specialization: "Tech & Engineering",
    experience: 8,
    email: "priya@careerpath.com",
    phone: "+91-9876543210",
    availability: "Available",
    rating: 4.8,
  },
  {
    id: 2,
    name: "Mr. Rajesh Patel",
    specialization: "Business & Management",
    experience: 12,
    email: "rajesh@careerpath.com",
    phone: "+91-9876543211",
    availability: "Available",
    rating: 4.9,
  },
  {
    id: 3,
    name: "Ms. Anjali Verma",
    specialization: "Arts & Design",
    experience: 6,
    email: "anjali@careerpath.com",
    phone: "+91-9876543212",
    availability: "Busy",
    rating: 4.7,
  },
]

export default function CounselorsPage() {
  const [email, setEmail] = useState("")
  const [mounted, setMounted] = useState(false)
  const [counselors, setCounselors] = useState<Counselor[]>(mockCounselors)
  const [searchTerm, setSearchTerm] = useState("")
  const [showAddModal, setShowAddModal] = useState(false)
  const [newCounselor, setNewCounselor] = useState({
    name: "",
    specialization: "",
    experience: 0,
    email: "",
    phone: "",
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

  const handleAddCounselor = () => {
    if (newCounselor.name && newCounselor.specialization) {
      const counselor: Counselor = {
        id: Math.max(...counselors.map((c) => c.id), 0) + 1,
        name: newCounselor.name,
        specialization: newCounselor.specialization,
        experience: newCounselor.experience,
        email: newCounselor.email,
        phone: newCounselor.phone,
        availability: "Available",
        rating: 4.5,
      }
      setCounselors([...counselors, counselor])
      setNewCounselor({ name: "", specialization: "", experience: 0, email: "", phone: "" })
      setShowAddModal(false)
    }
  }

  const handleDelete = (id: number) => {
    setCounselors(counselors.filter((c) => c.id !== id))
  }

  const filteredCounselors = counselors.filter(
    (c) =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.specialization.toLowerCase().includes(searchTerm.toLowerCase()),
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
              <h1 className="text-4xl font-bold text-foreground mb-2">Counselors Management</h1>
              <p className="text-muted-foreground">Manage your team of career counselors</p>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-lg flex items-center gap-2 transition"
            >
              <Plus className="w-5 h-5" />
              Add Counselor
            </button>
          </div>

          {/* Search */}
          <div className="mb-6 relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search counselors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Counselors Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCounselors.map((counselor) => (
              <div
                key={counselor.id}
                className="bg-card rounded-2xl p-6 border border-border hover:shadow-md transition"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{counselor.name}</h3>
                    <p className="text-sm text-accent font-medium">{counselor.specialization}</p>
                  </div>
                  <div className="flex gap-1">
                    <button className="p-2 hover:bg-muted rounded-lg text-muted-foreground hover:text-primary transition">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(counselor.id)}
                      className="p-2 hover:bg-muted rounded-lg text-muted-foreground hover:text-destructive transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="space-y-3 mb-4 pb-4 border-b border-border">
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-foreground">{counselor.email}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-foreground">{counselor.phone}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">Experience</p>
                    <p className="text-lg font-semibold text-foreground">{counselor.experience} years</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Rating</p>
                    <p className="text-lg font-semibold text-accent">⭐ {counselor.rating}</p>
                  </div>
                  <div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        counselor.availability === "Available"
                          ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400"
                          : "bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400"
                      }`}
                    >
                      {counselor.availability}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Add Counselor Modal */}
          {showAddModal && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
              <div className="bg-card rounded-2xl p-8 w-full max-w-md border border-border">
                <h2 className="text-2xl font-bold text-foreground mb-6">Add New Counselor</h2>

                <div className="space-y-4 mb-6">
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={newCounselor.name}
                    onChange={(e) => setNewCounselor({ ...newCounselor, name: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <input
                    type="text"
                    placeholder="Specialization"
                    value={newCounselor.specialization}
                    onChange={(e) => setNewCounselor({ ...newCounselor, specialization: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <input
                    type="number"
                    placeholder="Years of Experience"
                    value={newCounselor.experience}
                    onChange={(e) =>
                      setNewCounselor({ ...newCounselor, experience: Number.parseInt(e.target.value) || 0 })
                    }
                    className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={newCounselor.email}
                    onChange={(e) => setNewCounselor({ ...newCounselor, email: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <input
                    type="tel"
                    placeholder="Phone"
                    value={newCounselor.phone}
                    onChange={(e) => setNewCounselor({ ...newCounselor, phone: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 px-4 py-2 rounded-lg border border-border text-foreground hover:bg-muted transition"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddCounselor}
                    className="flex-1 px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg transition"
                  >
                    Add Counselor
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
