"use client"

import { DashboardLayout } from '@/components/DashboardLayout'
import { StatsCard } from '@/components/StatsCard'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { GraduationCap, ClipboardCheck, Award, DollarSign, Calendar, BookOpen, TrendingUp, AlertCircle } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts'

const performanceData = [
  { month: 'Jan', score: 78 },
  { month: 'Feb', score: 82 },
  { month: 'Mar', score: 85 },
  { month: 'Apr', score: 88 },
  { month: 'May', score: 90 },
  { month: 'Jun', score: 92 },
]

const subjectPerformance = [
  { subject: 'Math', score: 92 },
  { subject: 'Science', score: 88 },
  { subject: 'English', score: 85 },
  { subject: 'History', score: 90 },
  { subject: 'Arts', score: 95 },
]

const recentActivities = [
  { id: 1, type: 'Assignment', title: 'Math Homework Chapter 5', status: 'submitted', date: 'Today', grade: 'A' },
  { id: 2, type: 'Exam', title: 'Science Mid-Term', status: 'graded', date: 'Yesterday', grade: 'B+' },
  { id: 3, type: 'Attendance', title: 'Present for all classes', status: 'completed', date: 'Today', grade: '100%' },
]

const upcomingEvents = [
  { id: 1, title: 'Parent-Teacher Meeting', date: 'Tomorrow, 3:00 PM', type: 'meeting' },
  { id: 2, title: 'Science Fair', date: 'Jun 15, 2024', type: 'event' },
  { id: 3, title: 'Fee Payment Due', date: 'Jun 20, 2024', type: 'payment' },
]

export default function ParentDashboard() {
  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Parent Dashboard</h1>
            <p className="text-muted-foreground mt-1">Track your child's academic progress</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm">
              <Calendar className="h-4 w-4 mr-2" />
              Schedule Meeting
            </Button>
            <Button size="sm">
              <DollarSign className="h-4 w-4 mr-2" />
              Pay Fees
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="Overall Grade"
            value="A-"
            description="Average: 89.5%"
            icon={Award}
            trend={{ value: 4, isPositive: true }}
          />
          <StatsCard
            title="Attendance"
            value="96%"
            description="This month"
            icon={ClipboardCheck}
            trend={{ value: 2, isPositive: true }}
          />
          <StatsCard
            title="Assignments"
            value="12/14"
            description="Completed"
            icon={BookOpen}
          />
          <StatsCard
            title="Fee Status"
            value="Paid"
            description="Next due: Jun 20"
            icon={DollarSign}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {/* Performance Trend */}
          <Card>
            <CardHeader>
              <CardTitle>Performance Trend</CardTitle>
              <CardDescription>Monthly average scores</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={performanceData}>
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
                  <Line type="monotone" dataKey="score" stroke="#10b981" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Subject Performance */}
          <Card>
            <CardHeader>
              <CardTitle>Subject Performance</CardTitle>
              <CardDescription>Current semester scores</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={subjectPerformance}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="subject" className="text-xs" />
                  <PolarRadiusAxis className="text-xs" />
                  <Radar name="Score" dataKey="score" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {/* Recent Activities */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activities</CardTitle>
              <CardDescription>Latest updates on your child</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between p-3 rounded-lg border border-border">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <BookOpen className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{activity.title}</p>
                        <p className="text-xs text-muted-foreground">{activity.type} • {activity.date}</p>
                      </div>
                    </div>
                    <Badge variant="secondary">{activity.grade}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Events */}
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Events</CardTitle>
              <CardDescription>Important dates and deadlines</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingEvents.map((event) => (
                  <div key={event.id} className="flex items-center gap-4 p-3 rounded-lg bg-muted/50">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      {event.type === 'payment' ? (
                        <AlertCircle className="h-5 w-5 text-orange-500" />
                      ) : (
                        <Calendar className="h-5 w-5 text-primary" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{event.title}</p>
                      <p className="text-xs text-muted-foreground">{event.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
