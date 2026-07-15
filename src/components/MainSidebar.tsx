import React, { useState } from 'react';
import { 
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter
} from './ui/sidebar';
import { 
  LayoutDashboard, 
  Building2, 
  Bot, 
  Bell, 
  Workflow, 
  BookOpen, 
  Settings,
  User,
  LogOut,
  ChevronDown,
  ChevronRight,
  Lightbulb,
  PanelLeftClose,
  PanelLeftOpen
} from 'lucide-react';
import { Avatar, AvatarFallback } from './ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from './ui/dropdown-menu';

interface MainSidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

const menuItems = [
  {
    id: 'dashboard',
    title: 'Dashboard',
    icon: LayoutDashboard,
    description: 'Overview and analytics',
    color: '#A78BFA'
  },
  {
    id: 'user-management',
    title: 'User Management',
    icon: Building2,
    description: 'Manage users',
    color: '#F9A8D4'
  },
  {
    id: 'agents',
    title: 'Agents',
    icon: Bot,
    description: 'AI agent management',
    color: '#7DD3FC',
    subItems: [
      { id: 'agents', title: 'Agent List' },
      { id: 'agent-config', title: 'Agent Config' },
    ],
  },
  {
    id: 'workflow',
    title: 'Workflow',
    icon: Workflow,
    description: 'Workflow builder',
    color: '#6EE7B7',
    subItems: [
      { id: 'workflow-list', title: 'Workflow List' },
      { id: 'create-workflow', title: 'Create Workflow' }
    ]
  },
  {
    id: 'solution-design',
    title: 'Solution Design',
    icon: Lightbulb,
    description: 'Solution design hub',
    color: '#FCD34D'
  },
  {
    id: 'knowledge',
    title: 'Knowledge Base',
    icon: BookOpen,
    description: 'Knowledge base',
    color: '#FCA5A5'
  },
  {
    id: 'enterprise',
    title: 'Apps Integration',
    icon: Building2,
    description: 'Apps integration',
    color: '#A78BFA'
  },
];

export function MainSidebar({ activeSection, onSectionChange, collapsed, onToggleCollapse }: MainSidebarProps) {
  const [expandedMenu, setExpandedMenu] = useState<string | null>('workflow');

  const handleMenuClick = (itemId: string, hasSubItems: boolean) => {
    if (hasSubItems && !collapsed) {
      setExpandedMenu(expandedMenu === itemId ? null : itemId);
    } else if (!hasSubItems) {
      onSectionChange(itemId);
    }
  };

  return (
    <Sidebar 
      className="border-r border-[#2D3748] bg-[#1A202C] transition-all duration-300" 
      style={{ width: collapsed ? '64px' : '220px' }}
    >
      <SidebarHeader className="p-4 border-b border-[#2D3748] bg-[#1A202C]">
        <div className="flex items-center gap-2">
          {!collapsed && (
            <div className="flex items-center gap-2">
              <div className="text-xl font-bold text-white">
                Agenix
              </div>
            </div>
          )}
          <button className="ml-auto hover:bg-[#2D3748] p-1 rounded transition-colors" onClick={onToggleCollapse}>
            {collapsed ? <PanelLeftOpen className="w-5 h-5 text-[#A0AEC0]" /> : <PanelLeftClose className="w-5 h-5 text-[#A0AEC0]" />}
          </button>
        </div>
        {!collapsed && <div className="text-xs text-[#718096] mt-1">Master Admin Panel</div>}
      </SidebarHeader>

      <SidebarContent className="bg-[#1A202C]">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id || 
                  (item.subItems && item.subItems.some(sub => activeSection === sub.id));
                const isExpanded = expandedMenu === item.id && !collapsed;
                const hasSubItems = item.subItems && item.subItems.length > 0;
                
                return (
                  <div key={item.id}>
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        onClick={() => handleMenuClick(item.id, hasSubItems || false)}
                        className={`w-full gap-3 px-3 py-2.5 relative transition-colors ${
                          collapsed ? 'justify-center' : 'justify-start'
                        } ${
                          isActive 
                            ? 'font-medium bg-[#4A5568] text-white border-l-2 border-[#7C3AED]' 
                            : 'text-[#A0AEC0] hover:bg-[#2D3748] hover:text-white'
                        }`}
                        title={collapsed ? item.title : undefined}
                      >
                        <Icon className="w-4 h-4 flex-shrink-0" />
                        {!collapsed && (
                          <>
                            <span className="text-sm flex-1">{item.title}</span>
                            {hasSubItems && (
                              isExpanded ? 
                                <ChevronDown className="w-4 h-4" /> : 
                                <ChevronRight className="w-4 h-4" />
                            )}
                          </>
                        )}
                      </SidebarMenuButton>
                    </SidebarMenuItem>

                    {/* Sub Items */}
                    {hasSubItems && isExpanded && item.subItems && !collapsed && item.subItems.map((subItem) => (
                      <SidebarMenuItem key={subItem.id} className="ml-4 border-l border-[#2D3748] pl-2">
                        <SidebarMenuButton
                          onClick={() => onSectionChange(subItem.id)}
                          className={`w-full justify-start gap-3 px-3 py-1.5 text-sm ${
                            activeSection === subItem.id
                              ? 'font-medium text-white bg-[#4A5568]'
                              : 'text-[#A0AEC0] hover:bg-[#2D3748] hover:text-white'
                          }`}
                        >
                          {subItem.title}
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </div>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-[#2D3748] bg-[#1A202C]">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className={`flex items-center gap-3 w-full hover:bg-[#2D3748] p-2 rounded-lg transition-colors cursor-pointer ${
              collapsed ? 'justify-center' : ''
            }`}>
              <Avatar className="w-8 h-8 flex-shrink-0">
                <AvatarFallback className="bg-gradient-to-br from-[#A78BFA] via-[#F9A8D4] to-[#7DD3FC] text-white text-sm">
                  SW
                </AvatarFallback>
              </Avatar>
              {!collapsed && (
                <div className="flex-1 text-left">
                  <div className="text-sm font-medium text-white">SP Wilson</div>
                  <div className="text-xs text-[#718096]">Master Admin</div>
                </div>
              )}
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem className="gap-2">
              <User className="w-4 h-4" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem className="gap-2">
              <Settings className="w-4 h-4" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="gap-2 text-red-600">
              <LogOut className="w-4 h-4" />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
    </Sidebar>
  );
}