import React, { useState } from 'react';
import {
  MessageSquare,
  FileText,
  BarChart3,
  Shield,
  Users,
  ShoppingCart,
  Headphones,
  TrendingUp,
  ExternalLink,
} from 'lucide-react';

interface Solution {
  id: string;
  name: string;
  description: string;
  updatedDaysAgo: number;
  icon: React.ElementType;
  iconBgColor: string;
  iconColor: string;
}

const mockSolutions: Solution[] = [
  {
    id: '1',
    name: 'Customer Support Automation',
    description: 'Automate inbound customer queries using AI agents trained on your knowledge base.',
    updatedDaysAgo: 3,
    icon: Headphones,
    iconBgColor: 'bg-blue-50',
    iconColor: 'text-blue-600',
  },
  {
    id: '2',
    name: 'Invoice Processing System',
    description: 'Streamline invoice extraction, validation, and approval workflows with intelligent document processing.',
    updatedDaysAgo: 1,
    icon: FileText,
    iconBgColor: 'bg-purple-50',
    iconColor: 'text-purple-600',
  },
  {
    id: '3',
    name: 'Sales Analytics Dashboard',
    description: 'Real-time insights and predictive analytics to optimize sales performance across teams.',
    updatedDaysAgo: 5,
    icon: BarChart3,
    iconBgColor: 'bg-green-50',
    iconColor: 'text-green-600',
  },
  {
    id: '4',
    name: 'Security Compliance Monitor',
    description: 'Continuous monitoring and automated compliance reporting for enterprise security standards.',
    updatedDaysAgo: 2,
    icon: Shield,
    iconBgColor: 'bg-red-50',
    iconColor: 'text-red-600',
  },
  {
    id: '5',
    name: 'Employee Onboarding Workflow',
    description: 'Automated task assignment and progress tracking for seamless new hire integration.',
    updatedDaysAgo: 7,
    icon: Users,
    iconBgColor: 'bg-orange-50',
    iconColor: 'text-orange-600',
  },
  {
    id: '6',
    name: 'E-commerce Order Fulfillment',
    description: 'End-to-end order processing automation from purchase to delivery confirmation.',
    updatedDaysAgo: 4,
    icon: ShoppingCart,
    iconBgColor: 'bg-indigo-50',
    iconColor: 'text-indigo-600',
  },
  {
    id: '7',
    name: 'Lead Qualification Engine',
    description: 'Intelligent lead scoring and routing based on engagement patterns and business criteria.',
    updatedDaysAgo: 6,
    icon: TrendingUp,
    iconBgColor: 'bg-teal-50',
    iconColor: 'text-teal-600',
  },
  {
    id: '8',
    name: 'Customer Feedback Analysis',
    description: 'Aggregate and analyze customer feedback across channels to identify trends and opportunities.',
    updatedDaysAgo: 8,
    icon: MessageSquare,
    iconBgColor: 'bg-pink-50',
    iconColor: 'text-pink-600',
  },
];

