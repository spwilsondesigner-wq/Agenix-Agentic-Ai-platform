import React, { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { 
  Play, 
  Square, 
  RotateCcw, 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  Bot,
  GitBranch,
  ArrowRight,
  Settings,
  Download,
  Upload
} from 'lucide-react';
import { WorkflowNode, WorkflowConnection } from './WorkflowCanvas';

interface WorkflowExecutionProps {
  nodes: WorkflowNode[];
  connections: WorkflowConnection[];
}

interface ExecutionStep {
  id: string;
  nodeId: string;
  title: string;
  type: 'agent' | 'condition';
  status: 'pending' | 'running' | 'completed' | 'failed' | 'skipped';
  startTime?: Date;
  endTime?: Date;
  input?: string;
  output?: string;
  error?: string;
  logs: string[];
}

interface ExecutionRun {
  id: string;
  startTime: Date;
  endTime?: Date;
  status: 'running' | 'completed' | 'failed' | 'stopped';
  steps: ExecutionStep[];
  totalSteps: number;
  completedSteps: number;
}

const mockExecutionData: ExecutionRun[] = [
  {
    id: 'run-1',
    startTime: new Date(Date.now() - 300000), // 5 minutes ago
    endTime: new Date(Date.now() - 60000), // 1 minute ago
    status: 'completed',
    totalSteps: 4,
    completedSteps: 4,
    steps: [
      {
        id: 'step-1',
        nodeId: 'node-1',
        title: 'Data Processor',
        type: 'agent',
        status: 'completed',
        startTime: new Date(Date.now() - 300000),
        endTime: new Date(Date.now() - 280000),
        input: '{"data": ["item1", "item2", "item3"]}',
        output: '{"processed": ["ITEM1", "ITEM2", "ITEM3"]}',
        logs: ['Processing started', 'Converting to uppercase', 'Processing completed']
      },
      {
        id: 'step-2',
        nodeId: 'node-2',
        title: 'Check Count > 2',
        type: 'condition',
        status: 'completed',
        startTime: new Date(Date.now() - 280000),
        endTime: new Date(Date.now() - 270000),
        input: '{"processed": ["ITEM1", "ITEM2", "ITEM3"]}',
        output: '{"result": true, "count": 3}',
        logs: ['Evaluating condition: count > 2', 'Result: true']
      }
    ]
  },
  {
    id: 'run-2',
    startTime: new Date(Date.now() - 120000), // 2 minutes ago
    status: 'running',
    totalSteps: 4,
    completedSteps: 2,
    steps: [
      {
        id: 'step-3',
        nodeId: 'node-1',
        title: 'Data Processor',
        type: 'agent',
        status: 'completed',
        startTime: new Date(Date.now() - 120000),
        endTime: new Date(Date.now() - 100000),
        input: '{"data": ["test1", "test2"]}',
        output: '{"processed": ["TEST1", "TEST2"]}',
        logs: ['Processing started', 'Converting to uppercase', 'Processing completed']
      },
      {
        id: 'step-4',
        nodeId: 'node-2',
        title: 'Check Count > 2',
        type: 'condition',
        status: 'running',
        startTime: new Date(Date.now() - 100000),
        logs: ['Evaluating condition: count > 2']
      }
    ]
  }
];

export function WorkflowExecution({ nodes, connections }: WorkflowExecutionProps) {
  const [currentRun, setCurrentRun] = useState<ExecutionRun | null>(null);
  const [executionHistory, setExecutionHistory] = useState<ExecutionRun[]>(mockExecutionData);
  const [selectedRun, setSelectedRun] = useState<string>('');
  const [inputData, setInputData] = useState('{\n  "data": ["example1", "example2", "example3"]\n}');
  const [isExecuting, setIsExecuting] = useState(false);

  // Auto-select the most recent run
  useEffect(() => {
    if (executionHistory.length > 0 && !selectedRun) {
      setSelectedRun(executionHistory[0].id);
    }
  }, [executionHistory, selectedRun]);

  const selectedRunData = executionHistory.find(run => run.id === selectedRun);

  const handleStartExecution = () => {
    if (nodes.length === 0) return;

    setIsExecuting(true);
    const newRun: ExecutionRun = {
      id: `run-${Date.now()}`,
      startTime: new Date(),
      status: 'running',
      totalSteps: nodes.length,
      completedSteps: 0,
      steps: []
    };

    setCurrentRun(newRun);
    setExecutionHistory(prev => [newRun, ...prev]);
    setSelectedRun(newRun.id);

    // Simulate execution
    setTimeout(() => {
      setIsExecuting(false);
      setCurrentRun(null);
    }, 5000);
  };

  const handleStopExecution = () => {
    setIsExecuting(false);
    setCurrentRun(null);
  };

  const getStatusIcon = (status: ExecutionStep['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-red-600" />;
      case 'running':
        return <Clock className="w-4 h-4 text-blue-600 animate-spin" />;
      case 'skipped':
        return <AlertCircle className="w-4 h-4 text-yellow-600" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: ExecutionRun['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'failed':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'running':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'stopped':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const formatDuration = (start: Date, end?: Date) => {
    const endTime = end || new Date();
    const duration = Math.round((endTime.getTime() - start.getTime()) / 1000);
    
    if (duration < 60) {
      return `${duration}s`;
    } else {
      const minutes = Math.floor(duration / 60);
      const seconds = duration % 60;
      return `${minutes}m ${seconds}s`;
    }
  };

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Execution Controls */}
      <div className="p-4 border-b bg-card">
        <div className="flex items-center justify-between mb-4">
          <h2>Workflow Execution</h2>
          
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {}}
              disabled={isExecuting}
            >
              <Upload className="w-4 h-4 mr-2" />
              Import Data
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => {}}
              disabled={!selectedRunData || isExecuting}
            >
              <Download className="w-4 h-4 mr-2" />
              Export Results
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => {}}
              disabled={isExecuting}
            >
              <Settings className="w-4 h-4 mr-2" />
              Config
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Input Data */}
          <div className="lg:col-span-1">
            <label className="block text-sm mb-2">Input Data (JSON)</label>
            <Textarea
              value={inputData}
              onChange={(e) => setInputData(e.target.value)}
              placeholder="Enter JSON input data..."
              className="min-h-[120px] font-mono text-sm"
              disabled={isExecuting}
            />
          </div>

          {/* Execution Controls */}
          <div className="lg:col-span-1 flex flex-col justify-center">
            <div className="space-y-3">
              <div className="flex gap-2">
                <Button
                  onClick={handleStartExecution}
                  disabled={isExecuting || nodes.length === 0}
                  className="flex-1"
                >
                  <Play className="w-4 h-4 mr-2" />
                  {isExecuting ? 'Running...' : 'Run Workflow'}
                </Button>
                
                {isExecuting && (
                  <Button
                    variant="destructive"
                    onClick={handleStopExecution}
                  >
                    <Square className="w-4 h-4" />
                  </Button>
                )}
              </div>

              {nodes.length === 0 && (
                <p className="text-sm text-muted-foreground text-center">
                  Add agents to the canvas to enable execution
                </p>
              )}

              {currentRun && (
                <div className="text-center">
                  <Progress value={(currentRun.completedSteps / currentRun.totalSteps) * 100} className="mb-2" />
                  <p className="text-sm text-muted-foreground">
                    Step {currentRun.completedSteps} of {currentRun.totalSteps}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Execution History Selector */}
          <div className="lg:col-span-1">
            <label className="block text-sm mb-2">Execution History</label>
            <Select value={selectedRun} onValueChange={setSelectedRun}>
              <SelectTrigger>
                <SelectValue placeholder="Select execution run" />
              </SelectTrigger>
              <SelectContent>
                {executionHistory.map((run) => (
                  <SelectItem key={run.id} value={run.id}>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={getStatusColor(run.status)}>
                        {run.status}
                      </Badge>
                      <span>{run.startTime.toLocaleTimeString()}</span>
                      <span className="text-xs text-muted-foreground">
                        ({formatDuration(run.startTime, run.endTime)})
                      </span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Execution Details */}
      <div className="flex-1 overflow-hidden">
        {selectedRunData ? (
          <div className="h-full flex">
            {/* Steps Overview */}
            <div className="w-1/3 border-r">
              <div className="p-4 border-b">
                <h3>Execution Steps</h3>
                <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                  <span>Total: {selectedRunData.totalSteps}</span>
                  <span>Completed: {selectedRunData.completedSteps}</span>
                  <span>Duration: {formatDuration(selectedRunData.startTime, selectedRunData.endTime)}</span>
                </div>
              </div>
              
              <ScrollArea className="flex-1">
                <div className="p-4 space-y-3">
                  {selectedRunData.steps.map((step, index) => (
                    <Card key={step.id} className="p-3 cursor-pointer hover:bg-accent/50">
                      <div className="flex items-center gap-3">
                        <div className="flex-shrink-0">
                          {step.type === 'agent' ? (
                            <Bot className="w-4 h-4 text-blue-600" />
                          ) : (
                            <GitBranch className="w-4 h-4 text-purple-600" />
                          )}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-sm truncate">{step.title}</span>
                            {getStatusIcon(step.status)}
                          </div>
                          
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span>Step {index + 1}</span>
                            {step.startTime && (
                              <span>{formatDuration(step.startTime, step.endTime)}</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                  
                  {/* Future steps (not yet executed) */}
                  {Array.from({ length: selectedRunData.totalSteps - selectedRunData.steps.length }).map((_, index) => (
                    <Card key={`future-${index}`} className="p-3 opacity-50">
                      <div className="flex items-center gap-3">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <div className="flex-1">
                          <span className="text-sm text-muted-foreground">
                            Step {selectedRunData.steps.length + index + 1}
                          </span>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </div>

            {/* Step Details */}
            <div className="flex-1 flex flex-col">
              <div className="p-4 border-b">
                <h3>Step Details</h3>
                <p className="text-sm text-muted-foreground">
                  Select a step to view input, output, and logs
                </p>
              </div>
              
              <ScrollArea className="flex-1">
                <div className="p-4">
                  {selectedRunData.steps.length > 0 ? (
                    <div className="space-y-6">
                      {selectedRunData.steps.map((step) => (
                        <Card key={step.id} className="p-4">
                          <div className="flex items-center gap-2 mb-4">
                            {step.type === 'agent' ? (
                              <Bot className="w-5 h-5 text-blue-600" />
                            ) : (
                              <GitBranch className="w-5 h-5 text-purple-600" />
                            )}
                            <h4>{step.title}</h4>
                            {getStatusIcon(step.status)}
                          </div>

                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                            {/* Input */}
                            <div>
                              <h5 className="text-sm mb-2 flex items-center gap-2">
                                <ArrowRight className="w-4 h-4 rotate-180" />
                                Input
                              </h5>
                              <Card className="p-3 bg-muted/50">
                                <pre className="text-xs font-mono overflow-x-auto">
                                  {step.input || 'No input data'}
                                </pre>
                              </Card>
                            </div>

                            {/* Output */}
                            <div>
                              <h5 className="text-sm mb-2 flex items-center gap-2">
                                <ArrowRight className="w-4 h-4" />
                                Output
                              </h5>
                              <Card className="p-3 bg-muted/50">
                                <pre className="text-xs font-mono overflow-x-auto">
                                  {step.output || step.error || 'No output yet'}
                                </pre>
                              </Card>
                            </div>
                          </div>

                          {/* Logs */}
                          {step.logs.length > 0 && (
                            <div className="mt-4">
                              <h5 className="text-sm mb-2">Execution Logs</h5>
                              <Card className="p-3 bg-muted/50">
                                <div className="space-y-1">
                                  {step.logs.map((log, index) => (
                                    <div key={index} className="text-xs font-mono text-muted-foreground">
                                      {log}
                                    </div>
                                  ))}
                                </div>
                              </Card>
                            </div>
                          )}
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Clock className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-muted-foreground">No steps executed yet</p>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <Play className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
              <h3 className="mb-2 text-muted-foreground">No Executions Yet</h3>
              <p className="text-sm text-muted-foreground">
                Run your workflow to see execution details
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}