import React, { useState } from 'react';
import { 
  Bot, 
  Map,
  Search, 
  SlidersHorizontal,
  MoreVertical,
  Edit2,
  List,
  Plus,
  Share2,
  MessageSquare,
  Eye,
  Trash2,
  Ban,
  Filter,
  Play
} from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { CreateAgent } from './CreateAgent';
import { AgentPreview } from './AgentPreview';
import { AgentPreviewModern } from './AgentPreviewModern';
import { AgentExecution } from './AgentExecution';
import { AgentDetails } from './AgentDetails';

interface Agent {
  id: string;
  name: string;
  description: string;
  organization: string;
  runs: number;
  uploadDocuments?: boolean;
  enableChat?: boolean;
  provider?: string;
  llm?: string;
}

const mockAgents: Agent[] = [
  {
    id: '1',
    name: 'Customer Service Agent',
    description: 'Handles customer inquiries with document analysis and chat support',
    organization: 'Public',
    runs: 197,
    uploadDocuments: true,
    enableChat: true,
    provider: 'OpenAI',
    llm: 'GPT-4',
  },
  {
    id: '2',
    name: 'Document Analyzer',
    description: 'Analyzes documents without chat - upload files and run',
    organization: 'Public',
    runs: 154,
    uploadDocuments: true,
    enableChat: false,
    provider: 'Anthropic',
    llm: 'Claude 3',
  },
  {
    id: '3',
    name: 'Research Assistant',
    description: 'Chat-based research agent without file upload',
    organization: 'Altos',
    runs: 98,
    uploadDocuments: false,
    enableChat: true,
    provider: 'OpenAI',
    llm: 'GPT-4 Turbo',
  },
  {
    id: '4',
    name: 'Simple Task Agent',
    description: 'Basic agent with minimal configuration',
    organization: 'SPW Ad Agency',
    runs: 77,
    uploadDocuments: false,
    enableChat: false,
    provider: 'Google',
    llm: 'Gemini Pro',
  },
  {
    id: '5',
    name: 'Content Generator',
    description: 'Creates content based on uploaded files and questions',
    organization: 'Infinite',
    runs: 45,
    uploadDocuments: true,
    enableChat: true,
    provider: 'OpenAI',
    llm: 'GPT-4',
  },
];

