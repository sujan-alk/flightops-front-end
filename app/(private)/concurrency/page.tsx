'use client';

import { useState } from 'react';
import { CalendarIcon, ClockIcon } from 'lucide-react';

// Currency Requirement type
interface CurrencyRequirement {
  id: number;
  title: string;
  description: string;
  scheduled?: string;
  dueDate: string;
  daysRemaining: number;
  status: 'urgent' | 'upcoming' | 'scheduled';
}

// Mock data
const currencyRequirements: CurrencyRequirement[] = [
  {
    id: 1,
    title: 'Night Vision Goggle Currency',
    description: 'Required NVG flight time and procedures review',
    scheduled: '2 Mar 2025',
    dueDate: '5 Mar 2025',
    daysRemaining: 5,
    status: 'urgent',
  },
  {
    id: 2,
    title: 'Instrument Currency Check',
    description: 'Instrument approach and navigation procedures',
    scheduled: '15 Mar 2025',
    dueDate: '18 Mar 2025',
    daysRemaining: 18,
    status: 'scheduled',
  },
  {
    id: 3,
    title: 'Combat Readiness Training',
    description: 'Annual combat readiness evaluation',
    scheduled: '28 Mar 2025',
    dueDate: '1 Apr 2025',
    daysRemaining: 32,
    status: 'scheduled',
  },
  {
    id: 4,
    title: 'Annual Flight Physical',
    description: 'Medical examination and certification',
    dueDate: '15 Apr 2025',
    daysRemaining: 46,
    status: 'upcoming',
  },
  {
    id: 5,
    title: 'Emergency Procedures Review',
    description: 'Quarterly emergency procedures and protocols',
    dueDate: '25 Apr 2025',
    daysRemaining: 56,
    status: 'upcoming',
  },
  {
    id: 6,
    title: 'Low Altitude Training',
    description: 'Low-level navigation and tactical training',
    dueDate: '30 Apr 2025',
    daysRemaining: 61,
    status: 'upcoming',
  },
];

export default function ConcurrencyPage() {
  const [viewMode, setViewMode] = useState<'list' | 'cards'>('list');

  const getStatusColor = (status: string) => {
    if (status === 'urgent') return 'text-orange-600';
    return 'text-gray-900';
  };

  const getDaysColor = (daysRemaining: number) => {
    if (daysRemaining <= 7) return 'bg-orange-100 text-orange-700';
    if (daysRemaining <= 30) return 'bg-yellow-100 text-yellow-700';
    return 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Page Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              My Currency Requirements
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Track and schedule your training requirements
            </p>
          </div>

          {/* View Toggle */}
          <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('list')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'list'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              <div className="flex items-center space-x-2">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
                <span>List</span>
              </div>
            </button>
            <button
              onClick={() => setViewMode('cards')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'cards'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              <div className="flex items-center space-x-2">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                  />
                </svg>
                <span>Cards</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* All Requirements Section */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 sm:mb-6">
          All Requirements
        </h2>

        {/* List View */}
        {viewMode === 'list' && (
          <div className="space-y-3">
            {currencyRequirements.map((requirement) => (
              <div
                key={requirement.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  {/* Left Section - Icon and Details */}
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <svg
                          className="w-5 h-5 text-blue-600"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-1">
                        {requirement.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">
                        {requirement.description}
                      </p>
                    </div>
                  </div>

                  {/* Right Section - Dates and Actions */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                    {/* Scheduled Date (if exists) */}
                    {requirement.scheduled && (
                      <div className="flex items-center space-x-2 text-sm">
                        <CalendarIcon className="w-4 h-4 text-green-600" />
                        <span className="text-gray-600">Scheduled:</span>
                        <span className="font-medium text-green-600">
                          {requirement.scheduled}
                        </span>
                      </div>
                    )}

                    {/* Due Date */}
                    <div className="flex items-center space-x-2 text-sm">
                      <ClockIcon
                        className={`w-4 h-4 ${
                          requirement.status === 'urgent'
                            ? 'text-orange-500'
                            : 'text-gray-500'
                        }`}
                      />
                      <span className="text-gray-600">Due:</span>
                      <span
                        className={`font-medium ${getStatusColor(
                          requirement.status
                        )}`}
                      >
                        {requirement.dueDate}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${getDaysColor(
                          requirement.daysRemaining
                        )}`}
                      >
                        {requirement.daysRemaining} days
                      </span>
                    </div>

                    {/* Action Button */}
                    {requirement.scheduled ? (
                      <button className="px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 hover:border-gray-400 hover:bg-gray-50 rounded-lg transition-colors whitespace-nowrap">
                        View Details
                      </button>
                    ) : (
                      <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap">
                        Schedule
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Cards View */}
        {viewMode === 'cards' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {currencyRequirements.map((requirement) => (
              <div
                key={requirement.id}
                className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                {/* Icon */}
                <div className="flex justify-center mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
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
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                </div>

                {/* Title and Description */}
                <h3 className="text-base font-semibold text-gray-900 text-center mb-2">
                  {requirement.title}
                </h3>
                <p className="text-sm text-gray-600 text-center mb-4">
                  {requirement.description}
                </p>

                {/* Due Date */}
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <ClockIcon className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">Due:</span>
                  <span className="text-sm font-medium text-gray-900">
                    {requirement.dueDate}
                  </span>
                </div>

                {/* Days Remaining Badge */}
                <div className="flex justify-center mb-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${getDaysColor(
                      requirement.daysRemaining
                    )}`}
                  >
                    {requirement.daysRemaining} days
                  </span>
                </div>

                {/* Action Button */}
                <button className="w-full py-2.5 px-4 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
                  {requirement.scheduled ? 'View Details' : 'Schedule Training'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