function SolutionCard({ solution }: { solution: Solution }) {
  const Icon = solution.icon;

  const handleClick = () => {
    // Opens solution in new tab
    window.open(`/solution/${solution.id}`, '_blank');
  };

  const getUpdatedText = (days: number) => {
    if (days === 0) return 'Updated today';
    if (days === 1) return 'Updated 1 day ago';
    return `Updated ${days} days ago`;
  };

  return (
    <div className="relative p-6 rounded-lg border border-[#E5E7EB] bg-white transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 focus-within:outline-none focus-within:ring-2 focus-within:ring-[#5B5FC7] focus-within:ring-offset-2 flex flex-col">
      {/* Icon - Top Left */}
      <div className={`w-10 h-10 rounded-full ${solution.iconBgColor} flex items-center justify-center mb-4`}>
        <Icon className={`w-5 h-5 ${solution.iconColor}`} aria-hidden="true" />
      </div>

      {/* Date - Top Right */}
      <div className="absolute top-6 right-6">
        <span className="text-xs text-[#6B7280]">
          {getUpdatedText(solution.updatedDaysAgo)}
        </span>
      </div>

      {/* Solution Name */}
      <h3 className="text-base font-semibold text-[#111827] mb-2 pr-20 line-clamp-2">
        {solution.name}
      </h3>

      {/* Description */}
      <p className="text-sm text-[#6B7280] mb-6 line-clamp-2 flex-grow">
        {solution.description}
      </p>

      {/* Open Solution Button - Bottom Right */}
      <div className="flex items-center justify-end mt-auto">
        <button
          onClick={handleClick}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#5B5FC7] rounded-md hover:bg-[#4A4FB5] transition-colors focus:outline-none focus:ring-2 focus:ring-[#5B5FC7] focus:ring-offset-2 min-h-[44px]"
          aria-label={`Open ${solution.name} in new tab`}
        >
          <span>Open Solution</span>
          <ExternalLink className="w-4 h-4" aria-label="Opens in new tab" />
        </button>
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {[...Array(8)].map((_, i) => (
        <div key={i} className="p-6 rounded-lg border border-[#E5E7EB] bg-white">
          <div className="flex items-start justify-between mb-4">
            <div className="w-10 h-10 rounded-full bg-gray-200 animate-pulse" />
            <div className="w-24 h-4 bg-gray-200 rounded animate-pulse" />
          </div>
          <div className="w-3/4 h-5 bg-gray-200 rounded mb-2 animate-pulse" />
          <div className="w-full h-4 bg-gray-200 rounded mb-2 animate-pulse" />
          <div className="w-full h-4 bg-gray-200 rounded mb-6 animate-pulse" />
          <div className="flex justify-end">
            <div className="w-36 h-10 bg-gray-200 rounded animate-pulse" />
          </div>
        </div>
      ))}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="text-center max-w-md">
        <h3 className="text-xl font-semibold text-[#111827] mb-2">
          No solutions available yet
        </h3>
        <p className="text-sm text-[#6B7280] mb-6">
          Enable or create solutions to get started
        </p>
        <button
          onClick={() => {
            // Contact admin action
            console.log('Contact admin');
          }}
          className="inline-flex items-center justify-center px-6 py-2 text-sm font-medium text-[#374151] bg-white border border-[#E5E7EB] rounded-md hover:bg-[#F9FAFB] transition-colors focus:outline-none focus:ring-2 focus:ring-[#5B5FC7] focus:ring-offset-2 min-h-[44px]"
        >
          Contact Admin
        </button>
      </div>
    </div>
  );
}

export function SolutionDesign() {
  const [sortBy, setSortBy] = useState('newest');
  const [isLoading, setIsLoading] = useState(false);

  const sortedSolutions = [...mockSolutions].sort((a, b) => {
    if (sortBy === 'newest') {
      return a.updatedDaysAgo - b.updatedDaysAgo;
    } else if (sortBy === 'oldest') {
      return b.updatedDaysAgo - a.updatedDaysAgo;
    } else if (sortBy === 'name') {
      return a.name.localeCompare(b.name);
    }
    return 0;
  });

  return (
    <div className="h-full overflow-auto bg-[#FAFBFC]">
      <div className="max-w-[1440px] mx-auto px-8 py-8">
        {/* Header Section */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-3xl font-semibold text-[#111827] mb-2">
              Solutions
            </h1>
            <p className="text-base text-[#6B7280]">
              Agent-powered workflows tailored for business needs
            </p>
          </div>

          {/* Sort Control */}
          <div className="flex items-center gap-3">
            <label htmlFor="sort-select" className="text-sm font-medium text-[#374151]">
              Sort by
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-56 px-3 py-2 text-sm bg-white border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#5B5FC7] focus:border-transparent min-h-[44px]"
            >
              <option value="newest">Last updated (Newest first)</option>
              <option value="oldest">Last updated (Oldest first)</option>
              <option value="name">Name (A-Z)</option>
            </select>
          </div>
        </div>

        {/* Content */}
        {isLoading ? (
          <LoadingSkeleton />
        ) : sortedSolutions.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedSolutions.map((solution) => (
              <SolutionCard key={solution.id} solution={solution} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}