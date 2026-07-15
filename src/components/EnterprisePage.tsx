import React, { useState } from 'react';
import { 
  Building2, 
  Plus, 
  Key, 
  Eye, 
  EyeOff, 
  Copy, 
  Trash2, 
  RefreshCw,
  Check,
  AlertCircle,
  Search,
  Filter,
  Download,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from './ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';

interface EnterpriseApp {
  id: string;
  name: string;
  description: string;
  clientId: string;
  clientSecret: string;
  secretVisible: boolean;
  status: 'active' | 'inactive';
  createdAt: string;
  lastUsed?: string;
  apiCallsCount: number;
  scopes: string[];
}

interface Organization {
  id: string;
  name: string;
  domainName?: string;
  address?: string;
  contactInfo?: string;
  contactEmail?: string;
  applications: EnterpriseApp[];
}

export function EnterprisePage() {
  const [organizations, setOrganizations] = useState<Organization[]>([
    {
      id: '1',
      name: 'Salesforce Inc.',
      domainName: 'salesforce.com',
      address: '123 Market St, San Francisco, CA',
      contactInfo: '+1-800-667-6389',
      contactEmail: 'enterprise@salesforce.com',
      applications: [
        {
          id: '1',
          name: 'CRM Integration',
          description: 'Salesforce CRM integration for lead management',
          clientId: 'app_crm_5f8a9b2c4d1e',
          clientSecret: 'sk_live_3x9k2m5n8p1q4r7t',
          secretVisible: false,
          status: 'active',
          createdAt: '2024-01-15',
          lastUsed: '2024-02-10',
          apiCallsCount: 15420,
          scopes: ['agents:read', 'workflow:execute', 'knowledge:read']
        },
        {
          id: '2',
          name: 'Sales Analytics',
          description: 'Real-time sales analytics dashboard',
          clientId: 'app_sales_6g9h3n4m8p2q',
          clientSecret: 'sk_live_8z3x5c7v9b2n4m',
          secretVisible: false,
          status: 'active',
          createdAt: '2024-01-20',
          lastUsed: '2024-02-12',
          apiCallsCount: 8320,
          scopes: ['agents:read', 'analytics:read']
        }
      ]
    },
    {
      id: '2',
      name: 'Business Intelligence Corp.',
      domainName: 'bicorp.com',
      address: '456 Tech Ave, Austin, TX',
      contactInfo: '+1-512-555-0100',
      contactEmail: 'integration@bicorp.com',
      applications: [
        {
          id: '3',
          name: 'Analytics Dashboard',
          description: 'Business intelligence dashboard for reporting',
          clientId: 'app_analytics_9e3f7a1b5c2d',
          clientSecret: 'sk_live_6y2j8n4m1k9h5f3d',
          secretVisible: false,
          status: 'active',
          createdAt: '2024-01-20',
          lastUsed: '2024-02-11',
          apiCallsCount: 8750,
          scopes: ['agents:read', 'workflow:read', 'analytics:read']
        }
      ]
    },
    {
      id: '3',
      name: 'Mobile Solutions LLC',
      domainName: 'mobilesolutions.io',
      address: '789 Innovation Dr, Seattle, WA',
      contactInfo: '+1-206-555-0200',
      contactEmail: 'api@mobilesolutions.io',
      applications: [
        {
          id: '4',
          name: 'Mobile App Backend',
          description: 'Backend service for mobile application',
          clientId: 'app_mobile_2d8c4f9a3e1b',
          clientSecret: 'sk_live_9z5x7c4v2b8n3m1k',
          secretVisible: false,
          status: 'inactive',
          createdAt: '2024-02-01',
          apiCallsCount: 3200,
          scopes: ['agents:read', 'agents:write']
        }
      ]
    }
  ]);

  const [expandedOrg, setExpandedOrg] = useState<string | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isViewCredentialsOpen, setIsViewCredentialsOpen] = useState(false);
  const [selectedApp, setSelectedApp] = useState<{ app: EnterpriseApp; orgId: string } | null>(null);
  const [showSecret, setShowSecret] = useState<{ [key: string]: boolean }>({});
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');

  // Confirmation dialog state
  const [confirmDialog, setConfirmDialog] = useState<{
    type: 'activate' | 'deactivate' | 'delete' | null;
    orgId: string;
    appId: string;
    appName: string;
  } | null>(null);

  // New app form state
  const [newApp, setNewApp] = useState({
    name: '',
    organizationId: '',
    organizationName: '',
    domainName: '',
    address: '',
    contactInfo: '',
    contactEmail: '',
    description: '',
    scopes: [] as string[]
  });

  const availableScopes = [
    'agents:read',
    'agents:write',
    'agents:delete',
    'workflow:read',
    'workflow:execute',
    'workflow:write',
    'knowledge:read',
    'knowledge:write',
    'analytics:read'
  ];

  const handleCreateApp = () => {
    const clientId = `app_${newApp.name.toLowerCase().replace(/\s+/g, '_')}_${Math.random().toString(36).substr(2, 9)}`;
    const clientSecret = `sk_live_${Math.random().toString(36).substr(2, 16)}`;

    const app: EnterpriseApp = {
      id: Date.now().toString(),
      name: newApp.name,
      description: newApp.description,
      clientId,
      clientSecret,
      secretVisible: true,
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0],
      apiCallsCount: 0,
      scopes: newApp.scopes
    };

    if (newApp.organizationId === 'new') {
      // Create new organization
      const newOrg: Organization = {
        id: Date.now().toString(),
        name: newApp.organizationName,
        domainName: newApp.domainName,
        address: newApp.address,
        contactInfo: newApp.contactInfo,
        contactEmail: newApp.contactEmail,
        applications: [app]
      };
      setOrganizations([...organizations, newOrg]);
    } else {
      // Add to existing organization
      setOrganizations(organizations.map(org => 
        org.id === newApp.organizationId 
          ? { ...org, applications: [...org.applications, app] }
          : org
      ));
    }

    setSelectedApp({ app, orgId: newApp.organizationId });
    setIsCreateDialogOpen(false);
    setIsViewCredentialsOpen(true);
    
    // Reset form
    setNewApp({ 
      name: '', 
      organizationId: '',
      organizationName: '', 
      domainName: '', 
      address: '', 
      contactInfo: '', 
      contactEmail: '', 
      description: '', 
      scopes: [] 
    });
  };

  const handleToggleScope = (scope: string) => {
    setNewApp(prev => ({
      ...prev,
      scopes: prev.scopes.includes(scope)
        ? prev.scopes.filter(s => s !== scope)
        : [...prev.scopes, scope]
    }));
  };

  const handleSelectAllScopes = () => {
    if (newApp.scopes.length === availableScopes.length) {
      setNewApp(prev => ({ ...prev, scopes: [] }));
    } else {
      setNewApp(prev => ({ ...prev, scopes: [...availableScopes] }));
    }
  };

  const handleCopy = (text: string, field: string) => {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      
      const successful = document.execCommand('copy');
      document.body.removeChild(textarea);
      
      if (successful) {
        setCopiedField(field);
        setTimeout(() => setCopiedField(null), 2000);
      }
    } catch (err) {
      console.error('Failed to copy text:', err);
      alert(`Copy this value:\n\n${text}`);
    }
  };

  const handleDownloadCredentials = (app: EnterpriseApp) => {
    const credentials = {
      applicationName: app.name,
      clientId: app.clientId,
      clientSecret: app.secretVisible ? app.clientSecret : 'XXXXXXXXXXXXXXXXXX (Secret no longer visible)',
      scopes: app.scopes,
      createdAt: app.createdAt,
      tokenEndpoint: '/api/v1/oauth/token',
      tokenValidityMins: 15,
      note: app.secretVisible 
        ? 'Store these credentials securely. The client secret will not be shown again.' 
        : 'Client secret is no longer visible. Use "Regenerate Secret" to create a new one.'
    };

    const blob = new Blob([JSON.stringify(credentials, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${app.name.toLowerCase().replace(/\s+/g, '-')}-credentials.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleToggleStatus = (orgId: string, appId: string) => {
    setOrganizations(organizations.map(org => 
      org.id === orgId 
        ? {
            ...org,
            applications: org.applications.map(app =>
              app.id === appId
                ? { ...app, status: app.status === 'active' ? 'inactive' : 'active' as 'active' | 'inactive' }
                : app
            )
          }
        : org
    ));
  };

  const handleRegenerateSecret = (orgId: string, appId: string) => {
    const newSecret = `sk_live_${Math.random().toString(36).substr(2, 16)}`;
    setOrganizations(organizations.map(org => 
      org.id === orgId 
        ? {
            ...org,
            applications: org.applications.map(app =>
              app.id === appId
                ? { ...app, clientSecret: newSecret, secretVisible: true }
                : app
            )
          }
        : org
    ));
  };

  const handleCloseCredentialsDialog = () => {
    if (selectedApp && selectedApp.app.secretVisible) {
      setOrganizations(organizations.map(org => 
        org.id === selectedApp.orgId 
          ? {
              ...org,
              applications: org.applications.map(app =>
                app.id === selectedApp.app.id
                  ? { ...app, secretVisible: false }
                  : app
              )
            }
          : org
      ));
    }
    setIsViewCredentialsOpen(false);
  };

  const handleDeleteApp = (orgId: string, appId: string) => {
    setOrganizations(organizations.map(org => 
      org.id === orgId 
        ? {
            ...org,
            applications: org.applications.filter(app => app.id !== appId)
          }
        : org
    ).filter(org => org.applications.length > 0)); // Remove orgs with no apps
  };

  const handleConfirmAction = () => {
    if (!confirmDialog) return;

    const { type, orgId, appId } = confirmDialog;

    if (type === 'delete') {
      setOrganizations(organizations.map(org => 
        org.id === orgId 
          ? {
              ...org,
              applications: org.applications.filter(app => app.id !== appId)
            }
          : org
      ).filter(org => org.applications.length > 0)); // Remove orgs with no apps
    } else if (type === 'activate' || type === 'deactivate') {
      handleToggleStatus(orgId, appId);
    }

    setConfirmDialog(null);
  };

  const filteredOrganizations = organizations.map(org => ({
    ...org,
    applications: org.applications.filter(app => {
      const matchesSearch = app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           app.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           org.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
  })).filter(org => org.applications.length > 0);

  const totalApps = organizations.reduce((sum, org) => sum + org.applications.length, 0);
  const activeApps = organizations.reduce((sum, org) => 
    sum + org.applications.filter(app => app.status === 'active').length, 0
  );
  const totalApiCalls = organizations.reduce((sum, org) => 
    sum + org.applications.reduce((appSum, app) => appSum + app.apiCallsCount, 0), 0
  );

  return (
    <div className="p-8 space-y-6 overflow-y-auto h-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Apps Integration</h1>
          <p className="text-gray-600 mt-1">Manage organization applications and API credentials</p>
        </div>
        <Button 
          onClick={() => setIsCreateDialogOpen(true)}
          className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
        >
          <Plus className="w-4 h-4 mr-2" />
          Register Application
        </Button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardHeader className="pb-3">
            <CardDescription className="text-purple-700">Total Organizations</CardDescription>
            <CardTitle className="text-3xl text-purple-900">{organizations.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardHeader className="pb-3">
            <CardDescription className="text-blue-700">Total Applications</CardDescription>
            <CardTitle className="text-3xl text-blue-900">{totalApps}</CardTitle>
          </CardHeader>
        </Card>
        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardHeader className="pb-3">
            <CardDescription className="text-green-700">Active Apps</CardDescription>
            <CardTitle className="text-3xl text-green-900">{activeApps}</CardTitle>
          </CardHeader>
        </Card>
        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardHeader className="pb-3">
            <CardDescription className="text-orange-700">Total API Calls</CardDescription>
            <CardTitle className="text-3xl text-orange-900">{totalApiCalls.toLocaleString()}</CardTitle>
          </CardHeader>
        </Card>
      </div>

      {/* Search and Filter */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Search organizations or applications..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={(value: any) => setStatusFilter(value)}>
          <SelectTrigger className="w-[180px]">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Organizations Table */}
      <div className="space-y-4">
        {filteredOrganizations.map((org) => (
          <Card key={org.id} className="overflow-hidden">
            <div 
              className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 border-b cursor-pointer hover:bg-purple-100 transition-colors"
              onClick={() => setExpandedOrg(expandedOrg === org.id ? null : org.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900">{org.name}</h3>
                    <div className="flex gap-3 text-sm text-gray-600 mt-1">
                      {org.domainName && <span>🌐 {org.domainName}</span>}
                      {org.contactEmail && <span>📧 {org.contactEmail}</span>}
                      <span>📱 {org.applications.length} Application{org.applications.length !== 1 ? 's' : ''}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-sm">
                    {org.applications.filter(app => app.status === 'active').length} Active
                  </Badge>
                  {expandedOrg === org.id ? (
                    <ChevronDown className="w-5 h-5 text-gray-600" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-gray-600" />
                  )}
                </div>
              </div>
            </div>

            {/* Applications Table */}
            {expandedOrg === org.id && (
              <div className="p-4">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Application Name</TableHead>
                      <TableHead>Client ID</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead>API Calls</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {org.applications.map((app) => (
                      <TableRow key={app.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{app.name}</div>
                            <div className="text-sm text-gray-500">{app.description}</div>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {app.scopes.map(scope => (
                                <Badge key={scope} variant="outline" className="text-xs">
                                  {scope}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <code className="text-xs font-mono bg-gray-100 px-2 py-1 rounded">
                              {app.clientId}
                            </code>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleCopy(app.clientId, `table-${app.id}`)}
                            >
                              {copiedField === `table-${app.id}` ? (
                                <Check className="w-3 h-3 text-green-600" />
                              ) : (
                                <Copy className="w-3 h-3" />
                              )}
                            </Button>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={app.status === 'active' ? 'default' : 'secondary'}>
                            {app.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-gray-600">
                          {app.createdAt}
                        </TableCell>
                        <TableCell className="text-sm text-gray-600">
                          {app.apiCallsCount.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                setSelectedApp({ app, orgId: org.id });
                                setIsViewCredentialsOpen(true);
                              }}
                            >
                              <Key className="w-3 h-3 mr-1" />
                              Credentials
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setConfirmDialog({
                                type: app.status === 'active' ? 'deactivate' : 'activate',
                                orgId: org.id,
                                appId: app.id,
                                appName: app.name
                              })}
                            >
                              {app.status === 'active' ? 'Deactivate' : 'Activate'}
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setConfirmDialog({
                                type: 'delete',
                                orgId: org.id,
                                appId: app.id,
                                appName: app.name
                              })}
                              className="text-red-600 hover:bg-red-50"
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </Card>
        ))}
      </div>

      {/* Create Application Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[85vh] flex flex-col">
          <DialogHeader>
            <DialogTitle>Register New Application</DialogTitle>
            <DialogDescription>
              Create a new application to generate OAuth client credentials for API access
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4 overflow-y-auto flex-1">
            <div className="space-y-2">
              <Label htmlFor="org-select">Select Organization *</Label>
              <Select 
                value={newApp.organizationId} 
                onValueChange={(value) => setNewApp({ ...newApp, organizationId: value })}
              >
                <SelectTrigger id="org-select">
                  <SelectValue placeholder="Choose an organization or create new" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="new">+ Create New Organization</SelectItem>
                  {organizations.map(org => (
                    <SelectItem key={org.id} value={org.id}>
                      {org.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Show organization fields only if creating new */}
            {newApp.organizationId === 'new' && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="org-name">Organization Name *</Label>
                    <Input
                      id="org-name"
                      placeholder="e.g., Salesforce Inc."
                      value={newApp.organizationName}
                      onChange={(e) => setNewApp({ ...newApp, organizationName: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="app-domain">Domain Name</Label>
                    <Input
                      id="app-domain"
                      placeholder="e.g., salesforce.com"
                      value={newApp.domainName}
                      onChange={(e) => setNewApp({ ...newApp, domainName: e.target.value })}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="app-address">Address</Label>
                    <Input
                      id="app-address"
                      placeholder="e.g., 123 Main St, Anytown, USA"
                      value={newApp.address}
                      onChange={(e) => setNewApp({ ...newApp, address: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="app-contact-info">Contact Information</Label>
                    <Input
                      id="app-contact-info"
                      placeholder="e.g., +1-555-1234"
                      value={newApp.contactInfo}
                      onChange={(e) => setNewApp({ ...newApp, contactInfo: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="app-contact-email">Contact Email</Label>
                  <Input
                    id="app-contact-email"
                    placeholder="e.g., support@salesforce.com"
                    value={newApp.contactEmail}
                    onChange={(e) => setNewApp({ ...newApp, contactEmail: e.target.value })}
                  />
                </div>
              </>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="app-name">Application Name *</Label>
                <Input
                  id="app-name"
                  placeholder="e.g., CRM Integration"
                  value={newApp.name}
                  onChange={(e) => setNewApp({ ...newApp, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="app-description">Description *</Label>
                <Input
                  id="app-description"
                  placeholder="Brief description of the application"
                  value={newApp.description}
                  onChange={(e) => setNewApp({ ...newApp, description: e.target.value })}
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label>API Scopes *</Label>
              <div className="p-4 border rounded-lg bg-gray-50 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newApp.scopes.length === availableScopes.length && availableScopes.length > 0}
                      onChange={handleSelectAllScopes}
                      className="w-4 h-4 text-purple-600 rounded"
                    />
                    <span className="text-sm font-medium text-gray-700">Select All</span>
                  </label>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {availableScopes.map(scope => (
                    <label key={scope} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={newApp.scopes.includes(scope)}
                        onChange={() => handleToggleScope(scope)}
                        className="w-4 h-4 text-purple-600 rounded"
                      />
                      <span className="text-sm font-mono">{scope}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex items-start gap-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-800">
                <strong>Important:</strong> Client credentials will be displayed only once after creation. 
                Make sure to copy and securely store them.
              </div>
            </div>
          </div>
          <DialogFooter className="flex-shrink-0">
            <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleCreateApp}
              disabled={
                !newApp.organizationId || 
                !newApp.name || 
                !newApp.description || 
                newApp.scopes.length === 0 ||
                (newApp.organizationId === 'new' && !newApp.organizationName)
              }
              className="bg-gradient-to-r from-purple-600 to-blue-600"
            >
              <Plus className="w-4 h-4 mr-2" />
              Register Application
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Credentials Dialog */}
      <Dialog open={isViewCredentialsOpen} onOpenChange={setIsViewCredentialsOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Application Credentials</DialogTitle>
            <DialogDescription>
              {selectedApp?.app.name} - Use these credentials to authenticate API requests
            </DialogDescription>
          </DialogHeader>
          {selectedApp && (
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Client ID</Label>
                <div className="flex gap-2">
                  <Input 
                    value={selectedApp.app.clientId} 
                    readOnly 
                    className="font-mono text-sm flex-1"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    className="flex-shrink-0"
                    onClick={() => handleCopy(selectedApp.app.clientId, 'dialog-client-id')}
                  >
                    {copiedField === 'dialog-client-id' ? (
                      <Check className="w-4 h-4 text-green-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Client Secret</Label>
                {selectedApp.app.secretVisible ? (
                  <div className="flex gap-2">
                    <Input 
                      type={showSecret[selectedApp.app.id] ? 'text' : 'password'}
                      value={selectedApp.app.clientSecret} 
                      readOnly 
                      className="font-mono text-sm flex-1"
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      className="flex-shrink-0"
                      onClick={() => setShowSecret({ ...showSecret, [selectedApp.app.id]: !showSecret[selectedApp.app.id] })}
                    >
                      {showSecret[selectedApp.app.id] ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="flex-shrink-0"
                      onClick={() => handleCopy(selectedApp.app.clientSecret, 'dialog-client-secret')}
                    >
                      {copiedField === 'dialog-client-secret' ? (
                        <Check className="w-4 h-4 text-green-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <Input 
                      value="XXXXXXXXXXXXXXXXXX" 
                      readOnly 
                      disabled
                      className="font-mono text-sm bg-gray-100 flex-1"
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      className="flex-shrink-0 opacity-50 cursor-not-allowed"
                      disabled
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="flex-shrink-0 opacity-50 cursor-not-allowed"
                      disabled
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                )}
                {!selectedApp.app.secretVisible && (
                  <p className="text-xs text-amber-700 mt-2">
                    ⚠️ Secret is no longer visible. It was only shown once after creation. Use "Regenerate Secret" to create a new one.
                  </p>
                )}
              </div>
              <Button
                variant="outline"
                onClick={() => handleDownloadCredentials(selectedApp.app)}
                className="w-full"
                disabled={!selectedApp.app.secretVisible}
              >
                <Download className="w-4 h-4 mr-2" />
                Download Credentials
              </Button>
              {!selectedApp.app.secretVisible && (
                <p className="text-xs text-gray-500 text-center -mt-2">
                  Download is only available when the secret is visible
                </p>
              )}
              <div className="p-4 bg-gray-50 rounded-lg space-y-2">
                <h4 className="font-semibold text-sm">How to use these credentials:</h4>
                <ol className="text-sm text-gray-700 space-y-1 list-decimal list-inside">
                  <li>Use the Client ID and Client Secret to generate an access token</li>
                  <li>Include the access token in the Authorization header of API requests</li>
                  <li>Token endpoint: <code className="bg-white px-2 py-0.5 rounded">/api/v1/oauth/token</code></li>
                  <li>Access token valid for 15 mins</li>
                </ol>
              </div>
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-amber-800">
                    <strong>Security Notice:</strong> Store these credentials securely. Never commit them to version control 
                    or expose them in client-side code. If compromised, regenerate the secret immediately.
                  </div>
                </div>
              </div>
              <Button
                variant="outline"
                onClick={() => {
                  if (confirm('Are you sure you want to regenerate the client secret? The old secret will stop working immediately.')) {
                    handleRegenerateSecret(selectedApp.orgId, selectedApp.app.id);
                  }
                }}
                className="w-full"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Regenerate Secret
              </Button>
            </div>
          )}
          <DialogFooter>
            <Button onClick={handleCloseCredentialsDialog}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Confirmation Dialogs */}
      <AlertDialog open={confirmDialog !== null} onOpenChange={(open) => !open && setConfirmDialog(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {confirmDialog?.type === 'delete' && 'Delete Application'}
              {confirmDialog?.type === 'activate' && 'Activate Application'}
              {confirmDialog?.type === 'deactivate' && 'Deactivate Application'}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {confirmDialog?.type === 'delete' && (
                <>
                  Are you sure you want to delete <strong>{confirmDialog.appName}</strong>? 
                  This action cannot be undone and all API credentials will be permanently revoked.
                </>
              )}
              {confirmDialog?.type === 'activate' && (
                <>
                  Are you sure you want to activate <strong>{confirmDialog.appName}</strong>? 
                  This will restore API access for this application.
                </>
              )}
              {confirmDialog?.type === 'deactivate' && (
                <>
                  Are you sure you want to deactivate <strong>{confirmDialog.appName}</strong>? 
                  This will immediately stop all API access for this application.
                </>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setConfirmDialog(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmAction}
              className={
                confirmDialog?.type === 'delete'
                  ? 'bg-red-600 hover:bg-red-700'
                  : confirmDialog?.type === 'activate'
                  ? 'bg-green-600 hover:bg-green-700'
                  : 'bg-orange-600 hover:bg-orange-700'
              }
            >
              {confirmDialog?.type === 'delete' && 'Delete'}
              {confirmDialog?.type === 'activate' && 'Activate'}
              {confirmDialog?.type === 'deactivate' && 'Deactivate'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}