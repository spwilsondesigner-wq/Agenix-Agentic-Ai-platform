import React, { useState } from 'react';
import { X, Play } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Checkbox } from '../ui/checkbox';

interface AgentPreviewProps {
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
}

export function AgentPreview({ agentData, onCreateNew, onRequestApproval }: AgentPreviewProps) {
  const [activeTab, setActiveTab] = useState<'preview' | 'yaml'>('preview');
  const [uploadFiles, setUploadFiles] = useState<string[]>([]);
  const [urlInput, setUrlInput] = useState('');
  const [generatedResult, setGeneratedResult] = useState('');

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
    setGeneratedResult('Generating agent preview...\n\nAgent configuration:\n' + JSON.stringify(agentData, null, 2));
  };

  return (
    <div className="h-full flex overflow-hidden bg-[#FAFBFC]">
      {/* Left Panel - Form Preview */}
      <div className="w-[480px] border-r border-[#E5E7EB] bg-white overflow-auto">
        <div className="px-6 py-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-6">
            <span>Agents</span>
            <span>{'>'}</span>
            <span className="text-[#111827] font-medium">Create Agent</span>
          </div>

          {/* Form Display */}
          <div className="space-y-6">
            {/* Agent Edit Mode */}
            <div className="space-y-3">
              <Label className="text-sm font-medium text-[#111827]">Agent Edit Mode</Label>
              <RadioGroup value={agentData.editMode} disabled>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="automatic" id="automatic" />
                    <Label htmlFor="automatic" className="text-sm text-[#374151] font-normal">
                      Automatic
                    </Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="manual" id="manual" />
                    <Label htmlFor="manual" className="text-sm text-[#374151] font-normal">
                      Manual Edit
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            </div>

            {/* Agent Type */}
            <div className="space-y-3">
              <Label className="text-sm font-medium text-[#111827]">Agent Type</Label>
              <RadioGroup value={agentData.agentType} disabled>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="single" id="single" />
                    <Label htmlFor="single" className="text-sm text-[#374151] font-normal">
                      Single Agent
                    </Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="multiple" id="multiple" />
                    <Label htmlFor="multiple" className="text-sm text-[#374151] font-normal">
                      Multiple Agents
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            </div>

            {/* Agent Title */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-[#111827]">Agent Title*</Label>
              <Input value={agentData.agentTitle} disabled className="bg-[#F9FAFB]" />
            </div>

            {/* Category */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-[#111827]">Category</Label>
              <Select value={agentData.category} disabled>
                <SelectTrigger className="bg-[#F9FAFB]">
                  <SelectValue />
                </SelectTrigger>
              </Select>
            </div>

            {/* Function */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-[#111827]">Function*</Label>
              <Textarea
                value={agentData.functionDesc}
                disabled
                className="bg-[#F9FAFB] min-h-[80px] resize-none"
              />
            </div>

            {/* Provider */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-[#111827]">Provider</Label>
              <Select value={agentData.provider} disabled>
                <SelectTrigger className="bg-[#F9FAFB]">
                  <SelectValue />
                </SelectTrigger>
              </Select>
            </div>

            {/* LLM */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-[#111827]">LLM</Label>
              <Select value={agentData.llm} disabled>
                <SelectTrigger className="bg-[#F9FAFB]">
                  <SelectValue />
                </SelectTrigger>
              </Select>
            </div>

            {/* Tool Mode */}
            <div className="space-y-3">
              <Label className="text-sm font-medium text-[#111827]">Tool Mode</Label>
              <RadioGroup value={agentData.toolMode} disabled>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="local" id="local" />
                    <Label htmlFor="local" className="text-sm text-[#374151] font-normal">
                      Local Tools
                    </Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="mcf" id="mcf" />
                    <Label htmlFor="mcf" className="text-sm text-[#374151] font-normal">
                      MCF Server
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            </div>

            {/* Chat with Agent */}
            <div className="space-y-3">
              <Label className="text-sm font-medium text-[#111827]">
                Do you wish to chat with the agent?
              </Label>
              <RadioGroup value={agentData.enableChat} disabled>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="yes" id="chat-yes" />
                    <Label htmlFor="chat-yes" className="text-sm text-[#374151] font-normal">
                      Yes
                    </Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="no" id="chat-no" />
                    <Label htmlFor="chat-no" className="text-sm text-[#374151] font-normal">
                      No
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            </div>

            {/* Upload Documents */}
            <div className="flex items-center gap-2">
              <Checkbox id="upload-docs" checked={agentData.uploadDocuments} disabled />
              <Label htmlFor="upload-docs" className="text-sm text-[#374151]">
                Upload documents
              </Label>
            </div>

            {/* Data Source */}
            <div className="space-y-3">
              <Label className="text-sm font-medium text-[#111827]">Data source*</Label>
              <div className="flex gap-2">
                <Button type="button" variant="outline" size="sm" disabled>
                  Choose file
                </Button>
                <Button type="button" variant="outline" size="sm" disabled>
                  Enter URL
                </Button>
              </div>
              {agentData.dataSources.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {agentData.dataSources.map((source, index) => (
                    <div
                      key={index}
                      className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#F3F4F6] text-sm text-[#374151] rounded-md"
                    >
                      <span>{source}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-4 pb-6">
              <Button type="button" variant="outline" onClick={onCreateNew}>
                Cancel
              </Button>
              <Button
                type="button"
                className="bg-[#5B5FC7] hover:bg-[#4A4FB0] text-white"
              >
                Save
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Preview */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-[900px] mx-auto px-8 py-8">
          {/* Tabs */}
          <div className="flex gap-6 border-b border-[#E5E7EB] mb-6">
            <button
              onClick={() => setActiveTab('preview')}
              className={`pb-3 px-1 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'preview'
                  ? 'border-[#5B5FC7] text-[#5B5FC7]'
                  : 'border-transparent text-[#6B7280] hover:text-[#374151]'
              }`}
            >
              Preview Screen
            </button>
            <button
              onClick={() => setActiveTab('yaml')}
              className={`pb-3 px-1 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'yaml'
                  ? 'border-[#5B5FC7] text-[#5B5FC7]'
                  : 'border-transparent text-[#6B7280] hover:text-[#374151]'
              }`}
            >
              View yaml
            </button>
          </div>

          {activeTab === 'preview' ? (
            <div className="space-y-6">
              {/* Upload Files Section */}
              <div className="space-y-3">
                <Label className="text-sm font-medium text-[#111827]">Upload Files*</Label>
                <div className="flex gap-3">
                  <div className="relative">
                    <input
                      type="file"
                      multiple
                      onChange={handleFileUpload}
                      className="hidden"
                      id="preview-file-upload"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => document.getElementById('preview-file-upload')?.click()}
                    >
                      Choose file
                    </Button>
                  </div>
                  <div className="flex-1 flex gap-2">
                    <Input
                      placeholder="Enter URL"
                      value={urlInput}
                      onChange={(e) => setUrlInput(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddUrl();
                        }
                      }}
                    />
                  </div>
                </div>

                {/* Uploaded Files */}
                {uploadFiles.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {uploadFiles.map((file, index) => (
                      <div
                        key={index}
                        className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#F3F4F6] text-sm text-[#374151] rounded-md"
                      >
                        <span>{file}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveFile(index)}
                          className="hover:text-red-600 transition-colors"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Generate Button */}
              <Button
                type="button"
                onClick={handleGenerate}
                className="bg-[#5B5FC7] hover:bg-[#4A4FB0] text-white"
              >
                <Play className="w-4 h-4 mr-2" />
                Generate
              </Button>

              {/* Preview Result Area */}
              <div className="space-y-3">
                <p className="text-sm text-[#6B7280]">
                  Result of the created agent will be shown here
                </p>
                <div className="min-h-[400px] border-2 border-dashed border-[#C7D2FE] rounded-lg p-6 bg-[#F8F9FF]">
                  {generatedResult ? (
                    <pre className="text-sm text-[#374151] whitespace-pre-wrap font-mono">
                      {generatedResult}
                    </pre>
                  ) : (
                    <div className="h-full flex items-center justify-center text-[#9CA3AF]">
                      <p className="text-sm">No preview generated yet</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Action Buttons */}
              <div className="flex justify-between items-center pt-6">
                <Button
                  type="button"
                  variant="outline"
                  onClick={onCreateNew}
                  className="text-[#5B5FC7] border-[#5B5FC7] hover:bg-[#F0F1FF]"
                >
                  + Create New Agent
                </Button>
                <Button
                  type="button"
                  onClick={onRequestApproval}
                  className="bg-[#5B5FC7] hover:bg-[#4A4FB0] text-white"
                >
                  Request for Approval
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-sm text-[#6B7280] mb-3">
                YAML configuration for the created agent
              </p>
              <div className="min-h-[500px] border border-[#E5E7EB] rounded-lg p-6 bg-[#F9FAFB]">
                <pre className="text-sm text-[#374151] whitespace-pre-wrap font-mono">
                  {`agent:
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
${agentData.dataSources.map(source => `    - "${source}"`).join('\n')}`}
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
