import React, { useState } from 'react';
import {
  Search,
  Filter,
  Plus,
  MoreVertical,
  Eye,
  UserX,
  Edit,
  Phone,
  Mail,
  MapPin
} from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Tabs, TabsList, TabsTrigger } from '../ui/tabs';
import { Badge } from '../ui/badge';

interface User {
  id: string;
  name: string;
  email: string;
  contactNumber: string;
  location: string;
  role: 'admin' | 'user';
  status: 'active' | 'inactive';
  createdAt: string;
}

export function UserManagement() {
  const [users, setUsers] = useState<User[]>([
    {
      id: '1',
      name: 'Alice Smith',
      email: 'Alicesmith@organization.com',
      contactNumber: '+9 99999 99999',
      location: 'Location ABC',
      role: 'admin',
      status: 'active',
      createdAt: '2024-01-15'
    },
    {
      id: '2',
      name: 'Alice Smith',
      email: 'Alicesmith@organization.com',
      contactNumber: '+9 99999 99999',
      location: 'Location QRT',
      role: 'user',
      status: 'active',
      createdAt: '2024-01-16'
    },
    {
      id: '3',
      name: 'David Brown',
      email: 'Davidbrown@organization.com',
      contactNumber: '+9 99999 99999',
      location: 'Location MRX',
      role: 'user',
      status: 'active',
      createdAt: '2024-01-17'
    },
    {
      id: '4',
      name: 'Emma Lee',
      email: 'Emmalee@organization.com',
      contactNumber: '+9 99999 99999',
      location: 'Location FTE',
      role: 'user',
      status: 'active',
      createdAt: '2024-01-18'
    },
    {
      id: '5',
      name: 'David Brown',
      email: 'Davidbrown@organization.com',
      contactNumber: '+9 99999 99999',
      location: 'Location MRX',
      role: 'admin',
      status: 'active',
      createdAt: '2024-01-19'
    },
    {
      id: '6',
      name: 'Emma Lee',
      email: 'Emmalee@organization.com',
      contactNumber: '+9 99999 99999',
      location: 'Location FTE',
      role: 'user',
      status: 'active',
      createdAt: '2024-01-20'
    },
    {
      id: '7',
      name: 'David Brown',
      email: 'Davidbrown@organization.com',
      contactNumber: '+9 99999 99999',
      location: 'Location MRX',
      role: 'user',
      status: 'active',
      createdAt: '2024-01-21'
    },
    {
      id: '8',
      name: 'Emma Lee',
      email: 'Emmalee@organization.com',
      contactNumber: '+9 99999 99999',
      location: 'Location FTE',
      role: 'user',
      status: 'active',
      createdAt: '2024-01-22'
    },
    {
      id: '9',
      name: 'David Brown',
      email: 'Davidbrown@organization.com',
      contactNumber: '+9 99999 99999',
      location: 'Location MRX',
      role: 'user',
      status: 'active',
      createdAt: '2024-01-23'
    },
    {
      id: '10',
      name: 'Emma Lee',
      email: 'Emmalee@organization.com',
      contactNumber: '+9 99999 99999',
      location: 'Location FTE',
      role: 'user',
      status: 'active',
      createdAt: '2024-01-24'
    }
  ]);

  const [activeTab, setActiveTab] = useState<'admins' | 'users'>('admins');
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [locationFilter, setLocationFilter] = useState<string>('all');

  // New user form state
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    contactNumber: '',
    location: '',
    role: 'user' as 'admin' | 'user',
    password: ''
  });

  const locations = ['Location ABC', 'Location QRT', 'Location MRX', 'Location FTE'];

  const filteredUsers = users.filter(user => {
    const matchesTab = activeTab === 'admins' ? user.role === 'admin' : user.role === 'user';
    const matchesSearch = 
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.contactNumber.includes(searchQuery) ||
      user.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLocation = locationFilter === 'all' || user.location === locationFilter;
    const matchesStatus = user.status === 'active';
    
    return matchesTab && matchesSearch && matchesLocation && matchesStatus;
  });

  const handleAddUser = () => {
    const user: User = {
      id: Date.now().toString(),
      name: newUser.name,
      email: newUser.email,
      contactNumber: newUser.contactNumber,
      location: newUser.location,
      role: newUser.role,
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0]
    };

    setUsers([...users, user]);
    setIsAddDialogOpen(false);
    setNewUser({
      name: '',
      email: '',
      contactNumber: '',
      location: '',
      role: 'user',
      password: ''
    });
  };

  const handleViewUpdate = (user: User) => {
    setSelectedUser(user);
    setIsViewDialogOpen(true);
  };

  const handleUpdateUser = () => {
    if (selectedUser) {
      setUsers(users.map(u => u.id === selectedUser.id ? selectedUser : u));
      setIsViewDialogOpen(false);
    }
  };

  const handleDeactivate = (userId: string) => {
    if (confirm('Are you sure you want to deactivate this user?')) {
      setUsers(users.map(u => 
        u.id === userId ? { ...u, status: 'inactive' as 'inactive' } : u
      ));
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b px-8 py-6">
        <h1 className="text-2xl font-semibold text-gray-900">List of Admin/Users</h1>
        <p className="text-sm text-gray-600 mt-1">
          A comprehensive list of administrators and users you have registered to the platform.
        </p>
      </div>

      {/* Controls Bar */}
      <div className="bg-white border-b px-8 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'admins' | 'users')}>
            <TabsList>
              <TabsTrigger value="admins">Active Admins</TabsTrigger>
              <TabsTrigger value="users">Active Users</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search by Name"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-64"
              />
            </div>

            {/* Filter Dropdown */}
            <DropdownMenu open={isFilterOpen} onOpenChange={setIsFilterOpen}>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <Filter className="w-4 h-4" />
                  Filter
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <div className="p-3 space-y-3">
                  <div className="space-y-2">
                    <Label className="text-xs font-medium">Location</Label>
                    <Select value={locationFilter} onValueChange={setLocationFilter}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select location" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Locations</SelectItem>
                        {locations.map(loc => (
                          <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1"
                      onClick={() => {
                        setLocationFilter('all');
                        setIsFilterOpen(false);
                      }}
                    >
                      Reset
                    </Button>
                    <Button 
                      size="sm" 
                      className="flex-1"
                      onClick={() => setIsFilterOpen(false)}
                    >
                      Apply
                    </Button>
                  </div>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Add Button */}
            <Button 
              onClick={() => setIsAddDialogOpen(true)}
              className="gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
            >
              <Plus className="w-4 h-4" />
              Add Admin/User
            </Button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto px-8 py-6">
        <div className="bg-white rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead className="font-semibold">Name</TableHead>
                <TableHead className="font-semibold">Email Id</TableHead>
                <TableHead className="font-semibold">Contact Number</TableHead>
                <TableHead className="font-semibold">Location</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                    No {activeTab === 'admins' ? 'admins' : 'users'} found
                  </TableCell>
                </TableRow>
              ) : (
                filteredUsers.map((user) => (
                  <TableRow key={user.id} className="hover:bg-gray-50">
                    <TableCell className="font-medium">{user.name}</TableCell>
                    <TableCell className="text-gray-600">{user.email}</TableCell>
                    <TableCell className="text-gray-600">{user.contactNumber}</TableCell>
                    <TableCell className="text-gray-600">{user.location}</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleViewUpdate(user)}>
                            <Eye className="w-4 h-4 mr-2" />
                            View/Update
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => handleDeactivate(user.id)}
                            className="text-red-600"
                          >
                            <UserX className="w-4 h-4 mr-2" />
                            Deactivate
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Add Admin/User Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add New {newUser.role === 'admin' ? 'Admin' : 'User'}</DialogTitle>
            <DialogDescription>
              Create a new account for a platform administrator or user
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Role *</Label>
              <Select 
                value={newUser.role} 
                onValueChange={(value: 'admin' | 'user') => setNewUser({ ...newUser, role: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="user">User</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  placeholder="e.g., John Doe"
                  value={newUser.name}
                  onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="e.g., john@organization.com"
                  value={newUser.email}
                  onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="contact">Contact Number *</Label>
                <Input
                  id="contact"
                  placeholder="e.g., +9 99999 99999"
                  value={newUser.contactNumber}
                  onChange={(e) => setNewUser({ ...newUser, contactNumber: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location *</Label>
                <Select 
                  value={newUser.location} 
                  onValueChange={(value) => setNewUser({ ...newUser, location: value })}
                >
                  <SelectTrigger id="location">
                    <SelectValue placeholder="Select location" />
                  </SelectTrigger>
                  <SelectContent>
                    {locations.map(loc => (
                      <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password *</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter secure password"
                value={newUser.password}
                onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleAddUser}
              disabled={
                !newUser.name || 
                !newUser.email || 
                !newUser.contactNumber || 
                !newUser.location ||
                !newUser.password
              }
              className="bg-gradient-to-r from-purple-600 to-blue-600"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add {newUser.role === 'admin' ? 'Admin' : 'User'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View/Update User Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>User Details</DialogTitle>
            <DialogDescription>
              View and update user information
            </DialogDescription>
          </DialogHeader>
          {selectedUser && (
            <div className="space-y-4 py-4">
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-white font-semibold text-lg">
                  {selectedUser.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{selectedUser.name}</h3>
                  <Badge variant={selectedUser.role === 'admin' ? 'default' : 'secondary'}>
                    {selectedUser.role.toUpperCase()}
                  </Badge>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-name">Full Name</Label>
                  <Input
                    id="edit-name"
                    value={selectedUser.name}
                    onChange={(e) => setSelectedUser({ ...selectedUser, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-email">Email Address</Label>
                  <Input
                    id="edit-email"
                    type="email"
                    value={selectedUser.email}
                    onChange={(e) => setSelectedUser({ ...selectedUser, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-contact">Contact Number</Label>
                  <Input
                    id="edit-contact"
                    value={selectedUser.contactNumber}
                    onChange={(e) => setSelectedUser({ ...selectedUser, contactNumber: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-location">Location</Label>
                  <Select 
                    value={selectedUser.location} 
                    onValueChange={(value) => setSelectedUser({ ...selectedUser, location: value })}
                  >
                    <SelectTrigger id="edit-location">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {locations.map(loc => (
                        <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-role">Role</Label>
                <Select 
                  value={selectedUser.role} 
                  onValueChange={(value: 'admin' | 'user') => setSelectedUser({ ...selectedUser, role: value })}
                >
                  <SelectTrigger id="edit-role">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="user">User</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-800">
                <strong>Created:</strong> {selectedUser.createdAt} | <strong>Status:</strong> {selectedUser.status}
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleUpdateUser}
              className="bg-gradient-to-r from-purple-600 to-blue-600"
            >
              <Edit className="w-4 h-4 mr-2" />
              Update User
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
