import React, { useState } from 'react';
import { SidebarProvider, SidebarInset } from './components/ui/sidebar';
import { MainSidebar } from './components/MainSidebar';
import { Dashboard } from './components/pages/Dashboard';
import { Organizations } from './components/pages/Organizations';
import { Agents } from './components/pages/Agents';
import { Notifications } from './components/pages/Notifications';
import { WorkflowPage } from './components/pages/WorkflowPage';
import { Knowledge } from './components/pages/Knowledge';
import { Settings } from './components/pages/Settings';
import { SolutionDesign } from './components/pages/SolutionDesign';
import { EnterprisePage } from './components/EnterprisePage';
import { UserManagement } from './components/pages/UserManagement';
import { AgentConfig } from './components/pages/AgentConfig';

export default function App() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'organizations':
        return <Organizations />;
      case 'user-management':
        return <UserManagement />;
      case 'agents':
        return <Agents />;
      case 'agent-config':
        return <AgentConfig />;
      case 'notifications':
        return <Notifications />;
      case 'workflow':
      case 'workflow-list':
      case 'create-workflow':
        return <WorkflowPage />;
      case 'solution-design':
        return <SolutionDesign />;
      case 'knowledge':
        return <Knowledge />;
      case 'enterprise':
        return <EnterprisePage />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <SidebarProvider
      style={{
        '--sidebar-width': sidebarCollapsed ? '64px' : '220px',
        '--sidebar-width-icon': '64px',
      } as React.CSSProperties}
    >
      <div className="flex h-screen w-full">
        <MainSidebar 
          activeSection={activeSection} 
          onSectionChange={setActiveSection} 
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
        <SidebarInset className="flex-1 overflow-hidden">
          {renderContent()}
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}