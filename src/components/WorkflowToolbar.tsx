import React, { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { 
  Play, 
  Save, 
  Plus,
  Edit2,
  Link,
  Eye
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface WorkflowToolbarProps {
  isPreviewMode: boolean;
  onPreviewToggle: () => void;
  nodeCount: number;
  connectionCount: number;
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
  onBackToList?: () => void;
}

export function WorkflowToolbar({ 
  isPreviewMode, 
  onPreviewToggle, 
  nodeCount, 
  connectionCount,
  isSidebarOpen,
  onToggleSidebar,
  onBackToList
}: WorkflowToolbarProps) {
  const [workflowName, setWorkflowName] = useState('Untitled Workflow');
  const [isEditingName, setIsEditingName] = useState(false);
  const [activeTab, setActiveTab] = useState('visual');

  return (
    <div className="bg-white border-b border-[#E5E7EB]">
      {/* Top Bar */}
      <div className="px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          {isEditingName ? (
            <Input
              value={workflowName}
              onChange={(e) => setWorkflowName(e.target.value)}
              onBlur={() => setIsEditingName(false)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  setIsEditingName(false);
                }
              }}
              className="text-lg font-semibold w-64 h-8"
              autoFocus
            />
          ) : (
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-semibold text-[#374151]">{workflowName}</h2>
              <button
                onClick={() => setIsEditingName(true)}
                className="p-1 hover:bg-[#F3F4F6] rounded"
              >
                <Edit2 className="w-4 h-4 text-[#6B7280]" />
              </button>
            </div>
          )}
          <p className="text-sm text-[#6B7280]">
            Description about the agent as per the flow you are fixing it to work
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-[#F9FAFB] rounded-lg border border-[#E5E7EB]">
            <Link className="w-4 h-4 text-[#6B7280]" />
            <span className="text-sm text-[#374151]">{nodeCount} Agents Connected</span>
          </div>

          <Button variant="outline" className="gap-2 border-[#E5E7EB]">
            <Plus className="w-4 h-4" />
            Create New Agent
          </Button>

          <Button className="gap-2 bg-[#5B5FC7] hover:bg-[#4A4FB5]">
            <Save className="w-4 h-4" />
            Save
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="bg-transparent border-b-0 h-auto p-0 w-full justify-start">
            <TabsTrigger 
              value="visual"
              className="data-[state=active]:border-b-2 data-[state=active]:border-[#5B5FC7] rounded-none bg-transparent px-4"
            >
              Visual Editor
            </TabsTrigger>
            <TabsTrigger 
              value="preview"
              className="data-[state=active]:border-b-2 data-[state=active]:border-[#5B5FC7] rounded-none bg-transparent px-4"
            >
              Preview
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
    </div>
  );
}
