import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { 
  Search,
  X,
  SlidersHorizontal,
  Play,
  MoreVertical,
  Plus
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

interface Workflow {
  id: string;
  name: string;
  description: string;
  category: string;
}

interface WorkflowListProps {
  onCreateWorkflow: () => void;
  onEditWorkflow: (id: string) => void;
}

const mockWorkflows: Workflow[] = [
  {
    id: '1',
    name: 'Data Analyst Agent',
    description: 'Analyzes datasets to uncover patterns, trends, and actionable insights. Generates visual reports, dashboards, and...',
    category: 'Data Analysis',
  },
  {
    id: '2',
    name: 'Customer Support Agent',
    description: 'Handles customer queries efficiently through multiple channels. Provides accurate information, resolves issues prom...',
    category: 'Customer Support',
  },
  {
    id: '3',
    name: 'Marketing Assistant',
    description: 'Assists in lead generation, campaign optimization, and market research. Tracks sales performance, identifies growth...',
    category: 'Sales and Marketing',
  },
  {
    id: '4',
    name: 'Sales Assistant',
    description: 'Produces engaging and relevant written, visual, or multimedia content. Supports brand storytelling, SEO optimization...',
    category: 'Sales and Marketing',
  },
  {
    id: '5',
    name: 'Content Creator',
    description: 'Produces engaging and relevant written, visual, or multimedia content. Supports brand storytelling, SEO optimization...',
    category: 'Content generation',
  },
  {
    id: '6',
    name: 'Data Analyst Agent',
    description: 'Analyzes datasets to uncover patterns, trends, and actionable insights. Generates visual reports, dashboards, and...',
    category: 'Data Analysis',
  },
  {
    id: '7',
    name: 'Marketing Assistant',
    description: 'Assists in lead generation, campaign optimization, and market research. Tracks sales performance, identifies growth...',
    category: 'Sales and Marketing',
  },
  {
    id: '8',
    name: 'Customer Support Agent',
    description: 'Handles customer queries efficiently through multiple channels. Provides accurate information, resolves issues prom...',
    category: 'Customer Support',
  },
];

export function WorkflowList({ onCreateWorkflow, onEditWorkflow }: WorkflowListProps) {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="h-full overflow-auto bg-[#FAFBFC]">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-xl font-semibold text-[#374151] mb-1">Recent Products</h2>
          <p className="text-sm text-[#6B7280]">Pick up where you left off or start something new</p>
        </div>

        {/* Workflow list section */}
        <div>
          <h3 className="text-lg font-semibold text-[#374151] mb-4">Workflow list</h3>
          
          {/* Search and Actions */}
          <div className="flex items-center gap-3 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
              <Input
                placeholder="Search by Name"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-10 bg-white border-[#E5E7EB]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2"
                >
                  <X className="w-4 h-4 text-[#9CA3AF]" />
                </button>
              )}
            </div>
            <Button variant="outline" className="gap-2 border-[#E5E7EB]">
              <SlidersHorizontal className="w-4 h-4" />
              Filter
            </Button>
            <Button 
              className="gap-2 bg-[#5B5FC7] hover:bg-[#4A4FB5]"
              onClick={onCreateWorkflow}
            >
              <Plus className="w-4 h-4" />
              Create workflow
            </Button>
          </div>

          {/* Workflow Table */}
          <Card className="bg-white overflow-hidden">
            <table className="w-full">
              <thead className="bg-[#F9FAFB]">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-[#374151]">Workflow Name</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-[#374151]">Description</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-[#374151]">Category</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-[#374151]">Action</th>
                </tr>
              </thead>
              <tbody>
                {mockWorkflows
                  .filter((workflow) =>
                    workflow.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    workflow.description.toLowerCase().includes(searchQuery.toLowerCase())
                  )
                  .map((workflow, index) => (
                    <tr key={workflow.id} className="border-t border-[#E5E7EB]">
                      <td className="py-3 px-4 text-sm text-[#374151]">{workflow.name}</td>
                      <td className="py-3 px-4 text-sm text-[#6B7280] max-w-md">{workflow.description}</td>
                      <td className="py-3 px-4 text-sm text-[#374151]">{workflow.category}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="gap-1 border-[#E5E7EB]"
                            onClick={() => onEditWorkflow(workflow.id)}
                          >
                            <Play className="w-3 h-3" />
                            Run
                          </Button>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => onEditWorkflow(workflow.id)}>
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem>Duplicate</DropdownMenuItem>
                              <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </Card>
        </div>
      </div>
    </div>
  );
}
