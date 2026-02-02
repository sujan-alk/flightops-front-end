'use client';

import { useState } from 'react';
import { TrendingUpIcon, ClockIcon, PlaneIcon, TargetIcon, CheckCircleIcon } from 'lucide-react';

export default function AnalyticsPage() {
  const [selectedTab, setSelectedTab] = useState<'hours' | 'sorties' | 'currency'>('hours');

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">My Stats</h1>
        <p className="mt-1 text-sm text-gray-600">
          Compare your performance this month versus last year, and track trends over time
        </p>
      </div>

      {/* Key Performance Metrics */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
            Key Performance Metrics
          </h2>
          <span className="text-sm text-gray-600">June 2025 vs June 2024</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Hours Flown */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <ClockIcon className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-sm font-medium text-gray-700">Hours Flown</span>
            </div>

            <div className="mb-4">
              <div className="flex items-baseline space-x-1">
                <span className="text-4xl font-bold text-gray-900">65</span>
                <span className="text-sm text-gray-600">hrs</span>
              </div>
              <p className="text-xs text-gray-600 mt-1">Current (June 2025)</p>
            </div>

            <div className="flex items-center justify-between text-sm">
              <div>
                <span className="text-gray-600">Last Year: </span>
                <span className="font-medium text-gray-900">60hrs</span>
              </div>
              <div className="flex items-center text-green-600 font-medium">
                <TrendingUpIcon className="w-4 h-4 mr-1" />
                +8.3%
              </div>
            </div>
          </div>

          {/* Sorties Outstanding */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <PlaneIcon className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-sm font-medium text-gray-700">Sorties Outstanding</span>
            </div>

            <div className="mb-4">
              <div className="flex items-baseline space-x-1">
                <span className="text-4xl font-bold text-gray-900">13</span>
              </div>
              <p className="text-xs text-gray-600 mt-1">Current (June 2025)</p>
            </div>

            <div className="flex items-center justify-between text-sm">
              <div>
                <span className="text-gray-600">Last Year: </span>
                <span className="font-medium text-gray-900">12</span>
              </div>
              <div className="flex items-center text-green-600 font-medium">
                <TrendingUpIcon className="w-4 h-4 mr-1" />
                +8.3%
              </div>
            </div>
          </div>

          {/* Currency Due (30 Days) */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                <TargetIcon className="w-5 h-5 text-orange-600" />
              </div>
              <span className="text-sm font-medium text-gray-700">Currency Due (30 Days)</span>
            </div>

            <div className="mb-4">
              <div className="flex items-baseline space-x-1">
                <span className="text-4xl font-bold text-gray-900">5</span>
              </div>
              <p className="text-xs text-gray-600 mt-1">Current (June 2025)</p>
            </div>

            <div className="flex items-center justify-between text-sm">
              <div>
                <span className="text-gray-600">Last Year: </span>
                <span className="font-medium text-gray-900">4</span>
              </div>
              <div className="flex items-center text-green-600 font-medium">
                <TrendingUpIcon className="w-4 h-4 mr-1" />
                +25.0%
              </div>
            </div>
          </div>

          {/* Currency Completion Rate */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircleIcon className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-sm font-medium text-gray-700">Currency Completion Rate</span>
            </div>

            <div className="mb-4">
              <div className="flex items-baseline space-x-1">
                <span className="text-4xl font-bold text-gray-900">94</span>
                <span className="text-sm text-gray-600">%</span>
              </div>
              <p className="text-xs text-gray-600 mt-1">Current (June 2025)</p>
            </div>

            <div className="flex items-center justify-between text-sm">
              <div>
                <span className="text-gray-600">Last Year: </span>
                <span className="font-medium text-gray-900">88%</span>
              </div>
              <div className="flex items-center text-green-600 font-medium">
                <TrendingUpIcon className="w-4 h-4 mr-1" />
                +6.8%
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Trends */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
        <div className="mb-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1">
            Performance Trends
          </h2>
          <p className="text-sm text-gray-600">Compare your metrics across multiple years</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-2 mb-6 border-b border-gray-200">
          <button
            onClick={() => setSelectedTab('hours')}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              selectedTab === 'hours'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Hours Flown
          </button>
          <button
            onClick={() => setSelectedTab('sorties')}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              selectedTab === 'sorties'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Sorties
          </button>
          <button
            onClick={() => setSelectedTab('currency')}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              selectedTab === 'currency'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Currency Requirements
          </button>
        </div>

        {/* Chart Legend */}
        <div className="flex flex-wrap items-center gap-4 mb-6 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-0.5 bg-blue-600"></div>
            <span className="text-gray-700">2025 (Current)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-0.5 bg-orange-500"></div>
            <span className="text-gray-700">2024</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-0.5 bg-green-500"></div>
            <span className="text-gray-700">2023</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-0.5 bg-gray-400"></div>
            <span className="text-gray-700">2022</span>
          </div>
        </div>

        {/* Chart Placeholder */}
        <div className="relative h-80 bg-gray-50 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUpIcon className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-sm text-gray-600">Chart visualization would appear here</p>
            <p className="text-xs text-gray-500 mt-1">
              Integration with charting library (e.g., Chart.js, Recharts) required
            </p>
          </div>

          {/* X-axis labels */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-between px-8 text-xs text-gray-600">
            <span>Jan</span>
            <span>Feb</span>
            <span>Mar</span>
            <span>Apr</span>
            <span>May</span>
            <span>Jun</span>
            <span>Jul</span>
            <span>Aug</span>
            <span>Sep</span>
            <span>Oct</span>
            <span>Nov</span>
            <span>Dec</span>
          </div>
        </div>

        <p className="text-xs text-gray-600 mt-4">
          * 2025 data is displayed up to the current month (June 2025). Historical years show complete annual data.
        </p>
      </div>

      {/* Strong Performance Card */}
      <div className="bg-blue-50 rounded-lg border border-blue-200 p-4 sm:p-6">
        <div className="flex items-start space-x-3 sm:space-x-4">
          <div className="flex-shrink-0">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <TrendingUpIcon className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <div className="flex-1">
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1">
              Strong Performance This Year
            </h3>
            <p className="text-sm text-gray-700 mb-3">
              You're showing improvement across most metrics compared to last year. Keep up the excellent work maintaining your currency requirements and flight hours.
            </p>
            <button className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-700">
              View Detailed Analysis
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
