'use client';

import { ChevronLeftIcon, ChevronRightIcon, PlaneIcon, XIcon, ClockIcon, MapPinIcon } from 'lucide-react';
import { useState } from 'react';

// Event type with full details
interface CalendarEvent {
  id: number;
  title: string;
  type: 'flight' | 'currency' | 'timeoff' | 'other';
  color: 'blue' | 'orange' | 'green' | 'purple';
  fullTitle?: string;
  details?: {
    departure?: string;
    arrival?: string;
    flightTime?: string;
    aircraft?: string;
    missionDescription?: string;
    requirement?: string;
    dueDate?: string;
    status?: string;
    startDate?: string;
    endDate?: string;
    purpose?: string;
    date?: string;
    description?: string;
  };
}

// Mock data for calendar events with full details
const calendarEvents: Record<string, CalendarEvent[]> = {
  '2025-02-03': [
    {
      id: 1,
      title: 'Nellis → Exer...',
      fullTitle: 'Combat Air Patrol',
      type: 'flight',
      color: 'blue',
      details: {
        departure: 'Nellis AFB',
        arrival: 'Exercise Area Delta',
        flightTime: '3.5 hours',
        aircraft: 'F-16C',
        missionDescription: 'Routine combat air patrol mission over designated training area'
      }
    }
  ],
  '2025-02-05': [
    {
      id: 2,
      title: 'Night Vision ...',
      fullTitle: 'Night Vision Goggle Currency',
      type: 'currency',
      color: 'orange',
      details: {
        requirement: 'Complete 2 NVG sorties for currency renewal',
        dueDate: 'Feb 5, 2025',
        status: 'Urgent'
      }
    }
  ],
  '2025-02-07': [
    {
      id: 3,
      title: 'Nellis → Nelli...',
      fullTitle: 'Training Exercise',
      type: 'flight',
      color: 'blue',
      details: {
        departure: 'Nellis AFB',
        arrival: 'Nellis AFB',
        flightTime: '2.0 hours',
        aircraft: 'F-16C',
        missionDescription: 'Local training pattern work and touch-and-go practice'
      }
    }
  ],
  '2025-02-10': [
    {
      id: 4,
      title: 'Time Off',
      fullTitle: 'Personal Leave',
      type: 'timeoff',
      color: 'green',
      details: {
        startDate: 'Feb 10, 2025',
        endDate: 'Feb 14, 2025',
        purpose: 'Annual leave - Family vacation'
      }
    }
  ],
  '2025-02-11': [
    { id: 5, title: 'Time Off', fullTitle: 'Personal Leave', type: 'timeoff', color: 'green', details: { startDate: 'Feb 10, 2025', endDate: 'Feb 14, 2025', purpose: 'Annual leave - Family vacation' } }
  ],
  '2025-02-12': [
    { id: 6, title: 'Time Off', fullTitle: 'Personal Leave', type: 'timeoff', color: 'green', details: { startDate: 'Feb 10, 2025', endDate: 'Feb 14, 2025', purpose: 'Annual leave - Family vacation' } }
  ],
  '2025-02-13': [
    { id: 7, title: 'Time Off', fullTitle: 'Personal Leave', type: 'timeoff', color: 'green', details: { startDate: 'Feb 10, 2025', endDate: 'Feb 14, 2025', purpose: 'Annual leave - Family vacation' } },
    {
      id: 8,
      title: 'Squadron Co...',
      fullTitle: 'Squadron Commander Meeting',
      type: 'other',
      color: 'purple',
      details: {
        date: 'Feb 13, 2025',
        description: 'Monthly operational review and planning session'
      }
    }
  ],
  '2025-02-14': [
    { id: 9, title: 'Time Off', fullTitle: 'Personal Leave', type: 'timeoff', color: 'green', details: { startDate: 'Feb 10, 2025', endDate: 'Feb 14, 2025', purpose: 'Annual leave - Family vacation' } }
  ],
  '2025-02-18': [
    {
      id: 10,
      title: 'Instrument C...',
      fullTitle: 'Instrument Currency Check',
      type: 'currency',
      color: 'orange',
      details: {
        requirement: 'Complete instrument approach procedures',
        dueDate: 'Feb 18, 2025',
        status: 'Scheduled'
      }
    }
  ],
  '2025-02-20': [
    {
      id: 11,
      title: 'Nellis → Trai...',
      fullTitle: 'Advanced Tactical Training',
      type: 'flight',
      color: 'blue',
      details: {
        departure: 'Nellis AFB',
        arrival: 'Training Range Alpha',
        flightTime: '4.0 hours',
        aircraft: 'F-16C',
        missionDescription: 'Advanced air-to-air combat tactics training'
      }
    }
  ],
  '2025-02-22': [
    { id: 12, title: 'Time Off', fullTitle: 'Personal Leave', type: 'timeoff', color: 'green', details: { startDate: 'Feb 22, 2025', endDate: 'Feb 23, 2025', purpose: 'Personal day off' } }
  ],
  '2025-02-23': [
    { id: 13, title: 'Time Off', fullTitle: 'Personal Leave', type: 'timeoff', color: 'green', details: { startDate: 'Feb 22, 2025', endDate: 'Feb 23, 2025', purpose: 'Personal day off' } }
  ],
  '2025-02-25': [
    {
      id: 14,
      title: 'Nellis → Exer...',
      fullTitle: 'Combat Air Patrol',
      type: 'flight',
      color: 'blue',
      details: {
        departure: 'Nellis AFB',
        arrival: 'Exercise Area Delta',
        flightTime: '3.5 hours',
        aircraft: 'F-16C',
        missionDescription: 'Routine combat air patrol mission over designated training area'
      }
    }
  ],
  '2025-02-28': [
    {
      id: 15,
      title: 'Emergency P...',
      fullTitle: 'Emergency Procedures Review',
      type: 'currency',
      color: 'orange',
      details: {
        requirement: 'Annual emergency procedures review and simulation',
        dueDate: 'Feb 28, 2025',
        status: 'Scheduled'
      }
    }
  ],
};

