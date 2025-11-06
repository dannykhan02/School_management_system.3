"use client"

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  BookOpen, 
  Calendar,
  ClipboardCheck,
  FileText,
  Settings,
  ChevronLeft,
  ChevronRight,
  UserCircle,
  BarChart3,
  Award,
  MessageSquare,
  Bell,
  DollarSign,
  Library,
  School
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAuth, type UserRole } from '@/contexts/AuthContext'
import { ThemeToggle } from './ThemeToggle'
import { Button } from './ui/button'
import { ScrollArea } from './ui/scroll-area'
import { Separator } from './ui/separator'

interface NavItem {
  title: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  roles: UserRole[]
}

const navigationItems: NavItem[] = [
  { title: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, roles: ['admin', 'teacher', 'parent', 'student'] },
  { title: 'Students', href: '/students', icon: GraduationCap, roles: ['admin', 'teacher'] },
  { title: 'Teachers', href: '/teachers', icon: Users, roles: ['admin'] },
  { title: 'Parents', href: '/parents', icon: UserCircle, roles: ['admin'] },
  { title: 'Classes', href: '/classes', icon: School, roles: ['admin', 'teacher'] },
  { title: 'Subjects', href: '/subjects', icon: BookOpen, roles: ['admin', 'teacher', 'student'] },
  { title: 'Attendance', href: '/attendance', icon: ClipboardCheck, roles: ['admin', 'teacher', 'parent', 'student'] },
  { title: 'Grades', href: '/grades', icon: Award, roles: ['admin', 'teacher', 'parent', 'student'] },
  { title: 'Schedule', href: '/schedule', icon: Calendar, roles: ['admin', 'teacher', 'parent', 'student'] },
  { title: 'Assignments', href: '/assignments', icon: FileText, roles: ['teacher', 'student'] },
  { title: 'Library', href: '/library', icon: Library, roles: ['admin', 'teacher', 'student'] },
  { title: 'Finance', href: '/finance', icon: DollarSign, roles: ['admin', 'parent'] },
  { title: 'Reports', href: '/reports', icon: BarChart3, roles: ['admin', 'teacher', 'parent'] },
  { title: 'Messages', href: '/messages', icon: MessageSquare, roles: ['admin', 'teacher', 'parent', 'student'] },
  { title: 'Announcements', href: '/announcements', icon: Bell, roles: ['admin', 'teacher', 'parent', 'student'] },
  { title: 'Settings', href: '/settings', icon: Settings, roles: ['admin', 'teacher', 'parent', 'student'] },
]

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()
  const { user } = useAuth()

  const filteredItems = navigationItems.filter(item => 
    user?.role && item.roles.includes(user.role)
  )

  return (
    <div className={cn(
      "relative flex flex-col h-screen bg-card border-r border-border transition-all duration-300",
      collapsed ? "w-16" : "w-64"
    )}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <School className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg">EduPulse</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className="h-8 w-8"
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* User Info */}
      {user && (
        <div className={cn(
          "p-4 border-b border-border",
          collapsed && "p-2"
        )}>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center overflow-hidden flex-shrink-0">
              {user.avatar ? (
                <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
              ) : (
                <UserCircle className="h-6 w-6 text-muted-foreground" />
              )}
            </div>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{user.name}</p>
                <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Navigation */}
      <ScrollArea className="flex-1 py-4">
        <nav className="space-y-1 px-2">
          {filteredItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
            const Icon = item.icon
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                  isActive 
                    ? "bg-primary text-primary-foreground" 
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                  collapsed && "justify-center"
                )}
                title={collapsed ? item.title : undefined}
              >
                <Icon className="h-5 w-5 flex-shrink-0" />
                {!collapsed && <span>{item.title}</span>}
              </Link>
            )
          })}
        </nav>
      </ScrollArea>

      {/* Footer */}
      <div className={cn(
        "p-4 border-t border-border flex items-center",
        collapsed ? "justify-center" : "justify-between"
      )}>
        <ThemeToggle />
      </div>
    </div>
  )
}
