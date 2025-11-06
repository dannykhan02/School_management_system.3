"use client"

import { useState } from 'react'
import { DashboardLayout } from '@/components/DashboardLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Calendar } from '@/components/ui/calendar'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { CheckCircle, XCircle, Clock, Download, Calendar as CalendarIcon } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

const attendanceData = [
  { id: 1, name: 'Emma Wilson', class: '10A', status: 'present', time: '08:00 AM', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma' },
  { id: 2, name: 'Liam Johnson', class: '10B', status: 'present', time: '08:05 AM', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Liam' },
  { id: 3, name: 'Olivia Brown', class: '11A', status: 'absent', time: '-', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Olivia' },
  { id: 4, name: 'Noah Davis', class: '11B', status: 'late', time: '08:35 AM', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Noah' },
  { id: 5, name: 'Ava Martinez', class: '12A', status: 'present', time: '07:55 AM', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ava' },
  { id: 6, name: 'Ethan Garcia', class: '12B', status: 'present', time: '08:10 AM', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ethan' },
]

const weeklyStats = [
  { day: 'Mon', present: 98, absent: 2, late: 5 },
  { day: 'Tue', present: 95, absent: 5, late: 3 },
  { day: 'Wed', present: 97, absent: 3, late: 4 },
  { day: 'Thu', present: 96, absent: 4, late: 6 },
  { day: 'Fri', present: 94, absent: 6, late: 8 },
]

export default function AttendancePage() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [selectedClass, setSelectedClass] = useState('all')

  const presentCount = attendanceData.filter(s => s.status === 'present').length
  const absentCount = attendanceData.filter(s => s.status === 'absent').length
  const lateCount = attendanceData.filter(s => s.status === 'late').length

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Attendance Tracking</h1>
            <p className="text-muted-foreground mt-1">Monitor and manage student attendance</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
            <Button size="sm">
              <CheckCircle className="h-4 w-4 mr-2" />
              Mark Attendance
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Students</p>
                  <h3 className="text-3xl font-bold mt-2">{attendanceData.length}</h3>
                </div>
                <div className="h-12 w-12 rounded-lg bg-blue-500/10 flex items-center justify-center">
                  <CalendarIcon className="h-6 w-6 text-blue-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Present</p>
                  <h3 className="text-3xl font-bold mt-2 text-green-600">{presentCount}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{((presentCount/attendanceData.length)*100).toFixed(0)}%</p>
                </div>
                <div className="h-12 w-12 rounded-lg bg-green-500/10 flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Absent</p>
                  <h3 className="text-3xl font-bold mt-2 text-red-600">{absentCount}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{((absentCount/attendanceData.length)*100).toFixed(0)}%</p>
                </div>
                <div className="h-12 w-12 rounded-lg bg-red-500/10 flex items-center justify-center">
                  <XCircle className="h-6 w-6 text-red-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Late</p>
                  <h3 className="text-3xl font-bold mt-2 text-orange-600">{lateCount}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{((lateCount/attendanceData.length)*100).toFixed(0)}%</p>
                </div>
                <div className="h-12 w-12 rounded-lg bg-orange-500/10 flex items-center justify-center">
                  <Clock className="h-6 w-6 text-orange-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Calendar */}
          <Card className="md:col-span-1">
            <CardHeader>
              <CardTitle>Select Date</CardTitle>
              <CardDescription>Choose a date to view attendance</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md border"
              />
            </CardContent>
          </Card>

          {/* Attendance List */}
          <Card className="md:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Today's Attendance</CardTitle>
                  <CardDescription>Student attendance for {date?.toLocaleDateString()}</CardDescription>
                </div>
                <Select value={selectedClass} onValueChange={setSelectedClass}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Select class" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Classes</SelectItem>
                    <SelectItem value="10A">Grade 10A</SelectItem>
                    <SelectItem value="10B">Grade 10B</SelectItem>
                    <SelectItem value="11A">Grade 11A</SelectItem>
                    <SelectItem value="11B">Grade 11B</SelectItem>
                    <SelectItem value="12A">Grade 12A</SelectItem>
                    <SelectItem value="12B">Grade 12B</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {attendanceData.map((student) => (
                  <div key={student.id} className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={student.avatar} alt={student.name} />
                        <AvatarFallback>{student.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{student.name}</p>
                        <p className="text-sm text-muted-foreground">Class {student.class}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {student.time !== '-' && (
                        <span className="text-sm text-muted-foreground">{student.time}</span>
                      )}
                      <Badge variant={
                        student.status === 'present' ? 'default' :
                        student.status === 'absent' ? 'destructive' :
                        'secondary'
                      }>
                        {student.status === 'present' && <CheckCircle className="h-3 w-3 mr-1" />}
                        {student.status === 'absent' && <XCircle className="h-3 w-3 mr-1" />}
                        {student.status === 'late' && <Clock className="h-3 w-3 mr-1" />}
                        {student.status.charAt(0).toUpperCase() + student.status.slice(1)}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Weekly Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Overview</CardTitle>
            <CardDescription>Attendance statistics for this week</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-5 gap-4">
              {weeklyStats.map((day) => (
                <div key={day.day} className="p-4 rounded-lg border border-border text-center">
                  <p className="font-medium text-lg mb-3">{day.day}</p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Present</span>
                      <Badge variant="default">{day.present}</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Absent</span>
                      <Badge variant="destructive">{day.absent}</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Late</span>
                      <Badge variant="secondary">{day.late}</Badge>
                    </div>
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
