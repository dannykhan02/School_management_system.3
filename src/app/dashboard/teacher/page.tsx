"use client"

import { DashboardLayout } from '@/components/DashboardLayout'
import { StatsCard } from '@/components/StatsCard'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Users, ClipboardCheck, FileText, Clock, Calendar, BookOpen, Award } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const classPerformanceData = [
  { class: '10A', average: 85 },
  { class: '10B', average: 78 },
  { class: '11A', average: 82 },
  { class: '11B', average: 88 },
  { class: '12A', average: 90 },
]

const upcomingClasses = [
  { id: 1, subject: 'Mathematics', class: 'Grade 10A', time: '09:00 AM', room: 'Room 201' },
  { id: 2, subject: 'Physics', class: 'Grade 11B', time: '11:00 AM', room: 'Lab 3' },
  { id: 3, subject: 'Mathematics', class: 'Grade 12A', time: '02:00 PM', room: 'Room 201' },
]

const pendingTasks = [
  { id: 1, task: 'Grade Assignment - Chapter 5', class: 'Grade 10A', due: 'Today', priority: 'high' },
  { id: 2, task: 'Prepare Quiz Questions', class: 'Grade 11B', due: 'Tomorrow', priority: 'medium' },
  { id: 3, task: 'Update Lesson Plan', class: 'Grade 12A', due: 'In 3 days', priority: 'low' },
]

export default function TeacherDashboard() {
  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Teacher Dashboard</h1>
            <p className="text-muted-foreground mt-1">Manage your classes and track student progress</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm">
              <Calendar className="h-4 w-4 mr-2" />
              Schedule
            </Button>
            <Button size="sm">
              <FileText className="h-4 w-4 mr-2" />
              New Assignment
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="My Students"
            value="156"
            description="Across 5 classes"
            icon={Users}
          />
          <StatsCard
            title="Attendance Today"
            value="92%"
            description="144 present"
            icon={ClipboardCheck}
            trend={{ value: 3, isPositive: true }}
          />
          <StatsCard
            title="Pending Assignments"
            value="8"
            description="To be graded"
            icon={FileText}
          />
          <StatsCard
            title="Average Performance"
            value="84.6%"
            description="All classes"
            icon={Award}
            trend={{ value: 5, isPositive: true }}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {/* Class Performance */}
          <Card>
            <CardHeader>
              <CardTitle>Class Performance</CardTitle>
              <CardDescription>Average scores by class</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={classPerformanceData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="class" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar dataKey="average" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Today's Schedule */}
          <Card>
            <CardHeader>
              <CardTitle>Today's Schedule</CardTitle>
              <CardDescription>Upcoming classes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingClasses.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 p-3 rounded-lg bg-muted/50">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <BookOpen className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{item.subject}</p>
                      <p className="text-xs text-muted-foreground">{item.class} • {item.room}</p>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4" />
                      {item.time}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pending Tasks */}
        <Card>
          <CardHeader>
            <CardTitle>Pending Tasks</CardTitle>
            <CardDescription>Items requiring your attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pendingTasks.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors">
                  <div className="flex-1">
                    <p className="font-medium">{item.task}</p>
                    <p className="text-sm text-muted-foreground">{item.class}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant={
                      item.priority === 'high' ? 'destructive' : 
                      item.priority === 'medium' ? 'default' : 
                      'secondary'
                    }>
                      {item.priority}
                    </Badge>
                    <span className="text-sm text-muted-foreground">{item.due}</span>
                    <Button size="sm">Review</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
