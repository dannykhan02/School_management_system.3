"use client"

import { DashboardLayout } from '@/components/DashboardLayout'
import { StatsCard } from '@/components/StatsCard'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { BookOpen, Calendar, Award, Clock, FileText, Video, CheckCircle, AlertCircle } from 'lucide-react'
import { Progress } from '@/components/ui/progress'

const todayClasses = [
  { id: 1, subject: 'Mathematics', time: '09:00 - 10:00', teacher: 'Mr. Johnson', room: 'Room 201', status: 'completed' },
  { id: 2, subject: 'Physics', time: '10:15 - 11:15', teacher: 'Dr. Smith', room: 'Lab 3', status: 'ongoing' },
  { id: 3, subject: 'English', time: '11:30 - 12:30', teacher: 'Ms. Davis', room: 'Room 105', status: 'upcoming' },
  { id: 4, subject: 'Chemistry', time: '02:00 - 03:00', teacher: 'Prof. Wilson', room: 'Lab 2', status: 'upcoming' },
]

const assignments = [
  { id: 1, title: 'Math Problem Set - Chapter 7', subject: 'Mathematics', dueDate: 'Today', progress: 80, status: 'in-progress' },
  { id: 2, title: 'Physics Lab Report', subject: 'Physics', dueDate: 'Tomorrow', progress: 45, status: 'in-progress' },
  { id: 3, title: 'English Essay - Shakespeare', subject: 'English', dueDate: 'Jun 20', progress: 0, status: 'not-started' },
]

const recentGrades = [
  { id: 1, subject: 'Mathematics', assignment: 'Mid-term Exam', grade: 'A', score: 92, date: '2 days ago' },
  { id: 2, subject: 'Science', assignment: 'Lab Report #3', grade: 'A-', score: 88, date: '5 days ago' },
  { id: 3, subject: 'History', assignment: 'Essay', grade: 'B+', score: 85, date: '1 week ago' },
]

export default function StudentDashboard() {
  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Student Dashboard</h1>
            <p className="text-muted-foreground mt-1">Welcome back! Ready to learn today?</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm">
              <Calendar className="h-4 w-4 mr-2" />
              My Schedule
            </Button>
            <Button size="sm">
              <Video className="h-4 w-4 mr-2" />
              Join Class
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="Overall GPA"
            value="3.8"
            description="Out of 4.0"
            icon={Award}
            trend={{ value: 5, isPositive: true }}
          />
          <StatsCard
            title="Attendance"
            value="94%"
            description="This semester"
            icon={CheckCircle}
          />
          <StatsCard
            title="Assignments"
            value="8"
            description="Due this week"
            icon={FileText}
          />
          <StatsCard
            title="Classes Today"
            value="4"
            description="2 completed"
            icon={BookOpen}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {/* Today's Classes */}
          <Card>
            <CardHeader>
              <CardTitle>Today's Schedule</CardTitle>
              <CardDescription>Your classes for today</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {todayClasses.map((classItem) => (
                  <div key={classItem.id} className="flex items-center justify-between p-3 rounded-lg border border-border">
                    <div className="flex items-center gap-3">
                      <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${
                        classItem.status === 'completed' ? 'bg-green-500/10' :
                        classItem.status === 'ongoing' ? 'bg-blue-500/10' :
                        'bg-muted'
                      }`}>
                        <BookOpen className={`h-5 w-5 ${
                          classItem.status === 'completed' ? 'text-green-500' :
                          classItem.status === 'ongoing' ? 'text-blue-500' :
                          'text-muted-foreground'
                        }`} />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{classItem.subject}</p>
                        <p className="text-xs text-muted-foreground">{classItem.teacher} • {classItem.room}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="h-4 w-4" />
                        {classItem.time}
                      </div>
                      <Badge variant={
                        classItem.status === 'completed' ? 'secondary' :
                        classItem.status === 'ongoing' ? 'default' :
                        'outline'
                      } className="mt-1">
                        {classItem.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Assignments */}
          <Card>
            <CardHeader>
              <CardTitle>Pending Assignments</CardTitle>
              <CardDescription>Track your progress</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {assignments.map((assignment) => (
                  <div key={assignment.id} className="p-4 rounded-lg border border-border space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="font-medium text-sm">{assignment.title}</p>
                        <p className="text-xs text-muted-foreground mt-1">{assignment.subject}</p>
                      </div>
                      <Badge variant={assignment.status === 'in-progress' ? 'default' : 'secondary'}>
                        {assignment.dueDate}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium">{assignment.progress}%</span>
                      </div>
                      <Progress value={assignment.progress} className="h-2" />
                    </div>
                    <Button size="sm" variant="outline" className="w-full">
                      {assignment.progress > 0 ? 'Continue' : 'Start'}
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Grades */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Grades</CardTitle>
            <CardDescription>Your latest assessment results</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentGrades.map((grade) => (
                <div key={grade.id} className="flex items-center justify-between p-4 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Award className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{grade.assignment}</p>
                      <p className="text-sm text-muted-foreground">{grade.subject}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-lg font-bold">
                        {grade.grade}
                      </Badge>
                      <span className="text-sm text-muted-foreground">({grade.score}%)</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{grade.date}</p>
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
