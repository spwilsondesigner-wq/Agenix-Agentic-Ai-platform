import React, { useState } from 'react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Checkbox } from '../ui/checkbox';
import { Switch } from '../ui/switch';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import { 
  Building2, 
  Users, 
  Bot,
  Search,
  X,
  SlidersHorizontal,
  Play,
  MoreVertical,
  TrendingUp,
  TrendingDown,
  Pencil,
  Eye,
  Mail,
  UserPlus,
  Trash2,
  Filter,
  Plus
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { 
  PieChart, 
  Pie, 
  Cell, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import { AgentExecution } from './AgentExecution';

// Mock data for Platform Usage
const platformUsageData = [
  { name: 'Altos', value: 52, color: '#C4B5FD' },
  { name: 'Mazda Tech', value: 22, color: '#F9A8D4' },
  { name: 'Zyter', value: 13, color: '#A5F3FC' },
  { name: 'Other', value: 11, color: '#A7F3D0' },
];

// Mock data for Users chart
const usersData = [
  { month: 'Jan', users: 15000 },
  { month: 'Feb', users: 18000 },
  { month: 'Mar', users: 16000 },
  { month: 'Apr', users: 22000 },
  { month: 'May', users: 25000 },
  { month: 'Jun', users: 28000 },
  { month: 'Jul', users: 24000 },
];

// Mock data for Frequently used Agents
const agentsUsageData = [
  { month: 'Jan', inHouse: 25000, public: 20000 },
  { month: 'Feb', inHouse: 32000, public: 28000 },
  { month: 'Mar', inHouse: 28000, public: 25000 },
  { month: 'Apr', inHouse: 35000, public: 30000 },
  { month: 'May', inHouse: 38000, public: 32000 },
  { month: 'Jun', inHouse: 42000, public: 35000 },
  { month: 'Jul', inHouse: 38000, public: 30000 },
];

// Mock data for Organizations
const organizationsData = [
  {
    id: '1',
    name: 'Infinity',
    businessContact: {
      name: 'Alice Smith',
      handle: '@alicesmith',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop'
    },
    phoneNumber: '+1 99999 99999',
    emailId: 'alicesmith@organisation.com',
    status: true
  },
  {
    id: '2',
    name: 'HTS Hospitals',
    businessContact: {
      name: 'Bob Johnson',
      handle: '@bobjohnson',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop'
    },
    phoneNumber: '+1 99999 99999',
    emailId: 'bobjohnson@organisation.com',
    status: true
  },
  {
    id: '3',
    name: 'Kauveri corp',
    businessContact: {
      name: 'Clara Garcia',
      handle: '@claragarcia',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop'
    },
    phoneNumber: '+1 99999 99999',
    emailId: 'claragarcia@organisation.com',
    status: true
  },
  {
    id: '4',
    name: 'ABC org',
    businessContact: {
      name: 'David Brown',
      handle: '@davidbrown',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop'
    },
    phoneNumber: '+1 99999 99999',
    emailId: 'davidbrown@organisation.com',
    status: true
  },
  {
    id: '5',
    name: 'DEF org',
    businessContact: {
      name: 'Emma Lee',
      handle: '@emmalee',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop'
    },
    phoneNumber: '+1 99999 99999',
    emailId: 'emmalee@organisation.com',
    status: true
  },
  {
    id: '6',
    name: 'HIJ pvt ltd',
    businessContact: {
      name: 'Frank Wong',
      handle: '@frankwong',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop'
    },
    phoneNumber: '+1 99999 99999',
    emailId: 'frankwong@organisation.com',
    status: true
  },
  {
    id: '7',
    name: 'Another organisation',
    businessContact: {
      name: 'Grace Taylor',
      handle: '@gracetaylor',
      avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop'
    },
    phoneNumber: '+1 99999 99999',
    emailId: 'gracetaylor@organisation.com',
    status: true
  },
  {
    id: '8',
    name: 'Another organisation',
    businessContact: {
      name: 'Isabella Clark',
      handle: '@isabellaclark',
      avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150&h=150&fit=crop'
    },
    phoneNumber: '+1 99999 99999',
    emailId: 'isabellaclark@organisation.com',
    status: true
  }
];

// Mock data for Agent List
const agentListData = [
  {
    id: 1,
    name: 'Customer Support Bot',
    description: 'Handles customer inquiries and provides automated support responses',
    category: 'Public'
  },
  {
    id: 2,
    name: 'Data Analysis Agent',
    description: 'Analyzes data patterns and generates insights for decision making',
    category: 'In-House'
  },
  {
    id: 3,
    name: 'Content Generator',
    description: 'Creates marketing content and social media posts automatically',
    category: 'Public'
  },
  {
    id: 4,
    name: 'Code Review Assistant',
    description: 'Reviews code for best practices and potential bugs',
    category: 'In-House'
  },
  {
    id: 5,
    name: 'Email Automation',
    description: 'Automates email responses and follow-ups based on context',
    category: 'Public'
  },
  {
    id: 6,
    name: 'Research Assistant',
    description: 'Conducts research and summarizes findings from multiple sources',
    category: 'In-House'
  },
  {
    id: 7,
    name: 'Translation Agent',
    description: 'Translates content between multiple languages accurately',
    category: 'Public'
  },
  {
    id: 8,
    name: 'Task Scheduler',
    description: 'Manages and schedules tasks based on priorities and deadlines',
    category: 'In-House'
  },
];

export function Dashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedOrgs, setSelectedOrgs] = useState<string[]>([]);
  const [showExecution, setShowExecution] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState<any>(null);
  const totalPages = 4;

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedOrgs(organizationsData.map(org => org.id));
    } else {
      setSelectedOrgs([]);
    }
  };

  const handleSelectOrg = (orgId: string, checked: boolean) => {
    if (checked) {
      setSelectedOrgs([...selectedOrgs, orgId]);
    } else {
      setSelectedOrgs(selectedOrgs.filter(id => id !== orgId));
    }
  };

  const allSelected = organizationsData.length > 0 && selectedOrgs.length === organizationsData.length;

  const handleRunAgent = (agent: any) => {
    setSelectedAgent({
      id: agent.id.toString(),
      name: agent.name,
      description: agent.description,
      organization: agent.category,
      runs: Math.floor(Math.random() * 200) + 50,
      uploadDocuments: true,
      enableChat: true,
      provider: 'OpenAI',
      llm: 'GPT-4'
    });
    setShowExecution(true);
  };

  if (showExecution && selectedAgent) {
    return (
      <AgentExecution
        agent={selectedAgent}
        onBack={() => setShowExecution(false)}
      />
    );
  }

  return (
    <div className="h-full overflow-auto bg-[#FAFBFC]">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl">Key Metrics</h1>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-5 bg-gradient-to-br from-[#DDD6FE] to-[#C4B5FD] text-[#5B21B6] shadow-sm">
            <div className="space-y-2">
              <div className="text-sm text-[#5B21B6]/70 uppercase tracking-wide">Organizations</div>
              <div className="flex items-center justify-between">
                <div className="text-3xl font-semibold">0071</div>
                <div className="w-10 h-10 bg-white/50 backdrop-blur-sm rounded-lg flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-[#5B21B6]" />
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-5 bg-gradient-to-br from-[#FBCFE8] to-[#F9A8D4] text-[#9F1239] shadow-sm">
            <div className="space-y-2">
              <div className="text-sm text-[#9F1239]/70 uppercase tracking-wide">Users</div>
              <div className="flex items-center justify-between">
                <div className="text-3xl font-semibold">0376</div>
                <div className="w-10 h-10 bg-white/50 backdrop-blur-sm rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-[#9F1239]" />
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-5 bg-gradient-to-br from-[#CFFAFE] to-[#A5F3FC] text-[#0E7490] shadow-sm">
            <div className="space-y-2">
              <div className="text-sm text-[#0E7490]/70 uppercase tracking-wide">Agents</div>
              <div className="flex items-center justify-between">
                <div className="text-3xl font-semibold">1245</div>
                <div className="w-10 h-10 bg-white/50 backdrop-blur-sm rounded-lg flex items-center justify-center">
                  <Bot className="w-5 h-5 text-[#0E7490]" />
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-5 bg-gradient-to-br from-[#D1FAE5] to-[#A7F3D0] text-[#065F46] shadow-sm">
            <div className="space-y-2">
              <div className="text-sm text-[#065F46]/70 uppercase tracking-wide">Public Agents</div>
              <div className="flex items-center justify-between">
                <div className="text-3xl font-semibold">0645</div>
                <div className="w-10 h-10 bg-white/50 backdrop-blur-sm rounded-lg flex items-center justify-center">
                  <Bot className="w-5 h-5 text-[#065F46]" />
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Platform Usage */}
          <Card className="p-5 bg-white">
            <h3 className="text-base font-semibold mb-4">Platform Usage</h3>
            <div className="flex items-center gap-6">
              <div className="w-40 h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={platformUsageData}
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={70}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {platformUsageData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex-1 space-y-2">
                {platformUsageData.map((item, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-[#374151]">{item.name}</span>
                    </div>
                    <span className="font-medium">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Users Chart */}
          <Card className="p-5 bg-white shadow-sm">
            <div className="mb-4">
              <h3 className="text-base font-semibold">Users</h3>
              <div className="flex gap-4 mt-2 text-xs text-[#6B7280]">
                <button className="hover:text-[#374151]">Agents</button>
                <button className="font-medium text-[#A78BFA] border-b-2 border-[#A78BFA] pb-1">This year</button>
                <button className="hover:text-[#374151]">Last year</button>
              </div>
            </div>
            <div className="h-40">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={usersData}>
                  <defs>
                    <linearGradient id="userLineGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#A78BFA" />
                      <stop offset="50%" stopColor="#F9A8D4" />
                      <stop offset="100%" stopColor="#7DD3FC" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                  <XAxis 
                    dataKey="month" 
                    tick={{ fontSize: 11, fill: '#9CA3AF' }}
                    axisLine={false}
                  />
                  <YAxis 
                    tick={{ fontSize: 11, fill: '#9CA3AF' }}
                    axisLine={false}
                    tickFormatter={(value) => `${value / 1000}k`}
                  />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="users" 
                    stroke="url(#userLineGradient)" 
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Frequently used Agents */}
          <Card className="p-5 bg-white shadow-sm">
            <h3 className="text-base font-semibold mb-4">Frequently used Agents in House and Public</h3>
            <div className="h-40">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={agentsUsageData}>
                  <defs>
                    <linearGradient id="inHouseGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#C4B5FD" />
                      <stop offset="100%" stopColor="#A78BFA" />
                    </linearGradient>
                    <linearGradient id="publicGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FBCFE8" />
                      <stop offset="100%" stopColor="#F9A8D4" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
                  <XAxis 
                    dataKey="month" 
                    tick={{ fontSize: 11, fill: '#9CA3AF' }}
                    axisLine={false}
                  />
                  <YAxis 
                    tick={{ fontSize: 11, fill: '#9CA3AF' }}
                    axisLine={false}
                    tickFormatter={(value) => `${value / 1000}k`}
                  />
                  <Tooltip />
                  <Bar dataKey="inHouse" fill="url(#inHouseGradient)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="public" fill="url(#publicGradient)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Agent List Section */}
        <Card className="bg-white">
          <div className="p-5 border-b">
            <Tabs defaultValue="agents" className="w-full">
              <TabsList className="bg-transparent border-b-0 h-auto p-0">
                <TabsTrigger 
                  value="organizations" 
                  className="data-[state=active]:border-b-2 data-[state=active]:border-[#A78BFA] rounded-none bg-transparent"
                >
                  Organizations
                </TabsTrigger>
                <TabsTrigger 
                  value="agents"
                  className="data-[state=active]:border-b-2 data-[state=active]:border-[#A78BFA] rounded-none bg-transparent"
                >
                  Agent list
                </TabsTrigger>
              </TabsList>

              <TabsContent value="agents" className="mt-4">
                {/* Search and Filter */}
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
                  <Button className="gap-2 bg-gradient-to-r from-[#A78BFA] to-[#C4B5FD] hover:from-[#8B5CF6] hover:to-[#A78BFA] text-white shadow-sm">
                    + Create Agent
                  </Button>
                </div>

                {/* Agent Table */}
                <div className="border border-[#E5E7EB] rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-[#F9FAFB]">
                      <tr>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-[#374151]">Agent Name</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-[#374151]">Description</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-[#374151]">Category</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-[#374151]">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {agentListData.map((agent, index) => (
                        <tr key={index} className="border-t border-[#E5E7EB]">
                          <td className="py-3 px-4 text-sm text-[#374151]">{agent.name}</td>
                          <td className="py-3 px-4 text-sm text-[#6B7280] max-w-md">{agent.description}</td>
                          <td className="py-3 px-4 text-sm text-[#374151]">{agent.category}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <Button 
                                variant="outline" 
                                size="sm" 
                                className="gap-1 border-[#E5E7EB]"
                                onClick={() => handleRunAgent(agent)}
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
                                  <DropdownMenuItem>Edit</DropdownMenuItem>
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
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-center gap-2 mt-4">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="text-[#A78BFA] hover:text-[#8B5CF6]"
                  >
                    Previous
                  </Button>
                  {[1, 2, 3, 4].map((page) => (
                    <Button
                      key={page}
                      variant={currentPage === page ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setCurrentPage(page)}
                      className={currentPage === page ? "bg-gradient-to-r from-[#A78BFA] to-[#C4B5FD] hover:from-[#8B5CF6] hover:to-[#A78BFA] text-white" : "hover:text-[#A78BFA]"}
                    >
                      {page}
                    </Button>
                  ))}
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    className="text-[#A78BFA] hover:text-[#8B5CF6]"
                  >
                    Next
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="organizations" className="mt-4">
                {/* Search and Filter */}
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
                  
                  {selectedOrgs.length > 1 ? (
                    <>
                      <div className="flex items-center gap-2 px-3 py-2 bg-[#F9FAFB] rounded-lg border border-[#E5E7EB]">
                        <span className="text-sm text-muted-foreground">
                          <span className="font-medium text-foreground">{selectedOrgs.length}</span> selected
                        </span>
                      </div>
                      <Button className="gap-2 bg-gradient-to-r from-[#A78BFA] to-[#C4B5FD] hover:from-[#8B5CF6] hover:to-[#A78BFA] text-white shadow-sm">
                        <Mail className="w-4 h-4" />
                        Send Message
                      </Button>
                      <Button 
                        variant="outline" 
                        className="gap-2 border-[#E5E7EB]"
                        onClick={() => setSelectedOrgs([])}>
                        Clear
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button variant="outline" className="gap-2 border-[#E5E7EB]">
                        <Filter className="w-4 h-4" />
                        Filter
                      </Button>
                      <Button className="gap-2 bg-gradient-to-r from-[#A78BFA] to-[#C4B5FD] hover:from-[#8B5CF6] hover:to-[#A78BFA] text-white shadow-sm">
                        <Plus className="w-4 h-4" />
                        Add Organization
                      </Button>
                    </>
                  )}
                </div>

                <div className="border border-[#E5E7EB] rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-[#F9FAFB]">
                        <TableHead className="w-12">
                          <Checkbox
                            checked={allSelected}
                            onCheckedChange={handleSelectAll}
                          />
                        </TableHead>
                        <TableHead>Organisation Name</TableHead>
                        <TableHead>
                          <div className="flex items-center gap-1">
                            Business Contact
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-muted-foreground">
                              <path d="M8 3.5V12.5M8 3.5L5 6.5M8 3.5L11 6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </div>
                        </TableHead>
                        <TableHead>Phone Number</TableHead>
                        <TableHead>Email ID</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="w-24"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {organizationsData.map((org) => (
                        <TableRow key={org.id}>
                          <TableCell>
                            <Checkbox
                              checked={selectedOrgs.includes(org.id)}
                              onCheckedChange={(checked) => handleSelectOrg(org.id, checked as boolean)}
                            />
                          </TableCell>
                          <TableCell className="font-medium">{org.name}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <Avatar className="w-8 h-8">
                                <AvatarImage src={org.businessContact.avatar} />
                                <AvatarFallback>{org.businessContact.name[0]}</AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="font-medium text-sm">{org.businessContact.name}</div>
                                <div className="text-xs text-muted-foreground">{org.businessContact.handle}</div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className="text-muted-foreground">{org.phoneNumber}</TableCell>
                          <TableCell className="text-muted-foreground">{org.emailId}</TableCell>
                          <TableCell>
                            <Switch checked={org.status} />
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <Pencil className="w-4 h-4" />
                              </Button>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                    <MoreVertical className="w-4 h-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-48">
                                  <DropdownMenuItem className="gap-2">
                                    <Eye className="w-4 h-4" />
                                    View Details
                                  </DropdownMenuItem>
                                  <DropdownMenuItem className="gap-2">
                                    <UserPlus className="w-4 h-4" />
                                    Map Agent
                                  </DropdownMenuItem>
                                  <DropdownMenuItem className="gap-2">
                                    <Mail className="w-4 h-4" />
                                    Send message
                                  </DropdownMenuItem>
                                  <DropdownMenuItem className="gap-2">
                                    <Users className="w-4 h-4" />
                                    Admin Details
                                  </DropdownMenuItem>
                                  <DropdownMenuItem className="gap-2 text-red-600">
                                    <Trash2 className="w-4 h-4" />
                                    Delete Organization
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-center gap-2 mt-4">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="text-[#A78BFA] hover:text-[#8B5CF6]"
                  >
                    Previous
                  </Button>
                  {[1, 2, 3, 4].map((page) => (
                    <Button
                      key={page}
                      variant={currentPage === page ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setCurrentPage(page)}
                      className={currentPage === page ? "bg-gradient-to-r from-[#A78BFA] to-[#C4B5FD] hover:from-[#8B5CF6] hover:to-[#A78BFA] text-white" : "hover:text-[#A78BFA]"}
                    >
                      {page}
                    </Button>
                  ))}
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    className="text-[#A78BFA] hover:text-[#8B5CF6]"
                  >
                    Next
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </Card>
      </div>
    </div>
  );
}