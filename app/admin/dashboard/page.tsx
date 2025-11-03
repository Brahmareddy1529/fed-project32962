"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Navbar } from "@/components/shared/navbar"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { Users, BookOpen, Calendar, TrendingUp } from "lucide-react"

const chartData = [
  { month: "Jan", sessions: 65, resources: 45 },
  { month: "Feb", sessions: 78, resources: 52 },
  { month: "Mar", sessions: 90, resources: 68 },
  { month: "Apr", sessions: 120, resources: 85 },
]

const skillData = [
  { name: "Problem Solving", value: 35 },
  { name: "Communication", value: 25 },
  { name: "Leadership", value: 20 },
  { name: "Creativity", value: 20 },
]

const COLORS = ["oklch(0.45 0.15 180)", "oklch(0.55 0.12 165)", "oklch(0.50 0.14 155)", "oklch(0.65 0.10 200)"]

export default function AdminDashboard() {
  const [email, setEmail] = useState("")
  const [mounted, setMounted] = useState(false)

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

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-background">
      <Navbar role="admin" email={email} />

      <main className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage platform content, counselors, and track engagement</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard icon={<Users />} label="Total Students" value="248" />
            <StatCard icon={<BookOpen />} label="Resources" value="156" />
            <StatCard icon={<Calendar />} label="Scheduled Sessions" value="84" />
            <StatCard icon={<TrendingUp />} label="Engagement Rate" value="92%" />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Bar Chart */}
            <div className="lg:col-span-2 bg-card rounded-2xl p-6 border border-border shadow-sm">
              <h2 className="text-lg font-semibold text-foreground mb-6">Monthly Activity</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis stroke="var(--color-muted-foreground)" />
                  <YAxis stroke="var(--color-muted-foreground)" />
                  <Tooltip
                    contentStyle={{ backgroundColor: "var(--color-card)", border: "1px solid var(--color-border)" }}
                    labelStyle={{ color: "var(--color-foreground)" }}
                  />
                  <Legend />
                  <Bar dataKey="sessions" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="resources" fill="var(--color-accent)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Pie Chart */}
            <div className="bg-card rounded-2xl p-6 border border-border shadow-sm">
              <h2 className="text-lg font-semibold text-foreground mb-6">Skills Interest</h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={skillData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name} ${value}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {skillData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-card rounded-2xl p-6 border border-border shadow-sm">
            <h2 className="text-lg font-semibold text-foreground mb-6">Recent Activities</h2>
            <div className="space-y-4">
              {[
                { action: "New session request", user: "Priya Kumar", time: "2 hours ago" },
                { action: "Resource uploaded", resource: "Career Path Guide 2024", time: "4 hours ago" },
                { action: "Counselor added", counselor: "Dr. Mehta", time: "1 day ago" },
                { action: "Session completed", user: "Raj Patel", time: "2 days ago" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                  <div>
                    <p className="text-foreground font-medium">{item.action}</p>
                    <p className="text-sm text-muted-foreground">
                      {("user" in item && item.user) ||
                        ("resource" in item && item.resource) ||
                        ("counselor" in item && item.counselor)}
                    </p>
                  </div>
                  <span className="text-sm text-muted-foreground">{item.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="bg-card rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition">
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 bg-primary/10 rounded-xl text-primary">{icon}</div>
      </div>
      <p className="text-muted-foreground text-sm mb-1">{label}</p>
      <p className="text-3xl font-bold text-foreground">{value}</p>
    </div>
  )
}
