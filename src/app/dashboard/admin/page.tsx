"use client"

import { DashboardLayout } from '@/components/DashboardLayout'
import { StatsCard } from '@/components/StatsCard'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Users, GraduationCap, DollarSign, TrendingUp, UserPlus, FileText, Bell, Calendar } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'

const monthlyData = [
  { month: 'Jan', students: 420, revenue: 45000 },
  { month: 'Feb', students: 435, revenue: 48000 },
  { month: 'Mar', students: 448, revenue: 52000 },
  { month: 'Apr', students: 462, revenue: 55000 },
  { month: 'May', students: 478, revenue: 58000 },
  { month: 'Jun', students: 495, revenue: 62000 },
]

const departmentData = [
  { name: 'Science', value: 120, color: '#8b5cf6' },
  { name: 'Arts', value: 95, color: '#06b6d4' },
  { name: 'Commerce', value: 85, color: '#10b981' },
  { name: 'Technology', value: 75, color: '#f59e0b' },
]

const recentActivities = [
  { id: 1, action: 'New student enrolled', user: 'Emma Wilson', time: '5 minutes ago' },
  { id: 2, action: 'Fee payment received', user: 'John Doe', time: '15 minutes ago' },
  { id: 3, action: 'Teacher assigned to Class 10A', user: 'Sarah Smith', time: '1 hour ago' },
  { id: 4, action: 'Exam schedule published', user: 'Admin', time: '2 hours ago' },
]

export default function AdminDashboard() {
  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground mt-1">Welcome back! Here's what's happening today.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm">
              <Calendar className="h-4 w-4 mr-2" />
              Schedule
            </Button>
            <Button size="sm">
              <UserPlus className="h-4 w-4 mr-2" />
              Add Student
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="Total Students"
            value="1,234"
            description="Active students"
            icon={GraduationCap}
            trend={{ value: 12, isPositive: true }}
          />
          <StatsCard
            title="Total Teachers"
            value="87"
            description="Active faculty"
            icon={Users}
            trend={{ value: 5, isPositive: true }}
          />
          <StatsCard
            title="Revenue"
            value="$62,000"
            description="This month"
            icon={DollarSign}
            trend={{ value: 8, isPositive: true }}
          />
          <StatsCard
            title="Attendance Rate"
            value="94.5%"
            description="This week"
            icon={TrendingUp}
            trend={{ value: 2, isPositive: true }}
          />
        </div>

        {/* Charts Row */}
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Student Growth</CardTitle>
              <CardDescription>Monthly student enrollment and revenue</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="month" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Line type="monotone" dataKey="students" stroke="#8b5cf6" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Department Distribution</CardTitle>
              <CardDescription>Students by department</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={departmentData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => entry.name}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {departmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest updates and actions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Bell className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.user}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{activity.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
