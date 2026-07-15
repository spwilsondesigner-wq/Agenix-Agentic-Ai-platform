import React, { useState, useMemo } from 'react';
import { useDrag } from 'react-dnd';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { Bot, Search, GitBranch, Plus } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';

interface Agent {
  id: string;
  title: string;
  description: string;
  category: string;
  type: 'public' | 'in-house';
  tags?: string[];
}

interface DraggableItemProps {
  type: 'agent' | 'condition';
  title: string;
  description: string;
  icon: React.ReactNode;
  agentType?: 'public' | 'in-house';
  badge?: string;
}

function DraggableItem({ type, title, description, icon, agentType, badge }: DraggableItemProps) {
  const [{ isDragging }, drag] = useDrag({
    type,
    item: { type, title, description, agentType },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  });

  return (
    <div
      ref={drag}
      className={`group cursor-move ${
        isDragging ? 'opacity-50' : 'opacity-100'
      }`}
    >
      <Card className="p-3 border border-[#E5E7EB] hover:border-[#5B5FC7] transition-all duration-200 hover:shadow-sm bg-white">
        <div className="flex items-start gap-2">
          <div className="mt-0.5 flex-shrink-0">
            {icon}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-1">
              <h4 className="text-sm font-medium text-[#374151] leading-tight">{title}</h4>
              {badge && (
                <Badge className="bg-[#FEE2E2] text-[#DC2626] text-xs px-2 flex-shrink-0">
                  {badge}
                </Badge>
              )}
            </div>
            <p className="text-xs text-[#6B7280] line-clamp-2">{description}</p>
          </div>
        </div>
      </Card>
    </div>
  );
}

// Mock agent data
const mockAgents: Agent[] = [
  {
    id: '1',
    title: 'Agent Title',
    description: 'Copy about the task users are being asked to complete. Always be specific and provide context.',
    category: 'Health Care',
    type: 'public',
  },
  {
    id: '2',
    title: 'Agent Title',
    description: 'Copy about the task users are being asked to complete. Always be specific and provide context.',
    category: 'Health Care',
    type: 'in-house',
  },
  {
    id: '3',
    title: 'Agent Title',
    description: 'Copy about the task users are being asked to complete. Always be specific and provide context.',
    category: 'Health Care',
    type: 'public',
  },
  {
    id: '4',
    title: 'Agent Title',
    description: 'Copy about the task users are being asked to complete. Always be specific and provide context.',
    category: 'Health Care',
    type: 'in-house',
  },
  {
    id: '5',
    title: 'Agent Title',
    description: 'Copy about the task users are being asked to complete. Always be specific and provide context.',
    category: 'Finance',
    type: 'public',
  },
];

export function WorkflowSidebar() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [agentBuildType, setAgentBuildType] = useState<'public' | 'in-house'>('public');

  const filteredAgents = useMemo(() => {
    return mockAgents.filter((agent) => {
      const matchesSearch =
        agent.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        agent.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = selectedCategory === 'all' || agent.category === selectedCategory;
      const matchesType = agent.type === agentBuildType;

      return matchesSearch && matchesCategory && matchesType;
    });
  }, [searchQuery, selectedCategory, agentBuildType]);

  const categories = useMemo(() => {
    const cats = new Set(mockAgents.map((agent) => agent.category));
    return Array.from(cats);
  }, []);

  return (
    <div className="w-80 border-r border-[#E5E7EB] bg-white flex flex-col">
      {/* Header Section */}
      <div className="p-4 border-b border-[#E5E7EB]">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-[#374151]">
            <Plus className="w-4 h-4 inline mr-1" />
            Condition
          </h3>
        </div>
        
        {/* Condition Item */}
        <DraggableItem
          type="condition"
          title="Condition"
          description="Add conditional logic to your workflow"
          icon={<GitBranch className="w-4 h-4 text-[#F97316]" />}
        />
      </div>

      {/* Agents List Section */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="p-4 space-y-4 border-b border-[#E5E7EB]">
          <h3 className="text-base font-semibold text-[#374151]">Agents List</h3>
          
          {/* Agent Build Type */}
          <div>
            <div className="text-sm font-medium text-[#374151] mb-2">Agent Build</div>
            <RadioGroup value={agentBuildType} onValueChange={(value) => setAgentBuildType(value as 'public' | 'in-house')}>
              <div className="flex items-center gap-4">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="public" id="public" />
                  <Label htmlFor="public" className="text-sm text-[#374151] cursor-pointer">Public</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="in-house" id="in-house" />
                  <Label htmlFor="in-house" className="text-sm text-[#374151] cursor-pointer">In House</Label>
                </div>
              </div>
            </RadioGroup>
          </div>

          {/* Search Agent */}
          <div>
            <div className="text-sm font-medium text-[#374151] mb-2">Search Agent</div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
              <Input
                placeholder="Search agents..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white border-[#E5E7EB] text-sm"
              />
            </div>
          </div>

          {/* Select Category */}
          <div>
            <div className="text-sm font-medium text-[#374151] mb-2">Select the Category</div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="bg-white border-[#E5E7EB] text-sm">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="text-xs text-[#6B7280] italic">
            Drag to apply on the workspace
          </div>
        </div>

        {/* Agents List */}
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-3">
            {filteredAgents.length > 0 ? (
              filteredAgents.map((agent) => (
                <DraggableItem
                  key={agent.id}
                  type="agent"
                  title={agent.title}
                  description={agent.description}
                  icon={<Bot className="w-4 h-4 text-[#5B5FC7]" />}
                  agentType={agent.type}
                  badge={agent.type === 'in-house' ? 'NOT for' : undefined}
                />
              ))
            ) : (
              <div className="text-center py-8">
                <Bot className="w-12 h-12 text-[#D1D5DB] mx-auto mb-2" />
                <p className="text-sm text-[#6B7280]">No agents found</p>
                <p className="text-xs text-[#9CA3AF] mt-1">
                  Try adjusting your search or filters
                </p>
              </div>
            )}
          </div>
        </ScrollArea>
      </div>

      {/* Create Agent Button */}
      <div className="p-4 border-t border-[#E5E7EB]">
        <Button className="w-full gap-2 bg-[#5B5FC7] hover:bg-[#4A4FB5]">
          <Plus className="w-4 h-4" />
          Create New Agent
        </Button>
      </div>
    </div>
  );
}
