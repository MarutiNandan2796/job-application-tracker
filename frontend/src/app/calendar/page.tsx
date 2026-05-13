'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import AddEventModal from '@/components/AddEventModal';
import { 
  Calendar, 
  ChevronLeft, 
  ChevronRight,
  Plus,
  Filter,
  Search,
  Clock,
  MapPin,
  Building,
  Phone,
  Mail,
  ExternalLink,
  Edit,
  Trash2,
  Eye,
  CheckCircle,
  XCircle,
  AlertCircle,
  Timer,
  X
} from 'lucide-react';

interface JobEvent {
  id: string;
  title: string;
  company: string;
  type: 'application' | 'interview' | 'follow-up' | 'deadline' | 'offer' | 'rejection';
  date: string;
  time?: string;
  location?: string;
  description?: string;
  status: 'pending' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high';
  contactPerson?: string;
  contactEmail?: string;
  phone?: string;
  notes?: string;
}

const MOCK_EVENTS: JobEvent[] = [
  {
    id: '1',
    title: 'Software Engineer Interview',
    company: 'Google',
    type: 'interview',
    date: '2025-10-08',
    time: '10:00',
    location: 'Google Campus, Mountain View',
    description: 'Technical interview with the engineering team',
    status: 'pending',
    priority: 'high',
    contactPerson: 'Sarah Johnson',
    contactEmail: 'sarah.johnson@google.com',
    notes: 'Prepare system design questions'
  },
  {
    id: '2',
    title: 'Application Deadline',
    company: 'Microsoft',
    type: 'deadline',
    date: '2025-10-10',
    time: '23:59',
    description: 'Senior Product Manager position deadline',
    status: 'pending',
    priority: 'high'
  },
  {
    id: '3',
    title: 'Follow-up Call',
    company: 'Apple',
    type: 'follow-up',
    date: '2025-10-12',
    time: '14:00',
    description: 'Follow up on iOS Developer application',
    status: 'pending',
    priority: 'medium',
    contactPerson: 'John Smith',
    phone: '+1-555-0123'
  },
  {
    id: '4',
    title: 'Job Application Submitted',
    company: 'Netflix',
    type: 'application',
    date: '2025-10-05',
    description: 'Applied for Senior Frontend Developer position',
    status: 'completed',
    priority: 'medium'
  },
  {
    id: '5',
    title: 'Offer Response Deadline',
    company: 'Meta',
    type: 'offer',
    date: '2025-10-15',
    time: '17:00',
    description: 'Deadline to respond to software engineer offer',
    status: 'pending',
    priority: 'high'
  }
];

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const EVENT_COLORS = {
  application: 'bg-blue-100 text-blue-800 border-blue-200',
  interview: 'bg-green-100 text-green-800 border-green-200',
  'follow-up': 'bg-yellow-100 text-yellow-800 border-yellow-200',
  deadline: 'bg-red-100 text-red-800 border-red-200',
  offer: 'bg-purple-100 text-purple-800 border-purple-200',
  rejection: 'bg-gray-100 text-gray-800 border-gray-200'
};

const PRIORITY_COLORS = {
  low: 'bg-gray-50 border-l-gray-400',
  medium: 'bg-yellow-50 border-l-yellow-400',
  high: 'bg-red-50 border-l-red-400'
};

