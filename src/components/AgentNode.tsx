import React, { useState } from 'react';
import { useDrag } from 'react-dnd';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Bot, Trash2, Link, Settings, Play } from 'lucide-react';

interface AgentNodeProps {
  id: string;
  position: { x: number; y: number };
  data: {
    title: string;
    description: string;
    config?: any;
  };
  onMove: (id: string, position: { x: number; y: number }) => void;
  onDelete: (id: string) => void;
  onConnect: (id: string) => void;
  onUpdate?: (id: string, data: any) => void;
  isConnecting: boolean;
  isPreviewMode: boolean;
}

export function AgentNode({ 
  id, 
  position, 
  data, 
  onMove, 
  onDelete, 
  onConnect,
  onUpdate,
  isConnecting,
  isPreviewMode
}: AgentNodeProps) {
  const [isExecuting, setIsExecuting] = useState(false);
  const isStartTrigger = id === 'start-trigger';

  const [{ isDragging }, drag] = useDrag({
    type: 'workflow-node',
    item: { id, position },
    canDrag: !isPreviewMode && !isStartTrigger,
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  });

  React.useEffect(() => {
    if (isPreviewMode) {
      // Simulate agent execution
      const timer = setTimeout(() => {
        setIsExecuting(true);
        setTimeout(() => setIsExecuting(false), 2000);
      }, Math.random() * 1000);
      
      return () => clearTimeout(timer);
    }
  }, [isPreviewMode]);

  return (
    <div
      ref={drag}
      className="absolute z-20"
      style={{ 
        left: position.x, 
        top: position.y,
        opacity: isDragging ? 0.5 : 1
      }}
    >
      {isStartTrigger ? (
        <Button 
          className="bg-[#10B981] hover:bg-[#059669] text-white gap-2 h-12 px-6 text-base font-medium"
          onClick={() => onConnect(id)}
        >
          <Play className="w-5 h-5" />
          Start Trigger
        </Button>
      ) : (
        <Card className={`w-48 p-4 cursor-move border-2 transition-all bg-white ${
          isConnecting ? 'border-[#5B5FC7] shadow-lg' : 'border-[#E5E7EB]'
        } ${isExecuting ? 'border-green-400 bg-green-50' : ''}`}>
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-2">
              <Bot className={`w-4 h-4 ${isExecuting ? 'text-green-600' : 'text-[#5B5FC7]'}`} />
              <Badge className="bg-[#E8E9FF] text-[#5B5FC7] text-xs">Agent</Badge>
            </div>
            {!isPreviewMode && (
              <div className="flex gap-1">
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-6 w-6 p-0"
                  onClick={() => onConnect(id)}
                >
                  <Link className="w-3 h-3" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-6 w-6 p-0"
                  onClick={() => onDelete(id)}
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
            )}
            {isPreviewMode && isExecuting && (
              <Play className="w-4 h-4 text-green-600 animate-pulse" />
            )}
          </div>
          
          <h4 className="mb-1 text-sm font-semibold text-[#374151]">{data.title}</h4>
          <p className="text-xs text-[#6B7280] mb-3">{data.description}</p>
          
          {!isPreviewMode && (
            <Button size="sm" variant="outline" className="w-full border-[#E5E7EB]">
              <Settings className="w-3 h-3 mr-1" />
              Configure
            </Button>
          )}
          
          {isExecuting && (
            <div className="mt-2 text-xs text-green-600 flex items-center gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              Executing...
            </div>
          )}
        </Card>
      )}
    </div>
  );
}