export default function SchedulePage() {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 1, 1)); // February 2025
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getMonthDays = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];

    // Previous month's days
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      days.push({
        day: prevMonthLastDay - i,
        isCurrentMonth: false,
        date: new Date(year, month - 1, prevMonthLastDay - i)
      });
    }

    // Current month's days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({
        day: i,
        isCurrentMonth: true,
        date: new Date(year, month, i)
      });
    }

    // Next month's days
    const remainingDays = 42 - days.length; // 6 rows * 7 days
    for (let i = 1; i <= remainingDays; i++) {
      days.push({
        day: i,
        isCurrentMonth: false,
        date: new Date(year, month + 1, i)
      });
    }

    return days;
  };

  const formatDateKey = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const getEventsForDate = (date: Date) => {
    const dateKey = formatDateKey(date);
    return calendarEvents[dateKey as keyof typeof calendarEvents] || [];
  };

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const monthDays = getMonthDays(currentDate);

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Calendar Container */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
        {/* Calendar Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={goToPreviousMonth}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronLeftIcon className="w-5 h-5 text-gray-600" />
          </button>

          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
          </h2>

          <button
            onClick={goToNextMonth}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronRightIcon className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 mb-6 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <PlaneIcon className="w-4 h-4 text-gray-600" />
            <span className="text-gray-700">Flights</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
            <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-gray-700">Currency</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            <span className="text-gray-700">Time Off</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
            <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-gray-700">Other</span>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          {/* Days of Week Header */}
          <div className="grid grid-cols-7 bg-gray-50 border-b border-gray-200">
            {daysOfWeek.map((day) => (
              <div
                key={day}
                className="px-2 py-3 text-center text-xs sm:text-sm font-semibold text-gray-700"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7 divide-x divide-y divide-gray-200">
            {monthDays.map((dayInfo, index) => {
              const events = getEventsForDate(dayInfo.date);
              return (
                <div
                  key={index}
                  className={`min-h-[80px] sm:min-h-[120px] p-1 sm:p-2 ${
                    !dayInfo.isCurrentMonth ? 'bg-gray-50' : 'bg-white'
                  } hover:bg-gray-50 transition-colors`}
                >
                  <div
                    className={`text-xs sm:text-sm font-medium mb-1 ${
                      dayInfo.isCurrentMonth ? 'text-gray-900' : 'text-gray-400'
                    }`}
                  >
                    {dayInfo.day}
                  </div>
                  <div className="space-y-1">
                    {events.map((event) => (
                      <button
                        key={event.id}
                        onClick={() => setSelectedEvent(event)}
                        className={`w-full text-left text-xs px-2 py-1 rounded truncate hover:opacity-90 transition-opacity ${
                          event.color === 'blue'
                            ? 'bg-blue-500 text-white'
                            : event.color === 'orange'
                            ? 'bg-orange-500 text-white'
                            : event.color === 'green'
                            ? 'bg-green-500 text-white'
                            : 'bg-purple-500 text-white'
                        }`}
                      >
                        {event.title}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Event Detail Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 transition-opacity"
            onClick={() => setSelectedEvent(null)}
          />

          {/* Modal */}
          <div className="flex min-h-full items-center justify-center p-4">
            <div className="relative bg-white rounded-lg shadow-xl max-w-2xl w-full z-10">
              {/* Modal Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                <div className="flex items-center space-x-3">
                  {selectedEvent.type === 'flight' && (
                    <>
                      <PlaneIcon className="w-5 h-5 text-blue-600" />
                      <span className="text-xs font-semibold text-blue-600 uppercase">Flight</span>
                    </>
                  )}
                  {selectedEvent.type === 'currency' && (
                    <>
                      <svg className="w-5 h-5 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-xs font-semibold text-orange-600 uppercase">Currency</span>
                    </>
                  )}
                  {selectedEvent.type === 'timeoff' && (
                    <>
                      <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      <span className="text-xs font-semibold text-green-600 uppercase">Timeoff</span>
                    </>
                  )}
                  {selectedEvent.type === 'other' && (
                    <>
                      <svg className="w-5 h-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span className="text-xs font-semibold text-purple-600 uppercase">Other</span>
                    </>
                  )}
                </div>
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <XIcon className="w-6 h-6" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="px-6 py-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {selectedEvent.fullTitle || selectedEvent.title}
                </h2>

                {/* Flight Details */}
                {selectedEvent.type === 'flight' && selectedEvent.details && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Flight Details Section */}
                      <div className="bg-gray-50 rounded-lg p-4">
                        <h3 className="text-sm font-semibold text-gray-700 uppercase mb-4">
                          Flight Details
                        </h3>
                        <div className="space-y-3">
                          <div className="flex items-start space-x-2">
                            <MapPinIcon className="w-4 h-4 text-gray-500 mt-0.5" />
                            <div>
                              <p className="text-xs text-gray-600">Departure</p>
                              <p className="text-sm font-semibold text-gray-900">
                                {selectedEvent.details.departure}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start space-x-2">
                            <MapPinIcon className="w-4 h-4 text-gray-500 mt-0.5" />
                            <div>
                              <p className="text-xs text-gray-600">Arrival</p>
                              <p className="text-sm font-semibold text-gray-900">
                                {selectedEvent.details.arrival}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Duration & Aircraft Section */}
                      <div className="bg-gray-50 rounded-lg p-4">
                        <h3 className="text-sm font-semibold text-gray-700 uppercase mb-4">
                          Duration & Aircraft
                        </h3>
                        <div className="space-y-3">
                          <div className="flex items-start space-x-2">
                            <ClockIcon className="w-4 h-4 text-gray-500 mt-0.5" />
                            <div>
                              <p className="text-xs text-gray-600">Flight Time</p>
                              <p className="text-sm font-semibold text-gray-900">
                                {selectedEvent.details.flightTime}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start space-x-2">
                            <PlaneIcon className="w-4 h-4 text-gray-500 mt-0.5" />
                            <div>
                              <p className="text-xs text-gray-600">Aircraft</p>
                              <p className="text-sm font-semibold text-gray-900">
                                {selectedEvent.details.aircraft}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Mission Description */}
                    <div className="bg-blue-50 rounded-lg p-4">
                      <h3 className="text-sm font-semibold text-gray-700 uppercase mb-2">
                        Mission Description
                      </h3>
                      <p className="text-sm text-gray-700">
                        {selectedEvent.details.missionDescription}
                      </p>
                    </div>

                    {/* Flight Route Visual */}
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-sm font-semibold text-gray-700 uppercase mb-4">
                        Flight Route
                      </h3>
                      <div className="flex items-center justify-between">
                        <div className="flex flex-col items-center">
                          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mb-2">
                            <MapPinIcon className="w-6 h-6 text-white" />
                          </div>
                          <p className="text-sm font-semibold text-gray-900">
                            {selectedEvent.details.departure?.split(' ')[0]}
                          </p>
                          <p className="text-xs text-gray-600">Departure</p>
                        </div>

                        <div className="flex-1 mx-4 flex items-center relative">
                          <div className="flex-1 h-0.5 bg-blue-300"></div>
                          <div className="absolute inset-0 flex items-center">
                            <PlaneIcon className="w-6 h-6 text-blue-600 animate-plane" />
                          </div>
                          <div className="flex-1 h-0.5 bg-blue-300"></div>
                        </div>

                        <div className="flex flex-col items-center">
                          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mb-2">
                            <MapPinIcon className="w-6 h-6 text-white" />
                          </div>
                          <p className="text-sm font-semibold text-gray-900">
                            {selectedEvent.details.arrival?.split(' ')[0]}
                          </p>
                          <p className="text-xs text-gray-600">Arrival</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Currency Details */}
                {selectedEvent.type === 'currency' && selectedEvent.details && (
                  <div className="space-y-4">
                    <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
                      <h3 className="text-sm font-semibold text-gray-700 uppercase mb-2">
                        Requirement Details
                      </h3>
                      <p className="text-sm text-gray-700">
                        {selectedEvent.details.requirement}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-xs text-gray-600 mb-1">Due Date</p>
                        <p className="text-base font-semibold text-gray-900">
                          {selectedEvent.details.dueDate}
                        </p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-xs text-gray-600 mb-1">Status</p>
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                            selectedEvent.details.status === 'Urgent'
                              ? 'bg-red-100 text-red-700'
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {selectedEvent.details.status}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Time Off Details */}
                {selectedEvent.type === 'timeoff' && selectedEvent.details && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-xs text-gray-600 mb-1">Start Date</p>
                        <p className="text-base font-semibold text-gray-900">
                          {selectedEvent.details.startDate}
                        </p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-xs text-gray-600 mb-1">End Date</p>
                        <p className="text-base font-semibold text-gray-900">
                          {selectedEvent.details.endDate}
                        </p>
                      </div>
                    </div>

                    <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                      <h3 className="text-sm font-semibold text-gray-700 uppercase mb-2">
                        Purpose
                      </h3>
                      <p className="text-sm text-gray-700">
                        {selectedEvent.details.purpose}
                      </p>
                    </div>
                  </div>
                )}

                {/* Other Event Details */}
                {selectedEvent.type === 'other' && selectedEvent.details && (
                  <div className="space-y-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-xs text-gray-600 mb-1">Date</p>
                      <p className="text-base font-semibold text-gray-900">
                        {selectedEvent.details.date}
                      </p>
                    </div>

                    <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                      <h3 className="text-sm font-semibold text-gray-700 uppercase mb-2">
                        Description
                      </h3>
                      <p className="text-sm text-gray-700">
                        {selectedEvent.details.description}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
