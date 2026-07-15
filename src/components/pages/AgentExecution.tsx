import React, { useState } from 'react';
import { 
  X, 
  Upload,
  FileText,
  Clock,
  Settings,
  Bot,
  Copy,
  ArrowLeft,
  Send,
  History,
  Edit,
  Database,
  Trash2,
  Info,
  Loader2,
  CheckCircle2,
  Circle,
  Search,
  FileSearch,
  Sparkles,
  Paperclip,
  Plus
} from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { ProviderLLMDialog } from './ProviderLLMDialog';
import { DataSourceDialog } from './DataSourceDialog';
import { HistoryDialog } from './HistoryDialog';

interface Message {
  id: string;
  type: 'user' | 'agent' | 'system' | 'execution';
  content: string;
  timestamp: string;
  agentName?: string;
  executionSteps?: ExecutionStep[];
  isExecuting?: boolean;
}

interface ExecutionStep {
  id: string;
  label: string;
  status: 'pending' | 'running' | 'completed' | 'error';
  duration?: string;
  details?: string;
}

interface AgentExecutionProps {
  agent: {
    id: string;
    name: string;
    description: string;
    organization: string;
    runs: number;
    uploadDocuments?: boolean;
    enableChat?: boolean;
    provider?: string;
    llm?: string;
  };
  onBack: () => void;
}

