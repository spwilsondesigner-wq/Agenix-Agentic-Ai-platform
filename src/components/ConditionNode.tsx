import React, { useState } from 'react';
import { useDrag } from 'react-dnd';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { GitBranch, Trash2, Link, Settings, CheckCircle, XCircle, Edit } from 'lucide-react';

interface ConditionNodeProps {
  id: string;
  position: { x: number; y: number };
  data: {
    title: string;
    description: string;
    config?: any;
    prompt?: string;
  };
  onMove: (id: string, position: { x: number; y: number }) => void;
  onDelete: (id: string) => void;
  onConnect: (id: string) => void;
  onUpdate: (id: string, data: any) => void;
  isConnecting: boolean;
  isPreviewMode: boolean;
}

export function ConditionNode({ 
  id, 
  position, 
  data, 
  onMove, 
  onDelete, 
  onConnect,
  onUpdate,
  isConnecting,
  isPreviewMode
}: ConditionNodeProps) {
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [result, setResult] = useState<boolean | null>(null);
  const [isEditingPrompt, setIsEditingPrompt] = useState(false);
  const [promptText, setPromptText] = useState(data.prompt || '');

  const [{ isDragging }, drag] = useDrag({
    type: 'workflow-node',
    item: { id, position },
    canDrag: !isPreviewMode,
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  });

  React.useEffect(() => {
    if (isPreviewMode) {
      // Simulate condition evaluation
      const timer = setTimeout(() => {
        setIsEvaluating(true);
        setTimeout(() => {
          setIsEvaluating(false);
          setResult(Math.random() > 0.5); // Random true/false
        }, 1500);
      }, Math.random() * 1000);
      
      return () => clearTimeout(timer);
    } else {
      setResult(null);
      setIsEvaluating(false);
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
      <Card className={`w-48 p-4 cursor-move border-2 transition-all bg-white ${
        isConnecting ? 'border-[#5B5FC7] shadow-lg' : 'border-[#E5E7EB]'
      } ${isEvaluating ? 'border-yellow-400 bg-yellow-50' : ''} ${
        result === true ? 'border-green-400 bg-green-50' : ''
      } ${result === false ? 'border-red-400 bg-red-50' : ''}`}>
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2">
            <GitBranch className={`w-4 h-4 ${
              isEvaluating ? 'text-yellow-600' : 
              result === true ? 'text-green-600' :
              result === false ? 'text-red-600' : 'text-[#F97316]'
            }`} />
            <Badge className="bg-[#FEE2E2] text-[#DC2626] text-xs">Condition</Badge>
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
          {isPreviewMode && result !== null && (
            result ? (
              <CheckCircle className="w-4 h-4 text-green-600" />
            ) : (
              <XCircle className="w-4 h-4 text-red-600" />
            )
          )}
        </div>
        
        <h4 className="mb-1 text-sm font-semibold text-[#374151]">{data.title}</h4>
        
        {/* Show prompt if configured, otherwise show default description */}
        {data.prompt ? (
          <div className="text-xs mb-3 p-2 bg-[#F9FAFB] rounded text-[#6B7280] italic">
            "{data.prompt.substring(0, 60)}{data.prompt.length > 60 ? '...' : ''}"
          </div>
        ) : (
          <p className="text-xs text-[#6B7280] mb-3">{data.description}</p>
        )}
        
        {!isPreviewMode && (
          <Dialog open={isEditingPrompt} onOpenChange={setIsEditingPrompt}>
            <DialogTrigger asChild>
              <Button size="sm" variant="outline" className="w-full border-[#E5E7EB]">
                <Edit className="w-3 h-3 mr-1" />
                {data.prompt ? 'Edit Condition' : 'Set Condition'}
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Configure Condition</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="text-sm">Condition Logic</label>
                  <p className="text-xs text-[#6B7280] mb-2">
                    Describe the condition that should be evaluated (e.g., "If the value is greater than 100", "If the file exists", etc.)
                  </p>
                  <Textarea
                    value={promptText}
                    onChange={(e) => setPromptText(e.target.value)}
                    placeholder="Enter your condition logic here..."
                    className="min-h-[100px]"
                  />
                </div>
                <div className="flex gap-2">
                  <Button 
                    onClick={() => {
                      onUpdate(id, { ...data, prompt: promptText });
                      setIsEditingPrompt(false);
                    }}
                    className="flex-1 bg-[#5B5FC7] hover:bg-[#4A4FB5]"
                  >
                    Save Condition
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setPromptText(data.prompt || '');
                      setIsEditingPrompt(false);
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}
        
        {isEvaluating && (
          <div className="mt-2 text-xs text-yellow-600 flex items-center gap-1">
            <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
            Evaluating...
          </div>
        )}
        
        {result !== null && (
          <div className={`mt-2 text-xs flex items-center gap-1 ${
            result ? 'text-green-600' : 'text-red-600'
          }`}>
            <div className={`w-2 h-2 rounded-full ${
              result ? 'bg-green-500' : 'bg-red-500'
            }`}></div>
            {result ? 'Condition Met' : 'Condition Failed'}
          </div>
        )}
      </Card>
    </div>
  );
}