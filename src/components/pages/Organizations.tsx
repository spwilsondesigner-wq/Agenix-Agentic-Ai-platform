import React, { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Switch } from '../ui/switch';
import { Checkbox } from '../ui/checkbox';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../ui/tabs';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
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
  Plus, 
  Search, 
  MoreVertical,
  Users,
  Bot,
  X,
  Filter,
  Pencil,
  Eye,
  Mail,
  UserPlus,
  Trash2,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from 'recharts';

interface Organization {
  id: string;
  name: string;
  businessContact: {
    name: string;
    handle: string;
    avatar: string;
  };
  phoneNumber: string;
  emailId: string;
  status: boolean;
}

const platformUsageData = [
  { name: 'Altos', value: 52, color: '#4f46e5' },
  { name: 'Mazda Tech', value: 22, color: '#7c3aed' },
  { name: 'Zyfer', value: 13, color: '#a78bfa' },
  { name: 'Other', value: 11, color: '#c4b5fd' },
];

const usersData = [
  { month: 'Jan', value: 25 },
  { month: 'Feb', value: 20 },
  { month: 'Mar', value: 28 },
  { month: 'Apr', value: 22 },
  { month: 'May', value: 32 },
  { month: 'Jun', value: 28 },
  { month: 'Jul', value: 26 },
];

const agentsUsageData = [
  { month: 'Jan', inHouse: 25, public: 30 },
  { month: 'Feb', inHouse: 32, public: 28 },
  { month: 'Mar', inHouse: 28, public: 35 },
  { month: 'Apr', inHouse: 35, public: 32 },
  { month: 'May', inHouse: 30, public: 38 },
  { month: 'Jun', inHouse: 38, public: 35 },
];

export function Organizations() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrgs, setSelectedOrgs] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  
  const organizations: Organization[] = [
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

  const filteredOrganizations = organizations.filter(org =>
    org.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    org.businessContact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    org.emailId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedOrgs(filteredOrganizations.map(org => org.id));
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

  const allSelected = filteredOrganizations.length > 0 && selectedOrgs.length === filteredOrganizations.length;

  return (
    <div className="p-6 space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 border-indigo-100 dark:border-indigo-900/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">ORGANIZATIONS</p>
              <p className="text-3xl font-semibold">0071</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-indigo-600 flex items-center justify-center">
              <Building2 className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border-blue-100 dark:border-blue-900/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">USERS</p>
              <p className="text-3xl font-semibold">0376</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-indigo-600 flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 border-purple-100 dark:border-purple-900/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">AGENTS</p>
              <p className="text-3xl font-semibold">1245</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-indigo-600 flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-950/30 dark:to-blue-950/30 border-indigo-100 dark:border-indigo-900/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">PUBLIC AGENTS</p>
              <p className="text-3xl font-semibold">0645</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-indigo-600 flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Platform Usage Pie Chart */}
        <Card className="p-6">
          <h3 className="text-sm font-medium mb-4">Platform Usage</h3>
          <div className="flex items-center gap-6">
            <div className="w-40 h-40">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={platformUsageData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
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
            <div className="space-y-2">
              {platformUsageData.map((item, index) => (
                <div key={index} className="flex items-center justify-between gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-muted-foreground">{item.name}</span>
                  </div>
                  <span className="font-medium">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Users Line Chart */}
        <Card className="p-6">
          <div className="mb-4">
            <h3 className="text-sm font-medium">Users</h3>
            <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
              <button className="hover:text-foreground">Agents</button>
              <span className="text-foreground">This year</span>
              <span>Last year</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={140}>
            <LineChart data={usersData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
              <XAxis 
                dataKey="month" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#9ca3af', fontSize: 11 }}
              />
              <YAxis hide />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#6366f1" 
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Frequently Used Agents Bar Chart */}
        <Card className="p-6">
          <h3 className="text-sm font-medium mb-4">Frequently used Agents in House and Public</h3>
          <ResponsiveContainer width="100%" height={140}>
            <BarChart data={agentsUsageData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
              <XAxis 
                dataKey="month" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#9ca3af', fontSize: 11 }}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#9ca3af', fontSize: 11 }}
              />
              <Tooltip />
              <Bar dataKey="inHouse" fill="#6366f1" radius={[4, 4, 0, 0]} />
              <Bar dataKey="public" fill="#a5b4fc" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Tabs and Table Section */}
      <Card className="p-6">
        <Tabs defaultValue="organizations" className="w-full">
          <div className="flex items-center justify-between mb-6">
            <TabsList>
              <TabsTrigger value="organizations">Organizations</TabsTrigger>
              <TabsTrigger value="agentlist">Agent List</TabsTrigger>
            </TabsList>

            <div className="flex items-center gap-3">
              {/* Search */}
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by Name"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-10"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Filter Button */}
              <Button variant="outline" className="gap-2">
                <Filter className="w-4 h-4" />
                Filter
              </Button>

              {/* Add Organization Button */}
              <Button className="gap-2 bg-indigo-600 hover:bg-indigo-700">
                <Plus className="w-4 h-4" />
                Add Organization
              </Button>
            </div>
          </div>

          <TabsContent value="organizations" className="mt-0">
            <div className="border rounded-lg">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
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
                  {filteredOrganizations.map((org) => (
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
            <div className="flex items-center justify-center gap-2 mt-6">
              <Button 
                variant="ghost" 
                size="sm" 
                className="gap-1 text-indigo-600"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </Button>
              
              {[1, 2, 3, 4].map((page) => (
                <Button
                  key={page}
                  variant={currentPage === page ? "default" : "ghost"}
                  size="sm"
                  className={currentPage === page ? "bg-indigo-600 hover:bg-indigo-700" : ""}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </Button>
              ))}
              
              <Button 
                variant="ghost" 
                size="sm" 
                className="gap-1 text-indigo-600"
                disabled={currentPage === 4}
                onClick={() => setCurrentPage(p => Math.min(4, p + 1))}
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="agentlist">
            <div className="text-center py-12 text-muted-foreground">
              Agent list view coming soon
            </div>
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}