export function AgentExecution({ agent, onBack }: AgentExecutionProps) {
  const [uploadFiles, setUploadFiles] = useState<string[]>([]);
  const [messageInput, setMessageInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'system',
      content: "Welcome! What are we going to work on today! Let's Finish them.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [isExecuting, setIsExecuting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showHistory, setShowHistory] = useState(false);
  const [showProviderDialog, setShowProviderDialog] = useState(false);
  const [showDataSourceDialog, setShowDataSourceDialog] = useState(false);
  const [currentProvider, setCurrentProvider] = useState(agent.provider || 'OpenAI');
  const [currentLLM, setCurrentLLM] = useState(agent.llm || 'GPT-4');

  const uploadDocuments = agent.uploadDocuments !== undefined ? agent.uploadDocuments : true;
  const enableChat = agent.enableChat !== undefined ? agent.enableChat : true;

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const fileNames = Array.from(files).map(file => file.name);
      setUploadFiles([...uploadFiles, ...fileNames]);
    }
  };

  const handleRemoveFile = (index: number) => {
    setUploadFiles(uploadFiles.filter((_, i) => i !== index));
  };

  const getCurrentTime = () => {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const handleExecute = () => {
    if (!messageInput.trim() && uploadFiles.length === 0) return;

    const userInput = messageInput.trim();

    // Add user message if there's input
    if (userInput) {
      const userMessage: Message = {
        id: Date.now().toString(),
        type: 'user',
        content: userInput,
        timestamp: getCurrentTime()
      };
      setMessages(prev => [...prev, userMessage]);
      setMessageInput('');
    }

    // Start execution
    setIsExecuting(true);
    
    // Create execution message with steps
    const executionId = (Date.now() + 1).toString();
    const executionSteps: ExecutionStep[] = [
      { id: '1', label: 'Analyzing query', status: 'pending', details: 'Understanding your request...' },
      { id: '2', label: 'Searching knowledge base', status: 'pending', details: 'Finding relevant information...' },
      { id: '3', label: 'Processing documents', status: 'pending', details: 'Analyzing uploaded files...' },
      { id: '4', label: 'Generating response', status: 'pending', details: 'Creating detailed answer...' },
    ];

    // Add execution message
    const executionMessage: Message = {
      id: executionId,
      type: 'execution',
      content: 'Processing your request...',
      timestamp: getCurrentTime(),
      agentName: agent.name,
      executionSteps: executionSteps,
      isExecuting: true
    };
    
    setMessages(prev => [...prev, executionMessage]);

    // Simulate step-by-step execution
    let currentStep = 0;
    const stepInterval = setInterval(() => {
      if (currentStep < executionSteps.length) {
        // Update current step to running
        executionSteps[currentStep].status = 'running';
        setMessages(prev => prev.map(msg => 
          msg.id === executionId 
            ? { ...msg, executionSteps: [...executionSteps], content: executionSteps[currentStep].details || 'Processing...' }
            : msg
        ));

        // After a delay, mark as completed and move to next
        setTimeout(() => {
          executionSteps[currentStep].status = 'completed';
          executionSteps[currentStep].duration = `${(Math.random() * 2 + 0.5).toFixed(1)}s`;
          setMessages(prev => prev.map(msg => 
            msg.id === executionId 
              ? { ...msg, executionSteps: [...executionSteps] }
              : msg
          ));
          currentStep++;
        }, 1500);
      } else {
        clearInterval(stepInterval);
        
        // Mark execution message as complete
        setMessages(prev => prev.map(msg => 
          msg.id === executionId 
            ? { ...msg, isExecuting: false, content: 'Analysis complete' }
            : msg
        ));

        // Add final response
        setTimeout(() => {
          const responseMessage: Message = {
            id: (Date.now() + 2).toString(),
            type: 'agent',
            content: `Based on your query "${userInput || 'your request'}", I can help you with ${agent.description.toLowerCase()}. Here's what I found:\n\n• Configuration options have been analyzed\n• Relevant documentation has been reviewed\n• Best practices have been identified\n\nWhat specific area would you like to explore further?`,
            timestamp: getCurrentTime(),
            agentName: agent.name
          };
          setMessages(prev => [...prev, responseMessage]);
          setIsExecuting(false);
        }, 800);
      }
    }, 2000);
  };

  const formatTime = (timestamp: string) => {
    return timestamp;
  };

  return (
    <div className="h-full flex flex-col bg-[#FAFBFC]">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E7EB] px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-sm text-[#6B7280] hover:text-[#111827] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Agents
            </button>
            <Settings className="w-5 h-5 text-[#6B7280]" />
          </div>

          <div className="flex items-center gap-3">
            <Button 
              variant="outline" 
              size="sm" 
              className="gap-2"
              onClick={() => setShowHistory(!showHistory)}
            >
              <History className="w-4 h-4" />
              View History ({messages.length - 1})
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="gap-2"
              onClick={() => setShowDataSourceDialog(true)}
            >
              <Database className="w-4 h-4" />
              Data Source
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="gap-2"
              onClick={() => setShowProviderDialog(true)}
            >
              <Edit className="w-4 h-4" />
              Edit Provider
            </Button>
          </div>
        </div>

        {/* Agent Title */}
        <div className="mt-4">
          <h1 className="text-xl font-semibold text-[#111827] mb-1">
            {agent.name}
          </h1>
          <p className="text-sm text-[#6B7280]">{agent.description}</p>
          <div className="flex items-center gap-4 mt-2 text-xs text-[#6B7280]">
            <span><span className="font-medium">Provider:</span> {currentProvider}</span>
            <span><span className="font-medium">LLM:</span> {currentLLM}</span>
          </div>
        </div>
      </div>

      {/* Progress Bar - Show when executing */}
      {isExecuting && (
        <div className="px-6 py-4 border-b border-[#E5E7EB]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-[#111827]">Agent Progress</span>
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-[#111827]">{progress}%</span>
              <span className="text-sm text-[#6B7280]">Executing...</span>
            </div>
          </div>
          <div className="w-full bg-[#E5E7EB] rounded-full h-2">
            <div 
              className="bg-[#111827] h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden flex">
        {/* Messages Area */}
        <div className="flex-1 flex flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-6 py-6">
            <div className="max-w-3xl mx-auto space-y-4">
              {/* Today Label */}
              <div className="flex items-center justify-center">
                <span className="px-3 py-1 bg-[#F3F4F6] text-xs text-[#6B7280] rounded-full">
                  Today
                </span>
              </div>

              {/* Messages */}
              {messages.map((message) => (
                <div key={message.id}>
                  {message.type === 'system' && (
                    <div className="flex items-start gap-3 bg-[#EFF6FF] border border-[#DBEAFE] rounded-lg p-4">
                      <Info className="w-5 h-5 text-[#3B82F6] flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-sm text-[#1E40AF]">{message.content}</p>
                      </div>
                    </div>
                  )}

                  {message.type === 'agent' && (
                    <>
                      <div className="pl-6">
                        {message.agentName && (
                          <p className="text-xs font-medium text-[#5B5FC7] mb-2">
                            {message.agentName}
                          </p>
                        )}
                        <div className="text-sm text-[#374151] whitespace-pre-wrap">
                          {message.content}
                        </div>
                        <p className="text-xs text-[#9CA3AF] mt-2">{message.timestamp}</p>
                      </div>
                      
                      {/* Add More Context Card - Option 4 */}
                      <div className="pl-6 mt-3">
                        <button
                          onClick={() => document.getElementById('context-file-upload')?.click()}
                          className="inline-flex items-center gap-2 px-4 py-2 bg-[#F9FAFB] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-sm text-[#6B7280] hover:text-[#5B5FC7] transition-colors"
                        >
                          <Paperclip className="w-4 h-4" />
                          <span>Need more details? Add documents</span>
                        </button>
                      </div>
                    </>
                  )}

                  {message.type === 'user' && (
                    <div className="flex justify-end pr-6">
                      <div className="max-w-[70%]">
                        <div className="bg-[#5B5FC7] text-white rounded-lg p-4">
                          <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                          <p className="text-xs text-[#C7D2FE] mt-2">{message.timestamp}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {message.type === 'execution' && (
                    <div className="pl-6">
                      <div className="bg-gradient-to-r from-[#F3F4F6] to-[#F9FAFB] rounded-lg p-4 border border-[#E5E7EB]">
                        {message.agentName && (
                          <p className="text-xs font-medium text-[#5B5FC7] mb-2">
                            {message.agentName}
                          </p>
                        )}
                        <div className="flex items-center gap-2 mb-3">
                          {message.isExecuting ? (
                            <Loader2 className="w-4 h-4 text-[#5B5FC7] animate-spin" />
                          ) : (
                            <CheckCircle2 className="w-4 h-4 text-green-600" />
                          )}
                          <p className="text-sm font-medium text-[#374151]">{message.content}</p>
                        </div>
                        {message.executionSteps && message.executionSteps.length > 0 && (
                          <div className="space-y-2 mt-3 pl-2 border-l-2 border-[#E5E7EB]">
                            {message.executionSteps.map((step, index) => (
                              <div key={step.id} className="flex items-center gap-3 pl-3">
                                {step.status === 'completed' && (
                                  <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                                )}
                                {step.status === 'running' && (
                                  <Loader2 className="w-4 h-4 text-[#5B5FC7] animate-spin flex-shrink-0" />
                                )}
                                {step.status === 'pending' && (
                                  <Circle className="w-4 h-4 text-[#9CA3AF] flex-shrink-0" />
                                )}
                                <div className="flex-1">
                                  <div className="flex items-center justify-between">
                                    <span className={`text-sm ${
                                      step.status === 'completed' ? 'text-[#374151]' :
                                      step.status === 'running' ? 'text-[#5B5FC7] font-medium' :
                                      'text-[#9CA3AF]'
                                    }`}>
                                      {step.label}
                                    </span>
                                    {step.duration && (
                                      <span className="text-xs text-[#6B7280]">{step.duration}</span>
                                    )}
                                  </div>
                                  {step.status === 'running' && step.details && (
                                    <p className="text-xs text-[#6B7280] mt-0.5">{step.details}</p>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                        <p className="text-xs text-[#9CA3AF] mt-3">{message.timestamp}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {/* File Upload Area - Show if uploadDocuments is true */}
              {uploadDocuments && messages.length <= 3 && (
                <div className="mt-8">
                  <div 
                    onClick={() => document.getElementById('agent-file-upload')?.click()}
                    className="border-2 border-dashed border-[#5B5FC7] rounded-lg p-8 bg-[#FAFAFF] hover:bg-[#F5F5FF] transition-colors cursor-pointer"
                  >
                    <div className="text-center">
                      <div className="w-12 h-12 bg-white border border-[#E5E7EB] rounded-lg flex items-center justify-center mx-auto mb-3">
                        <Upload className="w-6 h-6 text-[#5B5FC7]" />
                      </div>
                      <p className="text-sm font-medium text-[#5B5FC7] mb-1">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-xs text-[#6B7280]">
                        Upload only on Doc, Xls, CSV, Pdf format
                      </p>
                    </div>
                  </div>
                  <input
                    type="file"
                    multiple
                    onChange={handleFileUpload}
                    className="hidden"
                    id="agent-file-upload"
                    accept=".doc,.docx,.xls,.xlsx,.csv,.pdf"
                  />

                  {/* Uploaded Files */}
                  {uploadFiles.length > 0 && (
                    <div className="mt-4 space-y-2">
                      {uploadFiles.map((file, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 bg-white border border-[#E5E7EB] rounded-lg"
                        >
                          <div className="flex items-center gap-3">
                            <FileText className="w-4 h-4 text-[#6B7280]" />
                            <div>
                              <p className="text-sm font-medium text-[#374151]">{file}</p>
                              <p className="text-xs text-[#9CA3AF]">Mar 15, 2025</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="secondary" className="text-xs bg-[#F3F4F6] text-[#374151]">
                              {file.split('.').pop()?.toUpperCase() || 'PDF'}
                            </Badge>
                            <button
                              type="button"
                              onClick={() => handleRemoveFile(index)}
                              className="hover:text-red-600 transition-colors"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Execute Button - Centered when files uploaded */}
                  {uploadFiles.length > 0 && !enableChat && (
                    <div className="flex justify-center mt-6">
                      <Button
                        onClick={handleExecute}
                        disabled={isExecuting}
                        className="px-12 h-11 bg-[#5B5FC7] hover:bg-[#4A4FB0] text-white"
                      >
                        {isExecuting ? 'Executing...' : 'Execute'}
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Input Area */}
          <div className="border-t border-[#E5E7EB] px-6 py-4 bg-white">
            {/* Show uploaded files in input area if any */}
            {uploadFiles.length > 0 && (
              <div className="mb-3 flex flex-wrap gap-2">
                {uploadFiles.map((file, index) => (
                  <div
                    key={index}
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-xs"
                  >
                    <FileText className="w-3 h-3 text-[#6B7280]" />
                    <span className="text-[#374151]">{file}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveFile(index)}
                      className="text-[#6B7280] hover:text-red-600 transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            
            <div className="flex items-center gap-3">
              {/* Paperclip Button - Option 1 */}
              <button
                type="button"
                onClick={() => document.getElementById('context-file-upload')?.click()}
                className="flex-shrink-0 w-10 h-10 flex items-center justify-center text-[#6B7280] hover:text-[#5B5FC7] hover:bg-[#F3F4F6] rounded-lg transition-colors"
              >
                <Paperclip className="w-5 h-5" />
              </button>
              
              <Input
                placeholder="Describe your issue..."
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleExecute();
                  }
                }}
                className="flex-1 bg-[#F9FAFB] border-[#E5E7EB]"
              />
              <Button
                onClick={handleExecute}
                disabled={isExecuting || (!messageInput.trim() && uploadFiles.length === 0)}
                className="bg-[#5B5FC7] hover:bg-[#4A4FB0] text-white h-10 w-10 p-0"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Hidden file inputs */}
      <input
        type="file"
        multiple
        onChange={handleFileUpload}
        className="hidden"
        id="context-file-upload"
        accept=".doc,.docx,.xls,.xlsx,.csv,.pdf"
      />

      {/* Dialogs */}
      <ProviderLLMDialog
        isOpen={showProviderDialog}
        onClose={() => setShowProviderDialog(false)}
        currentProvider={currentProvider}
        currentLLM={currentLLM}
        onApply={(provider, llm, setAsDefault) => {
          setCurrentProvider(provider);
          setCurrentLLM(llm);
          if (setAsDefault) {
            // Handle set as default logic
          }
        }}
      />
      <DataSourceDialog
        isOpen={showDataSourceDialog}
        onClose={() => setShowDataSourceDialog(false)}
        onApply={(selectedDocs) => {
          // Handle selected documents
          console.log('Selected documents:', selectedDocs);
        }}
      />
      <HistoryDialog
        isOpen={showHistory}
        onClose={() => setShowHistory(false)}
        agentName={agent.name}
        messages={messages}
      />
    </div>
  );
}