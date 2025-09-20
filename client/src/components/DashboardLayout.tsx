"use client";
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import {
  Menu,
  X,
  Home,
  Users,
  Activity,
  Settings,
  LogOut,
  Bell,
  Search,
  Droplets,
  Shield,
  AlertTriangle,
  BarChart3,
  FileText,
  MapPin,
  UserCheck,
  Heart,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

interface DashboardLayoutProps {
  children: React.ReactNode;
  userType: 'admin' | 'communityUser' | 'healthOfficial' | 'volunteer';
  userName?: string;
  userEmail?: string;
  userAvatar?: string;
}

const sidebarItems = {
  admin: [
    { name: 'Dashboard', href: '/admin/home', icon: Home },
    { name: 'User Management', href: '/admin/users', icon: Users },
    { name: 'Water Quality Reports', href: '/admin/water-reports', icon: Droplets },
    { name: 'Health Reports', href: '/admin/health-reports', icon: Heart },
    { name: 'Alerts & Notifications', href: '/admin/alerts', icon: AlertTriangle },
    { name: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
    { name: 'System Settings', href: '/admin/settings', icon: Settings },
  ],
  communityUser: [
    { name: 'Dashboard', href: '/communityUser/home', icon: Home },
    { name: 'Report Water Quality', href: '/communityUser/report', icon: Droplets },
    { name: 'My Reports', href: '/communityUser/my-reports', icon: FileText },
    { name: 'Community Alerts', href: '/communityUser/alerts', icon: AlertTriangle },
    { name: 'Health Resources', href: '/communityUser/health', icon: Heart },
    { name: 'Nearby Facilities', href: '/communityUser/facilities', icon: MapPin },
  ],
  healthOfficial: [
    { name: 'Dashboard', href: '/healthOfficial/home', icon: Home },
    { name: 'Health Reports', href: '/healthOfficial/reports', icon: Heart },
    { name: 'Disease Tracking', href: '/healthOfficial/diseases', icon: Activity },
    { name: 'Water Quality Analysis', href: '/healthOfficial/water-analysis', icon: Droplets },
    { name: 'Public Health Alerts', href: '/healthOfficial/alerts', icon: AlertTriangle },
    { name: 'Field Reports', href: '/healthOfficial/field-reports', icon: FileText },
    { name: 'Analytics', href: '/healthOfficial/analytics', icon: BarChart3 },
  ],
  volunteer: [
    { name: 'Dashboard', href: '/volunteer/home', icon: Home },
    { name: 'Field Activities', href: '/volunteer/activities', icon: Activity },
    { name: 'Data Collection', href: '/volunteer/data-collection', icon: FileText },
    { name: 'Water Testing', href: '/volunteer/water-testing', icon: Droplets },
    { name: 'Community Outreach', href: '/volunteer/outreach', icon: Users },
    { name: 'My Assignments', href: '/volunteer/assignments', icon: UserCheck },
    { name: 'Training Resources', href: '/volunteer/training', icon: Shield },
  ],
};

const userTypeLabels = {
  admin: 'System Administrator',
  communityUser: 'Community Member',
  healthOfficial: 'Health Official',
  volunteer: 'Field Volunteer',
};

export default function DashboardLayout({
  children,
  userType,
  userName = 'User Name',
  userEmail = 'user@example.com',
  userAvatar,
}: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  const menuItems = sidebarItems[userType];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-gray-900 bg-opacity-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:flex lg:flex-col',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex items-center justify-between h-16 px-6 bg-blue-900 flex-shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <Droplets className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-white">
              <h1 className="text-lg font-bold">Jeevan Dhara</h1>
              <p className="text-xs text-blue-200">Water Health Monitor</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden text-white hover:bg-blue-800"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="p-4 border-b border-gray-200">
          <Badge variant="secondary" className="bg-blue-50 text-blue-700 border-blue-200">
            {userTypeLabels[userType]}
          </Badge>
        </div>

        <nav className="flex-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'flex items-center px-6 py-3 text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors',
                  isActive && 'bg-blue-50 text-blue-600 border-r-2 border-blue-600'
                )}
              >
                <Icon className="w-5 h-5 mr-3" />
                <span className="text-sm font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top navbar */}
        <header className="bg-white shadow-sm border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden mr-3"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </Button>
              <div className="flex items-center space-x-4">
                <div className="relative hidden sm:block">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs"></span>
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center space-x-3 hover:bg-gray-50">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src={userAvatar} alt={userName} />
                      <AvatarFallback className="bg-blue-100 text-blue-600">
                        {userName.split(' ').map((n) => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="hidden sm:block text-left">
                      <p className="text-sm font-medium text-gray-700">{userName}</p>
                      <p className="text-xs text-gray-500">{userEmail}</p>
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem>
                    <Settings className="w-4 h-4 mr-2" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-red-600">
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