export function Agents() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'single' | 'multi'>('single');
  const [currentView, setCurrentView] = useState<'list' | 'create' | 'preview' | 'execution' | 'details'>('list');
  const [savedAgentData, setSavedAgentData] = useState<any>(null);
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);

  const filteredAgents = mockAgents.filter(agent =>
    agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    agent.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    agent.organization.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSaveAgent = (agentData: any) => {
    console.log('Saving agent:', agentData);
    setSavedAgentData(agentData);
    setCurrentView('preview');
  };

  const handleCreateNew = () => {
    setSavedAgentData(null);
    setCurrentView('create');
  };

  const handleRequestApproval = () => {
    console.log('Requesting approval for agent:', savedAgentData);
    // Add approval logic here
    alert('Agent submitted for approval!');
    setCurrentView('list');
  };

  const handleRunAgent = (agent: Agent) => {
    setSelectedAgent(agent);
    setCurrentView('execution');
  };

  const handleViewDetails = (agent: Agent) => {
    setSelectedAgent(agent);
    setCurrentView('details');
  };

  if (currentView === 'create') {
    return (
      <CreateAgent
        onCancel={() => setCurrentView('list')}
        onSave={handleSaveAgent}
      />
    );
  }

  if (currentView === 'preview' && savedAgentData) {
    return (
      <AgentPreviewModern
        agentData={savedAgentData}
        onCreateNew={handleCreateNew}
        onRequestApproval={handleRequestApproval}
        onEdit={() => setCurrentView('create')}
      />
    );
  }

  if (currentView === 'execution' && selectedAgent) {
    return (
      <AgentExecution
        agent={selectedAgent}
        onBack={() => setCurrentView('list')}
      />
    );
  }

  if (currentView === 'details' && selectedAgent) {
    return (
      <AgentDetails
        onBack={() => setCurrentView('list')}
      />
    );
  }

  return (
    <div className="h-full overflow-auto bg-[#FAFBFC]">
      <div className="max-w-[1440px] mx-auto px-8 py-8">
        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Create New Agent */}
          <button
            onClick={() => setCurrentView('create')}
            className="p-6 bg-white border border-[#E5E7EB] rounded-lg hover:shadow-md transition-all duration-200 text-left focus:outline-none focus:ring-2 focus:ring-[#5B5FC7] focus:ring-offset-2"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-[#F3F4F6] rounded-lg flex items-center justify-center mb-4">
                <Bot className="w-6 h-6 text-[#374151]" />
              </div>
              <h3 className="text-base font-semibold text-[#111827] mb-2">
                Create New Agent
              </h3>
              <p className="text-sm text-[#6B7280]">
                Click here to create new agent apart from the list you are seeing below
              </p>
            </div>
          </button>

          {/* Preview Screen */}
          <button
            onClick={() => {
              // Create a mock agent data for preview demonstration
              const mockAgentData = {
                editMode: 'automatic' as const,
                agentType: 'single' as const,
                agentTitle: 'Sample Agent',
                category: 'customer-service',
                functionDesc: 'This is a sample agent for demonstration purposes',
                provider: 'openai',
                llm: 'gpt-4',
                toolMode: 'local' as const,
                enableChat: 'yes' as const,
                uploadDocuments: true,
                dataSources: ['Sample Link 1', 'Sample Link 2', 'Document.pdf']
              };
              setSavedAgentData(mockAgentData);
              setCurrentView('preview');
            }}
            className="p-6 bg-white border border-[#E5E7EB] rounded-lg hover:shadow-md transition-all duration-200 text-left focus:outline-none focus:ring-2 focus:ring-[#5B5FC7] focus:ring-offset-2"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-[#F3F4F6] rounded-lg flex items-center justify-center mb-4">
                <Eye className="w-6 h-6 text-[#374151]" />
              </div>
              <h3 className="text-base font-semibold text-[#111827] mb-2">
                Preview Screen
              </h3>
              <p className="text-sm text-[#6B7280]">
                Click here to preview and test your created agents
              </p>
            </div>
          </button>
        </div>

        {/* Agent List Section */}
        <div className="bg-white border border-[#E5E7EB] rounded-lg">
          {/* Header */}
          <div className="px-6 py-4 border-b border-[#E5E7EB]">
            <h2 className="text-lg font-semibold text-[#111827]">Agent List</h2>
          </div>

          {/* Tabs and Controls */}
          <div className="px-6 py-4 border-b border-[#E5E7EB]">
            <div className="flex items-center justify-between mb-4">
              {/* Tabs */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab('single')}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-[#5B5FC7] focus:ring-offset-2 ${
                    activeTab === 'single'
                      ? 'bg-[#F3F4F6] text-[#111827]'
                      : 'text-[#6B7280] hover:text-[#111827] hover:bg-[#F9FAFB]'
                  }`}
                >
                  Single Agent
                </button>
                <button
                  onClick={() => setActiveTab('multi')}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-[#5B5FC7] focus:ring-offset-2 ${
                    activeTab === 'multi'
                      ? 'bg-[#F3F4F6] text-[#111827]'
                      : 'text-[#6B7280] hover:text-[#111827] hover:bg-[#F9FAFB]'
                  }`}
                >
                  Multi Agents
                </button>
              </div>

              {/* Search and Filter */}
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
                  <input
                    type="text"
                    placeholder="Search by Name"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 pr-4 py-2 text-sm border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#5B5FC7] focus:border-transparent min-w-[280px]"
                  />
                </div>
                <button
                  onClick={() => console.log('Open filter')}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#374151] bg-white border border-[#E5E7EB] rounded-md hover:bg-[#F9FAFB] transition-colors focus:outline-none focus:ring-2 focus:ring-[#5B5FC7] focus:ring-offset-2"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Filter
                </button>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#F9FAFB]">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-[#374151]">
                    Agent Name
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-[#374151]">
                    Description
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-[#374151]">
                    Category
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-[#374151]">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredAgents.map((agent) => (
                  <tr key={agent.id} className="border-t border-[#E5E7EB]">
                    <td className="py-3 px-4 text-sm text-[#374151]">{agent.name}</td>
                    <td className="py-3 px-4 text-sm text-[#6B7280] max-w-md">{agent.description}</td>
                    <td className="py-3 px-4 text-sm text-[#374151]">{agent.organization}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" className="gap-1 border-[#E5E7EB]" onClick={() => handleRunAgent(agent)}>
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
                            <DropdownMenuItem onClick={() => handleViewDetails(agent)}>
                              <Eye className="w-4 h-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit2 className="w-4 h-4 mr-2" />
                              Edit agent
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600">
                              <Trash2 className="w-4 h-4 mr-2" />
                              Delete agent
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Ban className="w-4 h-4 mr-2" />
                              Deactivate
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}