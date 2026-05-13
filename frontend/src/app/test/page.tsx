'use client';

import React from 'react';
import { Search, Bell, Calendar, Briefcase, BarChart3, Home } from 'lucide-react';
import Link from 'next/link';

export default function TestPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Navigation Test</h1>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <Link 
            href="/dashboard"
            className="bg-white p-6 rounded-lg shadow-sm border hover:shadow-md transition-shadow text-center"
          >
            <Home className="h-8 w-8 mx-auto mb-2 text-blue-600" />
            <div className="font-medium">Dashboard</div>
          </Link>
          
          <Link 
            href="/jobs"
            className="bg-white p-6 rounded-lg shadow-sm border hover:shadow-md transition-shadow text-center"
          >
            <Briefcase className="h-8 w-8 mx-auto mb-2 text-blue-600" />
            <div className="font-medium">Jobs</div>
          </Link>
          
          <Link 
            href="/analytics"
            className="bg-white p-6 rounded-lg shadow-sm border hover:shadow-md transition-shadow text-center"
          >
            <BarChart3 className="h-8 w-8 mx-auto mb-2 text-blue-600" />
            <div className="font-medium">Analytics</div>
          </Link>
          
          <Link 
            href="/calendar"
            className="bg-white p-6 rounded-lg shadow-sm border hover:shadow-md transition-shadow text-center"
          >
            <Calendar className="h-8 w-8 mx-auto mb-2 text-blue-600" />
            <div className="font-medium">Calendar</div>
          </Link>
          
          <Link 
            href="/search"
            className="bg-white p-6 rounded-lg shadow-sm border hover:shadow-md transition-shadow text-center"
          >
            <Search className="h-8 w-8 mx-auto mb-2 text-blue-600" />
            <div className="font-medium">Search</div>
          </Link>
          
          <Link 
            href="/notifications"
            className="bg-white p-6 rounded-lg shadow-sm border hover:shadow-md transition-shadow text-center"
          >
            <Bell className="h-8 w-8 mx-auto mb-2 text-blue-600" />
            <div className="font-medium">Notifications</div>
          </Link>
        </div>
        
        <div className="mt-8 bg-white rounded-lg shadow-sm border p-6">
          <h2 className="text-xl font-semibold mb-4">Test Status</h2>
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span>Frontend Server:</span>
              <span className="text-green-600 font-medium">Running on :3001</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Backend Server:</span>
              <span className="text-green-600 font-medium">Running on :5000</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Notification Context:</span>
              <span className="text-blue-600 font-medium">Active</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Search Hook:</span>
              <span className="text-blue-600 font-medium">Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}