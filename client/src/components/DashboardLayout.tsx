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
  ChevronLeft,
  ChevronRight,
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
    { name: 'Report Health Symptoms', href: '/communityUser/my-reports', icon: FileText },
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
  const [sidebarMinimized, setSidebarMinimized] = useState(false);
  const pathname = usePathname();

  const menuItems = sidebarItems[userType];

  return (
    <div className="min-h-screen flex relative">
      {/* Enhanced Dotted Background Pattern with Radial Fade */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-white">
        <div className="absolute h-full w-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
      </div>
      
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
          'fixed inset-y-0 left-0 z-50 bg-white shadow-xl transform transition-all duration-300 ease-in-out lg:translate-x-0 lg:static lg:flex lg:flex-col',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full',
          sidebarMinimized ? 'lg:w-16' : 'lg:w-64',
          sidebarOpen || !sidebarMinimized ? 'w-64' : 'w-16'
        )}
      >
        <div className={cn(
          "flex items-center h-16 bg-white border-b border-gray-200 flex-shrink-0",
          sidebarMinimized ? "justify-center px-4" : "justify-between px-6"
        )}>
          {!sidebarMinimized && (
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Droplets className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-gray-900">Jeevan Dhara</h1>
                <p className="text-xs text-gray-500">Health Monitoring</p>
              </div>
            </div>
          )}
          
          {sidebarMinimized && (
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Droplets className="w-5 h-5 text-white" />
            </div>
          )}

          <div className="flex items-center space-x-2">
            {/* Minimize/Expand button for desktop */}
            <Button
              variant="ghost"
              size="sm"
              className="hidden lg:flex text-gray-600 hover:bg-gray-100"
              onClick={() => setSidebarMinimized(!sidebarMinimized)}
            >
              {sidebarMinimized ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
            </Button>
            
            {/* Close button for mobile */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden text-gray-600 hover:bg-gray-100"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {!sidebarMinimized && (
          <div className="p-4 border-b border-gray-200 bg-gray-50">
            <Badge variant="secondary" className="bg-blue-100 text-blue-800 border-blue-200">
              {userTypeLabels[userType]}
            </Badge>
          </div>
        )}

        <nav className="flex-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'flex items-center text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors relative group',
                  sidebarMinimized ? 'px-4 py-4 justify-center' : 'px-6 py-3',
                  isActive && 'bg-blue-50 text-blue-600 border-r-2 border-blue-600'
                )}
                title={sidebarMinimized ? item.name : undefined}
              >
                <Icon className={cn("w-5 h-5", sidebarMinimized ? "" : "mr-3")} />
                {!sidebarMinimized && (
                  <span className="text-sm font-medium">{item.name}</span>
                )}
                
                {/* Tooltip for minimized sidebar */}
                {sidebarMinimized && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50">
                    {item.name}
                  </div>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top navbar */}
        <header className="bg-white border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden mr-3 text-gray-600 hover:bg-gray-100"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </Button>
              <div className="flex items-center space-x-4">
                <div className="relative hidden sm:block">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search reports, alerts..."
                    className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="sm" className="relative text-gray-600 hover:bg-gray-100">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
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
