import React, { useState } from 'react';
import { 
  X, 
  Play, 
  Check, 
  Clock, 
  Upload,
  FileText,
  Settings,
  Sparkles,
  MessageSquare,
  Send,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  Share2,
  Edit,
  Bot
} from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';

interface AgentPreviewModernProps {
  agentData: {
    editMode: 'automatic' | 'manual';
    agentType: 'single' | 'multiple';
    agentTitle: string;
    category: string;
    functionDesc: string;
    provider: string;
    llm: string;
    toolMode: 'local' | 'mcf';
    enableChat: 'yes' | 'no';
    uploadDocuments: boolean;
    dataSources: string[];
  };
  onCreateNew: () => void;
  onRequestApproval: () => void;
  onEdit: () => void;
}

export function AgentPreviewModern({ agentData, onCreateNew, onRequestApproval, onEdit }: AgentPreviewModernProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'test' | 'yaml'>('overview');
  const [uploadFiles, setUploadFiles] = useState<string[]>([]);
  const [urlInput, setUrlInput] = useState('');
  const [testInput, setTestInput] = useState('');
  const [generatedResult, setGeneratedResult] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showConfig, setShowConfig] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{role: 'user' | 'agent', message: string}>>([]);
  const [chatInput, setChatInput] = useState('');

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const fileNames = Array.from(files).map(file => file.name);
      setUploadFiles([...uploadFiles, ...fileNames]);
    }
  };

  const handleAddUrl = () => {
    if (urlInput.trim()) {
      setUploadFiles([...uploadFiles, urlInput]);
      setUrlInput('');
    }
  };

  const handleRemoveFile = (index: number) => {
    setUploadFiles(uploadFiles.filter((_, i) => i !== index));
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    setGeneratedResult('');
    
    setTimeout(() => {
      setGeneratedResult(`✓ Agent initialized successfully\n✓ Loaded ${agentData.dataSources.length} data sources\n✓ Connected to ${agentData.provider} - ${agentData.llm}\n\nAgent Response:\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\nBased on the provided configuration, your ${agentData.agentType} agent "${agentData.agentTitle}" is ready to assist with ${agentData.category} tasks.\n\nFunction: ${agentData.functionDesc}\n\nThe agent is configured with:\n- Provider: ${agentData.provider}\n- Model: ${agentData.llm}\n- Tool Mode: ${agentData.toolMode}\n- Chat Enabled: ${agentData.enableChat}\n\nYou can now test the agent with your own inputs or request approval to deploy it.`);
      setIsGenerating(false);
    }, 2000);
  };

  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    
    setChatMessages([...chatMessages, 
      { role: 'user', message: chatInput },
      { role: 'agent', message: `I understand you're asking about: "${chatInput}". As a ${agentData.category} agent, I'm here to help you with tasks related to ${agentData.functionDesc}` }
    ]);
    setChatInput('');
  };

  const copyYaml = () => {
    const yaml = generateYaml();
    navigator.clipboard.writeText(yaml);
  };

  const generateYaml = () => {
    return `agent:
  edit_mode: ${agentData.editMode}
  type: ${agentData.agentType}
  title: "${agentData.agentTitle}"
  category: "${agentData.category}"
  function: "${agentData.functionDesc}"
  provider: "${agentData.provider}"
  llm: "${agentData.llm}"
  tool_mode: ${agentData.toolMode}
  enable_chat: ${agentData.enableChat}
  upload_documents: ${agentData.uploadDocuments}
  data_sources:
${agentData.dataSources.map(source => `    - "${source}"`).join('\n')}`;
  };

  return (
    <div className="h-full overflow-auto bg-background">
      <div className="max-w-[1400px] mx-auto px-8 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <span>Agents</span>
          <span>{'>'}</span>
          <span>Create Agent</span>
          <span>{'>'}</span>
          <span className="text-foreground font-medium">Preview</span>
        </div>

        {/* Header Card */}
        <div className="bg-card border border-border rounded-lg p-6 mb-6 shadow-sm">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-semibold text-foreground">
                  {agentData.agentTitle || 'Untitled Agent'}
                </h1>
                <span className="px-3 py-1 bg-orange-100 text-orange-700 text-xs font-medium rounded-full">
                  Draft
                </span>
                {agentData.agentType === 'single' ? (
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                    Single Agent
                  </span>
                ) : (
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded-full">
                    Multi Agent
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground mb-4 max-w-2xl">
                {agentData.functionDesc || 'No description provided'}
              </p>
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <Settings className="w-4 h-4 text-muted-foreground" />
                  <span className="text-foreground">
                    <span className="font-medium">Provider:</span> {agentData.provider || 'Not set'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-muted-foreground" />
                  <span className="text-foreground">
                    <span className="font-medium">Model:</span> {agentData.llm || 'Not set'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-muted-foreground" />
                  <span className="text-foreground">
                    <span className="font-medium">Category:</span> {agentData.category || 'Not set'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-foreground">
                    Created {new Date().toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={onEdit}
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit
              </Button>
              <Button
                variant="outline"
                size="sm"
              >
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 border-b border-border mb-6">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'overview'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('test')}
            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'test'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            Test & Preview
          </button>
          <button
            onClick={() => setActiveTab('yaml')}
            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'yaml'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            Configuration (YAML)
          </button>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-3 gap-6">
            {/* Left Column - Configuration Details */}
            <div className="col-span-2 space-y-6">
              {/* Agent Configuration Card */}
              <div className="bg-white border border-[#E5E7EB] rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-[#111827]">Agent Configuration</h3>
                  <button
                    onClick={() => setShowConfig(!showConfig)}
                    className="text-sm text-[#5B5FC7] hover:text-[#4A4FB0] flex items-center gap-1"
                  >
                    {showConfig ? (
                      <>
                        <ChevronUp className="w-4 h-4" />
                        Hide Details
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-4 h-4" />
                        Show Details
                      </>
                    )}
                  </button>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-xs text-[#6B7280] mb-1">Edit Mode</Label>
                    <p className="text-sm font-medium text-[#111827] capitalize">{agentData.editMode}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-[#6B7280] mb-1">Agent Type</Label>
                    <p className="text-sm font-medium text-[#111827] capitalize">{agentData.agentType}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-[#6B7280] mb-1">Tool Mode</Label>
                    <p className="text-sm font-medium text-[#111827]">{agentData.toolMode === 'local' ? 'Local Tools' : 'MCF Server'}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-[#6B7280] mb-1">Chat Enabled</Label>
                    <p className="text-sm font-medium text-[#111827]">{agentData.enableChat === 'yes' ? 'Yes' : 'No'}</p>
                  </div>
                </div>

                {showConfig && (
                  <div className="mt-4 pt-4 border-t border-[#E5E7EB]">
                    <div className="space-y-3">
                      <div>
                        <Label className="text-xs text-[#6B7280] mb-1">Function Description</Label>
                        <p className="text-sm text-[#374151]">{agentData.functionDesc}</p>
                      </div>
                      <div>
                        <Label className="text-xs text-[#6B7280] mb-1">Upload Documents</Label>
                        <p className="text-sm text-[#374151]">{agentData.uploadDocuments ? 'Enabled' : 'Disabled'}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Data Sources Card */}
              <div className="bg-white border border-[#E5E7EB] rounded-lg p-6">
                <h3 className="text-lg font-semibold text-[#111827] mb-4">Data Sources</h3>
                <div className="space-y-2">
                  {agentData.dataSources.length > 0 ? (
                    agentData.dataSources.map((source, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 p-3 bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg"
                      >
                        <FileText className="w-4 h-4 text-[#6B7280]" />
                        <span className="text-sm text-[#374151] flex-1">{source}</span>
                        <Check className="w-4 h-4 text-[#10B981]" />
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-[#6B7280]">No data sources added</p>
                  )}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-gradient-to-br from-[#EEF2FF] to-[#E0E7FF] border border-[#C7D2FE] rounded-lg p-6">
                <h3 className="text-lg font-semibold text-[#111827] mb-2">Ready to Deploy?</h3>
                <p className="text-sm text-[#6B7280] mb-4">
                  Your agent is configured and ready. Test it in the preview tab or submit for approval.
                </p>
                <div className="flex items-center gap-3">
                  <Button
                    onClick={onRequestApproval}
                    className="bg-[#5B5FC7] hover:bg-[#4A4FB0] text-white"
                  >
                    <Check className="w-4 h-4 mr-2" />
                    Request for Approval
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setActiveTab('test')}
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Test Agent
                  </Button>
                </div>
              </div>
            </div>

            {/* Right Column - Stats & Info */}
            <div className="space-y-6">
              {/* Stats Card */}
              <div className="bg-white border border-[#E5E7EB] rounded-lg p-6">
                <h3 className="text-sm font-semibold text-[#111827] mb-4">Agent Stats</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-[#6B7280]">Configuration</span>
                      <span className="text-xs font-medium text-[#10B981]">Complete</span>
                    </div>
                    <div className="h-2 bg-[#F3F4F6] rounded-full overflow-hidden">
                      <div className="h-full bg-[#10B981] w-full"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-[#6B7280]">Data Sources</span>
                      <span className="text-xs font-medium text-[#111827]">{agentData.dataSources.length} added</span>
                    </div>
                    <div className="h-2 bg-[#F3F4F6] rounded-full overflow-hidden">
                      <div className="h-full bg-[#5B5FC7]" style={{width: `${Math.min(agentData.dataSources.length * 20, 100)}%`}}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-[#6B7280]">Testing</span>
                      <span className="text-xs font-medium text-[#F59E0B]">Pending</span>
                    </div>
                    <div className="h-2 bg-[#F3F4F6] rounded-full overflow-hidden">
                      <div className="h-full bg-[#F59E0B] w-0"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Model Info Card */}
              <div className="bg-white border border-[#E5E7EB] rounded-lg p-6">
                <h3 className="text-sm font-semibold text-[#111827] mb-4">Model Information</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#5B5FC7] to-[#4A4FB0] rounded-lg flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-[#111827] mb-1">{agentData.llm || 'No model selected'}</p>
                      <p className="text-xs text-[#6B7280]">Powered by {agentData.provider || 'Unknown provider'}</p>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-[#E5E7EB]">
                    <p className="text-xs text-[#6B7280] mb-2">Capabilities</p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 bg-[#F3F4F6] text-xs text-[#374151] rounded">Text Generation</span>
                      <span className="px-2 py-1 bg-[#F3F4F6] text-xs text-[#374151] rounded">Context Aware</span>
                      {agentData.enableChat === 'yes' && (
                        <span className="px-2 py-1 bg-[#F3F4F6] text-xs text-[#374151] rounded">Chat Interface</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="bg-white border border-[#E5E7EB] rounded-lg p-6">
                <h3 className="text-sm font-semibold text-[#111827] mb-3">Quick Actions</h3>
                <div className="space-y-2">
                  <button className="w-full text-left px-3 py-2 text-sm text-[#374151] hover:bg-[#F9FAFB] rounded-md transition-colors">
                    Export Configuration
                  </button>
                  <button className="w-full text-left px-3 py-2 text-sm text-[#374151] hover:bg-[#F9FAFB] rounded-md transition-colors">
                    Duplicate Agent
                  </button>
                  <button 
                    onClick={onCreateNew}
                    className="w-full text-left px-3 py-2 text-sm text-[#374151] hover:bg-[#F9FAFB] rounded-md transition-colors"
                  >
                    Create New Agent
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Test & Preview Tab */}
        {activeTab === 'test' && (
          <div className="bg-white border border-[#E5E7EB] rounded-lg p-8">
            {/* Agent Header */}
            <div className="flex items-start gap-4 mb-8 pb-6 border-b border-[#E5E7EB]">
              <div className="w-16 h-16 bg-gradient-to-br from-[#EEF2FF] to-[#E0E7FF] border border-[#C7D2FE] rounded-lg flex items-center justify-center flex-shrink-0">
                <Bot className="w-8 h-8 text-[#5B5FC7]" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-semibold text-[#111827] mb-1">
                  {agentData.agentTitle || 'Name of the Agent comes here'}
                </h2>
                <p className="text-sm text-[#6B7280] mb-2">
                  {agentData.functionDesc || 'Smart research from verified resources'}
                </p>
                <div className="flex items-center gap-4 text-xs text-[#6B7280]">
                  <span><span className="font-medium">Provider:</span> {agentData.provider || 'Selected Provider'}</span>
                  <span><span className="font-medium">LLM:</span> {agentData.llm || 'Selected LLM name'}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="gap-2">
                  <FileText className="w-4 h-4" />
                  2
                </Button>
                <Button variant="outline" size="sm">
                  <Clock className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <Settings className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Execution Area */}
            <div className="max-w-3xl mx-auto">
              {/* File Upload Section - Only show if uploadDocuments is true */}
              {agentData.uploadDocuments && (
                <div className="mb-6">
                  <div 
                    onClick={() => document.getElementById('execution-file-upload')?.click()}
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
                    id="execution-file-upload"
                    accept=".doc,.docx,.xls,.xlsx,.csv,.pdf"
                  />

                  {/* Uploaded Files List */}
                  {uploadFiles.length > 0 && (
                    <div className="mt-4 space-y-2">
                      {uploadFiles.map((file, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg"
                        >
                          <div className="flex items-center gap-3">
                            <FileText className="w-4 h-4 text-[#6B7280]" />
                            <div>
                              <p className="text-sm font-medium text-[#374151]">{file}</p>
                              <p className="text-xs text-[#6B7280]">Mar 15, 2025</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="secondary" className="text-xs">PDF</Badge>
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
                </div>
              )}

              {/* Question Input and Run Button */}
              <div className="space-y-4">
                {/* Ask Question - Only show if enableChat is 'yes' */}
                {agentData.enableChat === 'yes' && (
                  <div className="flex gap-3 items-end">
                    <div className="flex-1">
                      <Input
                        placeholder="Ask your Question"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleGenerate();
                          }
                        }}
                        className="h-11"
                      />
                    </div>
                    <Button
                      onClick={handleGenerate}
                      disabled={isGenerating}
                      className="h-11 px-8 bg-[#5B5FC7] hover:bg-[#4A4FB0] text-white"
                    >
                      {isGenerating ? 'Running...' : 'Run Agent'}
                    </Button>
                  </div>
                )}

                {/* If no chat but has upload, show centered Run Agent button */}
                {agentData.enableChat === 'no' && agentData.uploadDocuments && (
                  <div className="flex justify-center">
                    <Button
                      onClick={handleGenerate}
                      disabled={isGenerating}
                      className="px-12 py-3 bg-[#5B5FC7] hover:bg-[#4A4FB0] text-white"
                    >
                      {isGenerating ? 'Running...' : 'Run Agent'}
                    </Button>
                  </div>
                )}
              </div>

              {/* Response Area */}
              {(generatedResult || isGenerating) && (
                <div className="mt-8 p-6 bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg min-h-[200px]">
                  {isGenerating ? (
                    <div className="flex items-center justify-center py-12">
                      <div className="text-center">
                        <div className="w-12 h-12 border-4 border-[#E5E7EB] border-t-[#5B5FC7] rounded-full animate-spin mx-auto mb-3"></div>
                        <p className="text-sm font-medium text-[#374151]">Processing...</p>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-sm font-semibold text-[#111827]">Agent Response</h4>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => navigator.clipboard.writeText(generatedResult)}
                        >
                          <Copy className="w-3 h-3 mr-2" />
                          Copy
                        </Button>
                      </div>
                      <pre className="text-sm text-[#374151] whitespace-pre-wrap leading-relaxed">
                        {generatedResult}
                      </pre>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* YAML Tab */}
        {activeTab === 'yaml' && (
          <div className="bg-white border border-[#E5E7EB] rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-[#111827]">Agent Configuration (YAML)</h3>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={copyYaml}
                >
                  <Copy className="w-4 h-4 mr-2" />
                  Copy
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </div>
            </div>

            <div className="bg-[#1E293B] rounded-lg p-6 overflow-x-auto">
              <pre className="text-sm text-[#E2E8F0] font-mono leading-relaxed">
                {generateYaml()}
              </pre>
            </div>

            <div className="mt-6 p-4 bg-[#EEF2FF] border border-[#C7D2FE] rounded-lg">
              <p className="text-sm text-[#374151]">
                <strong className="text-[#111827]">Note:</strong> This YAML configuration can be used to recreate or deploy this agent in different environments.
              </p>
            </div>
          </div>
        )}

        {/* Bottom Action Bar */}
        <div className="sticky bottom-0 mt-8 bg-white border border-[#E5E7EB] rounded-lg p-4 shadow-lg">
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={onCreateNew}
            >
              + Create New Agent
            </Button>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                onClick={onEdit}
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit Configuration
              </Button>
              <Button
                onClick={onRequestApproval}
                className="bg-[#5B5FC7] hover:bg-[#4A4FB0] text-white"
              >
                <Check className="w-4 h-4 mr-2" />
                Request for Approval
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}