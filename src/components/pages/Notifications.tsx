import React, { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Switch } from '../ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Bell, 
  Settings, 
  CheckCircle,
  AlertTriangle,
  Info,
  X,
  Filter,
  MoreVertical
} from 'lucide-react';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'warning' | 'info' | 'error';
  timestamp: string;
  read: boolean;
  source: string;
  action?: {
    label: string;
    url: string;
  };
}

interface NotificationSettings {
  email: boolean;
  push: boolean;
  workflow: boolean;
  agents: boolean;
  organizations: boolean;
  system: boolean;
}

export function Notifications() {
  const [activeTab, setActiveTab] = useState('all');
  const [settings, setSettings] = useState<NotificationSettings>({
    email: true,
    push: true,
    workflow: true,
    agents: true,
    organizations: false,
    system: true
  });

  const notifications: Notification[] = [
    {
      id: '1',
      title: 'Workflow Completed Successfully',
      message: 'Data Processing Pipeline has completed processing 1,247 records',
      type: 'success',
      timestamp: '2 minutes ago',
      read: false,
      source: 'Workflow Engine',
      action: {
        label: 'View Results',
        url: '/workflow/results'
      }
    },
    {
      id: '2',
      title: 'Agent Performance Warning',
      message: 'Email Agent CPU usage has exceeded 80% for the last 15 minutes',
      type: 'warning',
      timestamp: '15 minutes ago',
      read: false,
      source: 'System Monitor'
    },
    {
      id: '3',
      title: 'New Organization Registration',
      message: 'AI Innovations has requested access to the platform',
      type: 'info',
      timestamp: '1 hour ago',
      read: true,
      source: 'User Management',
      action: {
        label: 'Review Request',
        url: '/organizations/pending'
      }
    },
    {
      id: '4',
      title: 'Agent Deployment Failed',
      message: 'Database Sync Agent deployment failed due to configuration errors',
      type: 'error',
      timestamp: '2 hours ago',
      read: true,
      source: 'Deployment System',
      action: {
        label: 'View Logs',
        url: '/agents/logs'
      }
    },
    {
      id: '5',
      title: 'System Maintenance Scheduled',
      message: 'Platform maintenance is scheduled for tonight at 2:00 AM UTC',
      type: 'info',
      timestamp: '4 hours ago',
      read: true,
      source: 'System Admin'
    },
    {
      id: '6',
      title: 'Workflow Performance Improved',
      message: 'API Integration workflow is now 40% faster after optimization',
      type: 'success',
      timestamp: '1 day ago',
      read: true,
      source: 'Performance Monitor'
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'success': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'warning': return <AlertTriangle className="w-4 h-4 text-yellow-600" />;
      case 'error': return <X className="w-4 h-4 text-red-600" />;
      case 'info': return <Info className="w-4 h-4 text-blue-600" />;
      default: return <Bell className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'success': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'warning': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'error': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'info': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const filteredNotifications = notifications.filter(notification => {
    if (activeTab === 'all') return true;
    if (activeTab === 'unread') return !notification.read;
    return notification.type === activeTab;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-2">
            <Bell className="w-6 h-6" />
            Notifications
            {unreadCount > 0 && (
              <Badge className="bg-red-500 text-white">{unreadCount}</Badge>
            )}
          </h1>
          <p className="text-muted-foreground">Stay updated with platform activities</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Notifications List */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="p-4">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid grid-cols-6 w-full">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="unread">Unread ({unreadCount})</TabsTrigger>
                <TabsTrigger value="success">Success</TabsTrigger>
                <TabsTrigger value="warning">Warning</TabsTrigger>
                <TabsTrigger value="error">Error</TabsTrigger>
                <TabsTrigger value="info">Info</TabsTrigger>
              </TabsList>
            </Tabs>
          </Card>

          <div className="space-y-3">
            {filteredNotifications.map((notification) => (
              <Card 
                key={notification.id} 
                className={`p-4 ${!notification.read ? 'border-l-4 border-l-primary' : ''}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    {getTypeIcon(notification.type)}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className={!notification.read ? '' : 'text-muted-foreground'}>
                          {notification.title}
                        </h4>
                        {!notification.read && (
                          <div className="w-2 h-2 bg-primary rounded-full" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {notification.message}
                      </p>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">
                          {notification.source}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {notification.timestamp}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {notification.action && (
                      <Button variant="outline" size="sm">
                        {notification.action.label}
                      </Button>
                    )}
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {filteredNotifications.length === 0 && (
            <div className="text-center py-12">
              <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-muted-foreground mb-2">No notifications</h3>
              <p className="text-sm text-muted-foreground">
                You're all caught up! No new notifications to show.
              </p>
            </div>
          )}
        </div>

        {/* Notification Settings */}
        <div className="space-y-4">
          <Card className="p-4">
            <h3 className="mb-4">Notification Settings</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm">Email Notifications</p>
                  <p className="text-xs text-muted-foreground">Receive notifications via email</p>
                </div>
                <Switch
                  checked={settings.email}
                  onCheckedChange={(checked) => 
                    setSettings({ ...settings, email: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm">Push Notifications</p>
                  <p className="text-xs text-muted-foreground">Browser push notifications</p>
                </div>
                <Switch
                  checked={settings.push}
                  onCheckedChange={(checked) => 
                    setSettings({ ...settings, push: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm">Workflow Updates</p>
                  <p className="text-xs text-muted-foreground">Workflow execution status</p>
                </div>
                <Switch
                  checked={settings.workflow}
                  onCheckedChange={(checked) => 
                    setSettings({ ...settings, workflow: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm">Agent Alerts</p>
                  <p className="text-xs text-muted-foreground">Agent performance and errors</p>
                </div>
                <Switch
                  checked={settings.agents}
                  onCheckedChange={(checked) => 
                    setSettings({ ...settings, agents: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm">Organization Changes</p>
                  <p className="text-xs text-muted-foreground">New registrations and updates</p>
                </div>
                <Switch
                  checked={settings.organizations}
                  onCheckedChange={(checked) => 
                    setSettings({ ...settings, organizations: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm">System Updates</p>
                  <p className="text-xs text-muted-foreground">Maintenance and system alerts</p>
                </div>
                <Switch
                  checked={settings.system}
                  onCheckedChange={(checked) => 
                    setSettings({ ...settings, system: checked })
                  }
                />
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <h3 className="mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                Mark All as Read
              </Button>
              <Button variant="outline" className="w-full justify-start">
                Clear All Notifications
              </Button>
              <Button variant="outline" className="w-full justify-start">
                Export Notifications
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}