export default function CalendarPage() {
  const { user } = useAuth();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [events, setEvents] = useState<JobEvent[]>(MOCK_EVENTS);
  const [filteredEvents, setFilteredEvents] = useState<JobEvent[]>(MOCK_EVENTS);
  const [selectedEvent, setSelectedEvent] = useState<JobEvent | null>(null);
  const [showEventModal, setShowEventModal] = useState(false);
  const [showAddEventModal, setShowAddEventModal] = useState(false);
  const [view, setView] = useState<'month' | 'week' | 'list'>('month');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const handleAddEvent = (eventData: Omit<JobEvent, 'id'>) => {
    const newEvent: JobEvent = {
      ...eventData,
      id: Date.now().toString() // Simple ID generation
    };
    setEvents(prev => [...prev, newEvent]);
  };

  useEffect(() => {
    let filtered = events;

    if (searchTerm) {
      filtered = filtered.filter(event =>
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterType !== 'all') {
      filtered = filtered.filter(event => event.type === filterType);
    }

    if (filterStatus !== 'all') {
      filtered = filtered.filter(event => event.status === filterStatus);
    }

    setFilteredEvents(filtered);
  }, [events, searchTerm, filterType, filterStatus]);

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const getEventsForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return filteredEvents.filter(event => event.date === dateStr);
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isSelected = (date: Date) => {
    return selectedDate && date.toDateString() === selectedDate.toDateString();
  };

  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const days = [];

    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(
        <div key={`empty-${i}`} className="aspect-square p-2 border border-gray-100"></div>
      );
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
      const dayEvents = getEventsForDate(date);
      const hasHighPriorityEvent = dayEvents.some(event => event.priority === 'high');

      days.push(
        <div
          key={day}
          onClick={() => setSelectedDate(date)}
          className={`aspect-square p-2 border border-gray-100 cursor-pointer transition-all duration-200 hover:bg-gray-50 ${
            isToday(date) ? 'bg-primary-50 border-primary-200' : ''
          } ${
            isSelected(date) ? 'bg-primary-100 border-primary-300' : ''
          }`}
        >
          <div className="h-full flex flex-col">
            <div className={`text-sm font-medium mb-2 ${
              isToday(date) ? 'text-primary-700' : 'text-gray-900'
            } ${hasHighPriorityEvent ? 'text-red-600' : ''}`}>
              {day}
            </div>
            <div className="flex-1 space-y-1">
              {dayEvents.slice(0, 2).map((event, index) => (
                <div
                  key={event.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedEvent(event);
                    setShowEventModal(true);
                  }}
                  className={`text-xs p-1 rounded truncate cursor-pointer hover:shadow-sm transition-shadow ${
                    EVENT_COLORS[event.type]
                  }`}
                >
                  {event.title}
                </div>
              ))}
              {dayEvents.length > 2 && (
                <div className="text-xs text-gray-500 font-medium">
                  +{dayEvents.length - 2} more
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    return days;
  };

  const renderEventsList = () => {
    const upcomingEvents = filteredEvents
      .filter(event => new Date(event.date) >= new Date())
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    return (
      <div className="space-y-4">
        {upcomingEvents.map((event) => (
          <div
            key={event.id}
            onClick={() => {
              setSelectedEvent(event);
              setShowEventModal(true);
            }}
            className={`border-l-4 bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer ${
              PRIORITY_COLORS[event.priority]
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{event.title}</h3>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${EVENT_COLORS[event.type]}`}>
                    {event.type}
                  </span>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    event.status === 'completed' ? 'bg-green-100 text-green-800' :
                    event.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {event.status}
                  </span>
                </div>
                <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                  <div className="flex items-center">
                    <Building className="w-4 h-4 mr-1" />
                    {event.company}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    {new Date(event.date).toLocaleDateString()}
                  </div>
                  {event.time && (
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {event.time}
                    </div>
                  )}
                </div>
                {event.description && (
                  <p className="text-gray-700 mb-3">{event.description}</p>
                )}
                {event.location && (
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="w-4 h-4 mr-1" />
                    {event.location}
                  </div>
                )}
              </div>
              <div className="flex items-center space-x-2">
                {event.priority === 'high' && (
                  <AlertCircle className="w-5 h-5 text-red-500" />
                )}
                <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                  <Edit className="w-4 h-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center">
                <Calendar className="w-8 h-8 mr-3 text-primary-600" />
                Job Application Calendar
              </h1>
              <p className="text-gray-600 mt-2">
                Track your job applications, interviews, and important deadlines
              </p>
            </div>
            <button
              onClick={() => setShowAddEventModal(true)}
              className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors shadow-lg hover:shadow-xl"
            >
              <Plus className="w-5 h-5" />
              <span>Add Event</span>
            </button>
          </div>

          {/* Filters and Search */}
          <div className="bg-white rounded-lg p-6 shadow-sm mb-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search events..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="all">All Types</option>
                  <option value="application">Applications</option>
                  <option value="interview">Interviews</option>
                  <option value="follow-up">Follow-ups</option>
                  <option value="deadline">Deadlines</option>
                  <option value="offer">Offers</option>
                </select>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setView('month')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    view === 'month'
                      ? 'bg-primary-100 text-primary-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  Month
                </button>
                <button
                  onClick={() => setView('list')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    view === 'list'
                      ? 'bg-primary-100 text-primary-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  List
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Calendar/List View */}
        {view === 'month' ? (
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            {/* Calendar Header */}
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <button
                  onClick={() => navigateMonth('prev')}
                  className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  <ChevronLeft className="w-5 h-5 text-gray-600" />
                </button>
                <h2 className="text-xl font-semibold text-gray-900">
                  {MONTHS[currentDate.getMonth()]} {currentDate.getFullYear()}
                </h2>
                <button
                  onClick={() => navigateMonth('next')}
                  className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  <ChevronRight className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            {/* Days of Week Header */}
            <div className="grid grid-cols-7 border-b border-gray-200">
              {DAYS.map((day) => (
                <div key={day} className="p-4 text-center text-sm font-medium text-gray-500 bg-gray-50">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7">
              {renderCalendarDays()}
            </div>
          </div>
        ) : (
          <div>
            {renderEventsList()}
          </div>
        )}

        {/* Selected Date Events */}
        {selectedDate && view === 'month' && (
          <div className="mt-8 bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Events for {selectedDate.toLocaleDateString()}
            </h3>
            <div className="space-y-3">
              {getEventsForDate(selectedDate).map((event) => (
                <div
                  key={event.id}
                  onClick={() => {
                    setSelectedEvent(event);
                    setShowEventModal(true);
                  }}
                  className={`p-4 rounded-lg border cursor-pointer hover:shadow-sm transition-shadow ${
                    EVENT_COLORS[event.type]
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">{event.title}</h4>
                      <p className="text-sm opacity-75">{event.company}</p>
                      {event.time && (
                        <p className="text-sm opacity-75">{event.time}</p>
                      )}
                    </div>
                    <div className="text-right">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        event.priority === 'high' ? 'bg-red-100 text-red-800' :
                        event.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {event.priority}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
              {getEventsForDate(selectedDate).length === 0 && (
                <p className="text-gray-500 text-center py-8">No events scheduled for this date</p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Event Detail Modal */}
      {showEventModal && selectedEvent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-900">{selectedEvent.title}</h3>
                <button
                  onClick={() => setShowEventModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
                  <p className="text-gray-900">{selectedEvent.company}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                  <span className={`px-2 py-1 text-sm rounded-full ${EVENT_COLORS[selectedEvent.type]}`}>
                    {selectedEvent.type}
                  </span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                  <p className="text-gray-900">{new Date(selectedEvent.date).toLocaleDateString()}</p>
                </div>
                {selectedEvent.time && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                    <p className="text-gray-900">{selectedEvent.time}</p>
                  </div>
                )}
              </div>
              
              {selectedEvent.description && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <p className="text-gray-900">{selectedEvent.description}</p>
                </div>
              )}
              
              {selectedEvent.location && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                  <p className="text-gray-900">{selectedEvent.location}</p>
                </div>
              )}
              
              {(selectedEvent.contactPerson || selectedEvent.contactEmail || selectedEvent.phone) && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Contact Information</label>
                  <div className="space-y-2">
                    {selectedEvent.contactPerson && (
                      <p className="text-gray-900">{selectedEvent.contactPerson}</p>
                    )}
                    {selectedEvent.contactEmail && (
                      <div className="flex items-center">
                        <Mail className="w-4 h-4 mr-2 text-gray-400" />
                        <a href={`mailto:${selectedEvent.contactEmail}`} className="text-primary-600 hover:text-primary-700">
                          {selectedEvent.contactEmail}
                        </a>
                      </div>
                    )}
                    {selectedEvent.phone && (
                      <div className="flex items-center">
                        <Phone className="w-4 h-4 mr-2 text-gray-400" />
                        <a href={`tel:${selectedEvent.phone}`} className="text-primary-600 hover:text-primary-700">
                          {selectedEvent.phone}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              )}
              
              {selectedEvent.notes && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                  <p className="text-gray-900">{selectedEvent.notes}</p>
                </div>
              )}
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <button
                onClick={() => setShowEventModal(false)}
                className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
              <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                Edit Event
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Event Modal */}
      <AddEventModal
        isOpen={showAddEventModal}
        onClose={() => setShowAddEventModal(false)}
        onSubmit={handleAddEvent}
        selectedDate={selectedDate}
      />
    </div>
  );
}