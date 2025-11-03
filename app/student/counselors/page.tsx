"use client"

import { useEffect, useState } from "react"
import { Navbar } from "@/components/shared/navbar"
import { MessageSquare, Award, Calendar, Clock } from "lucide-react"

interface Counselor {
  id: number
  name: string
  specialization: string
  experience: number
  bio: string
  rating: number
  reviews: number
  availability: string
  hourlyRate: number
  image: string
}

const counselorsData: Counselor[] = [
  {
    id: 1,
    name: "Dr. Priya Sharma",
    specialization: "Tech & Engineering",
    experience: 8,
    bio: "Passionate about guiding students into thriving tech careers. Expert in AI, Cloud, and Full-stack development paths.",
    rating: 4.8,
    reviews: 156,
    availability: "Mon-Fri, 10 AM - 6 PM",
    hourlyRate: 50,
    image: "👩‍💼",
  },
  {
    id: 2,
    name: "Mr. Rajesh Patel",
    specialization: "Business & Management",
    experience: 12,
    bio: "MBA graduate with 12 years in business leadership. Specializes in career transitions and management roles.",
    rating: 4.9,
    reviews: 203,
    availability: "Tue-Thu, 2 PM - 8 PM",
    hourlyRate: 60,
    image: "👨‍💼",
  },
  {
    id: 3,
    name: "Ms. Anjali Verma",
    specialization: "Arts & Design",
    experience: 6,
    bio: "Creative director with focus on UX/UI and brand design. Helping artists and designers build fulfilling careers.",
    rating: 4.7,
    reviews: 89,
    availability: "Wed-Sat, 11 AM - 7 PM",
    hourlyRate: 45,
    image: "👩‍🎨",
  },
  {
    id: 4,
    name: "Dr. Vikram Singh",
    specialization: "Research & Academia",
    experience: 15,
    bio: "PhD in Computer Science. Guides students interested in research, academia, and higher education paths.",
    rating: 4.6,
    reviews: 92,
    availability: "Mon, Wed, Fri, 9 AM - 5 PM",
    hourlyRate: 65,
    image: "👨‍🔬",
  },
  {
    id: 5,
    name: "Ms. Shreya Chopra",
    specialization: "Marketing & Sales",
    experience: 7,
    bio: "Digital marketing expert. Helps students explore careers in marketing, growth hacking, and entrepreneurship.",
    rating: 4.8,
    reviews: 134,
    availability: "Daily, 1 PM - 9 PM",
    hourlyRate: 48,
    image: "👩‍💻",
  },
  {
    id: 6,
    name: "Mr. Amit Kumar",
    specialization: "Finance & Investment",
    experience: 10,
    bio: "Investment banker and financial advisor. Guiding careers in finance, trading, and wealth management.",
    rating: 4.7,
    reviews: 111,
    availability: "Mon-Thu, 3 PM - 8 PM",
    hourlyRate: 70,
    image: "👨‍💻",
  },
]

export default function CounselorsPage() {
  const [email, setEmail] = useState("")
  const [mounted, setMounted] = useState(false)
  const [selectedCounselor, setSelectedCounselor] = useState<Counselor | null>(null)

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
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Meet Our Counselors</h1>
            <p className="text-muted-foreground">Expert guidance from experienced career professionals</p>
          </div>

          {/* Counselors Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {counselorsData.map((counselor) => (
              <div
                key={counselor.id}
                className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg transition"
              >
                {/* Header with Avatar */}
                <div className="bg-gradient-to-r from-primary to-accent p-8 flex flex-col items-center justify-center">
                  <div className="text-6xl mb-4">{counselor.image}</div>
                  <h3 className="text-2xl font-bold text-primary-foreground text-center">{counselor.name}</h3>
                  <p className="text-accent-foreground/90 text-sm mt-1">{counselor.specialization}</p>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <p className="text-sm text-muted-foreground">{counselor.bio}</p>

                  {/* Stats */}
                  <div className="space-y-3 py-4 border-t border-b border-border">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-accent" />
                        <span className="text-sm text-muted-foreground">Experience</span>
                      </div>
                      <span className="font-semibold text-foreground">{counselor.experience} years</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <MessageSquare className="w-4 h-4 text-accent" />
                        <span className="text-sm text-muted-foreground">Rating</span>
                      </div>
                      <span className="font-semibold text-accent">
                        ⭐ {counselor.rating} ({counselor.reviews})
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-accent" />
                        <span className="text-sm text-muted-foreground">Available</span>
                      </div>
                      <span className="text-xs text-foreground text-right">{counselor.availability}</span>
                    </div>
                  </div>

                  {/* Pricing */}
                  <div className="flex items-center justify-between bg-muted/50 rounded-lg p-3">
                    <span className="text-sm font-medium text-foreground">Session Rate</span>
                    <span className="text-lg font-bold text-accent">${counselor.hourlyRate}/hr</span>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3 pt-2">
                    <button
                      onClick={() => setSelectedCounselor(counselor)}
                      className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground font-medium py-2 rounded-lg transition flex items-center justify-center gap-2"
                    >
                      <Calendar className="w-4 h-4" />
                      Book Session
                    </button>
                    <button className="flex-1 border border-border hover:bg-muted text-foreground font-medium py-2 rounded-lg transition">
                      Message
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Booking Modal */}
          {selectedCounselor && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
              <div className="bg-card rounded-2xl p-8 w-full max-w-md border border-border">
                <h2 className="text-2xl font-bold text-foreground mb-2">Book Session</h2>
                <p className="text-muted-foreground mb-6">with {selectedCounselor.name}</p>

                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Preferred Date</label>
                    <input
                      type="date"
                      className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Time Slot</label>
                    <select className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-accent">
                      <option>10:00 AM</option>
                      <option>11:00 AM</option>
                      <option>2:00 PM</option>
                      <option>3:00 PM</option>
                      <option>4:00 PM</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Session Topic</label>
                    <input
                      type="text"
                      placeholder="e.g., Career path guidance"
                      className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Message (optional)</label>
                    <textarea
                      placeholder="Tell them about your career goals..."
                      rows={3}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                </div>

                <div className="bg-muted/50 rounded-lg p-4 mb-6">
                  <p className="text-sm text-muted-foreground mb-1">Session Cost</p>
                  <p className="text-2xl font-bold text-foreground">${selectedCounselor.hourlyRate}</p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setSelectedCounselor(null)}
                    className="flex-1 px-4 py-2 rounded-lg border border-border text-foreground hover:bg-muted transition"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      alert("Session booked! Check your dashboard for confirmation.")
                      setSelectedCounselor(null)
                    }}
                    className="flex-1 px-4 py-2 bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg transition font-medium"
                  >
                    Confirm Booking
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
