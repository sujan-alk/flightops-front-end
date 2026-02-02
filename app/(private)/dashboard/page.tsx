'use client';

import { useAuthStore } from '@/store/use-auth-store';
import {
  CalendarIcon,
  ClockIcon,
  CheckCircleIcon,
  PlaneIcon,
  BriefcaseIcon,
  TargetIcon,
  MapPinIcon,
  CalendarDaysIcon
} from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuthStore();

  // Mock data - replace with actual API calls
  const thisMonth = {
    sorties: 8,
    hoursFlown: 52,
    currencyCompleted: 3,
    month: 'February 2025'
  };

  const yearToDate = {
    sorties: 45,
    hoursFlown: 287,
    currencyCompleted: 18,
    year: '2025'
  };

  const upcomingEvents = [
    {
      id: 1,
      type: 'sortie',
      title: 'Combat Air Patrol Mission',
      location: 'Nellis AFB',
      area: 'Exercise Area Delta',
      date: '10 Mar 2025',
      time: '08:00 - 11:30'
    },
    {
      id: 2,
      type: 'timeoff',
      title: 'Personal Leave',
      startDate: '10 Mar 2025',
      endDate: '14 Mar 2025'
    },
    {
      id: 3,
      type: 'currency',
      title: 'Night Vision Goggle Currency',
      dueDate: '5 Mar 2025',
      status: 'due'
    }
  ];

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Welcome Header */}
      <div className="border-b border-gray-200 pb-3 sm:pb-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Welcome back, {user?.rank?.name || 'Captain'} {user?.firstName} {user?.lastName}
        </h1>
        <p className="mt-1 sm:mt-2 text-sm text-gray-600">
          Here's your personal flight operations overview
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* This Month Card */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900">This Month</h2>
            <span className="text-xs sm:text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
              {thisMonth.month}
            </span>
          </div>

          <div className="space-y-4 sm:space-y-6">
            {/* Sorties */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3 sm:space-x-4">
                <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <PlaneIcon className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
                </div>
                <span className="text-sm sm:text-base font-medium text-gray-700">Sorties</span>
              </div>
              <span className="text-2xl sm:text-3xl font-bold text-gray-900">{thisMonth.sorties}</span>
            </div>

            {/* Hours Flown */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3 sm:space-x-4">
                <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <ClockIcon className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                </div>
                <span className="text-sm sm:text-base font-medium text-gray-700">Hours Flown</span>
              </div>
              <span className="text-2xl sm:text-3xl font-bold text-gray-900">{thisMonth.hoursFlown}</span>
            </div>

            {/* Currency Completed */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3 sm:space-x-4">
                <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircleIcon className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
                </div>
                <span className="text-sm sm:text-base font-medium text-gray-700">Currency Completed</span>
              </div>
              <span className="text-2xl sm:text-3xl font-bold text-gray-900">{thisMonth.currencyCompleted}</span>
            </div>
          </div>
        </div>

        {/* Year-to-Date Card */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900">Year-to-Date</h2>
            <span className="text-xs sm:text-sm font-medium text-green-600 bg-green-50 px-3 py-1 rounded-full">
              {yearToDate.year}
            </span>
          </div>

          <div className="space-y-4 sm:space-y-6">
            {/* Sorties */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3 sm:space-x-4">
                <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <PlaneIcon className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
                </div>
                <span className="text-sm sm:text-base font-medium text-gray-700">Sorties</span>
              </div>
              <span className="text-2xl sm:text-3xl font-bold text-gray-900">{yearToDate.sorties}</span>
            </div>

            {/* Hours Flown */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3 sm:space-x-4">
                <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <ClockIcon className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                </div>
                <span className="text-sm sm:text-base font-medium text-gray-700">Hours Flown</span>
              </div>
              <span className="text-2xl sm:text-3xl font-bold text-gray-900">{yearToDate.hoursFlown}</span>
            </div>

            {/* Currency Completed */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3 sm:space-x-4">
                <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircleIcon className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
                </div>
                <span className="text-sm sm:text-base font-medium text-gray-700">Currency Completed</span>
              </div>
              <span className="text-2xl sm:text-3xl font-bold text-gray-900">{yearToDate.currencyCompleted}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Next Three Calendar Events */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 sm:mb-6">
          Next Three Calendar Events
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {upcomingEvents.map((event) => (
            <div
              key={event.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              {event.type === 'sortie' && (
                <>
                  <div className="flex items-start space-x-3 mb-3">
                    <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <PlaneIcon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-1">
                        Sortie
                      </p>
                      <h3 className="text-sm font-semibold text-gray-900 leading-tight">
                        {event.title}
                      </h3>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <MapPinIcon className="w-4 h-4 flex-shrink-0" />
                      <span className="truncate">{event.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <TargetIcon className="w-4 h-4 flex-shrink-0" />
                      <span className="truncate">{event.area}</span>
                    </div>
                  </div>
                </>
              )}

              {event.type === 'timeoff' && (
                <>
                  <div className="flex items-start space-x-3 mb-3">
                    <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <BriefcaseIcon className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-green-600 uppercase tracking-wide mb-1">
                        Time Off
                      </p>
                      <h3 className="text-sm font-semibold text-gray-900 leading-tight">
                        {event.title}
                      </h3>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <CalendarIcon className="w-4 h-4 flex-shrink-0" />
                      <span>Start: {event.startDate}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CalendarDaysIcon className="w-4 h-4 flex-shrink-0" />
                      <span>End: {event.endDate}</span>
                    </div>
                  </div>
                </>
              )}

              {event.type === 'currency' && (
                <>
                  <div className="flex items-start space-x-3 mb-3">
                    <div className="flex-shrink-0 w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                      <TargetIcon className="w-5 h-5 text-orange-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-orange-600 uppercase tracking-wide mb-1">
                        Currency Requirement
                      </p>
                      <h3 className="text-sm font-semibold text-gray-900 leading-tight">
                        {event.title}
                      </h3>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center space-x-2 text-orange-600">
                      <ClockIcon className="w-4 h-4 flex-shrink-0" />
                      <span className="font-medium">Due: {event.dueDate}</span>
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* My Upcoming Currency Requirements */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
            My Upcoming Currency Requirements
          </h2>
          <button className="text-sm font-medium text-blue-600 hover:text-blue-700">
            View All
          </button>
        </div>

        <div className="space-y-3">
          {/* Currency Item 1 - Urgent */}
          <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2">
                  Night Vision Goggle Currency
                </h3>
                <div className="flex items-center space-x-2 text-sm">
                  <ClockIcon className="w-4 h-4 text-orange-500" />
                  <span className="text-gray-600">Due:</span>
                  <span className="font-medium text-orange-600">5 Mar 2025</span>
                  <span className="px-2 py-0.5 bg-orange-100 text-orange-700 rounded-full text-xs font-medium">
                    5 days
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Currency Item 2 */}
          <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2">
                  Instrument Currency Check
                </h3>
                <div className="flex items-center space-x-2 text-sm">
                  <ClockIcon className="w-4 h-4 text-gray-500" />
                  <span className="text-gray-600">Due:</span>
                  <span className="font-medium text-gray-900">18 Mar 2025</span>
                  <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                    18 days
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Currency Item 3 */}
          <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2">
                  Combat Readiness Training
                </h3>
                <div className="flex items-center space-x-2 text-sm">
                  <ClockIcon className="w-4 h-4 text-gray-500" />
                  <span className="text-gray-600">Due:</span>
                  <span className="font-medium text-gray-900">1 Apr 2025</span>
                  <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                    32 days
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Currency Item 4 */}
          <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2">
                  Annual Flight Physical
                </h3>
                <div className="flex items-center space-x-2 text-sm">
                  <ClockIcon className="w-4 h-4 text-gray-500" />
                  <span className="text-gray-600">Due:</span>
                  <span className="font-medium text-gray-900">15 Apr 2025</span>
                  <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                    46 days
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Currency Item 5 */}
          <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2">
                  Emergency Procedures Review
                </h3>
                <div className="flex items-center space-x-2 text-sm">
                  <ClockIcon className="w-4 h-4 text-gray-500" />
                  <span className="text-gray-600">Due:</span>
                  <span className="font-medium text-gray-900">25 Apr 2025</span>
                  <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                    56 days
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* See more button */}
          <button className="w-full py-3 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
            See more
          </button>
        </div>
      </div>

      {/* Need Help Section */}
      <div className="bg-blue-50 rounded-lg border border-blue-200 p-4 sm:p-6">
        <div className="flex items-start space-x-3 sm:space-x-4">
          <div className="flex-shrink-0">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <svg
                className="w-6 h-6 text-blue-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
          </div>
          <div className="flex-1">
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1">
              Need Help?
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              Access guides and resources for flight operations and currency management
            </p>
            <button className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-700">
              View Guides
              <svg
                className="ml-1 w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
