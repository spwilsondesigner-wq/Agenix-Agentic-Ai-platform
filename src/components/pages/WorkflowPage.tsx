import React, { useState } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { WorkflowCanvas, WorkflowNode, WorkflowConnection } from '../WorkflowCanvas';
import { WorkflowSidebar } from '../WorkflowSidebar';
import { WorkflowToolbar } from '../WorkflowToolbar';
import { WorkflowList } from '../WorkflowList';

export function WorkflowPage() {
  const [view, setView] = useState<'list' | 'canvas'>('list');
  const [nodes, setNodes] = useState<WorkflowNode[]>([
    {
      id: 'start-trigger',
      type: 'agent',
      position: { x: 100, y: 200 },
      data: {
        title: 'Start Trigger',
        description: 'Workflow starts here'
      }
    }
  ]);
  const [connections, setConnections] = useState<WorkflowConnection[]>([]);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const handleCreateWorkflow = () => {
    setView('canvas');
    setNodes([
      {
        id: 'start-trigger',
        type: 'agent',
        position: { x: 100, y: 200 },
        data: {
          title: 'Start Trigger',
          description: 'Workflow starts here'
        }
      }
    ]);
    setConnections([]);
  };

  const handleEditWorkflow = (id: string) => {
    setView('canvas');
    // In a real app, load the workflow data here
  };

  const handleBackToList = () => {
    setView('list');
  };

  const handlePreviewToggle = () => {
    setIsPreviewMode(!isPreviewMode);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  if (view === 'list') {
    return (
      <WorkflowList 
        onCreateWorkflow={handleCreateWorkflow}
        onEditWorkflow={handleEditWorkflow}
      />
    );
  }

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="h-full flex flex-col bg-background">
        <WorkflowToolbar
          isPreviewMode={isPreviewMode}
          onPreviewToggle={handlePreviewToggle}
          nodeCount={nodes.length}
          connectionCount={connections.length}
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={toggleSidebar}
          onBackToList={handleBackToList}
        />
        
        <div className="flex-1 flex overflow-hidden">
          {isSidebarOpen && <WorkflowSidebar />}
          
          <div className="flex-1 relative">
            <WorkflowCanvas
              nodes={nodes}
              connections={connections}
              onNodesChange={setNodes}
              onConnectionsChange={setConnections}
              isPreviewMode={isPreviewMode}
            />
            
            {nodes.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center">
                  <h3 className="mb-2 text-muted-foreground">
                    Start building your workflow
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Drag agents and conditions from the sidebar to get started
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DndProvider>
  );
}