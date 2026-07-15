import React, { useState } from 'react';
import { X, Upload } from 'lucide-react';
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

interface CreateAgentProps {
  onCancel: () => void;
  onSave: (agentData: any) => void;
}

export function CreateAgent({ onCancel, onSave }: CreateAgentProps) {
  const [editMode, setEditMode] = useState<'automatic' | 'manual'>('automatic');
  const [agentType, setAgentType] = useState<'single' | 'multiple'>('single');
  const [agentTitle, setAgentTitle] = useState('');
  const [category, setCategory] = useState('');
  const [functionDesc, setFunctionDesc] = useState('');
  const [provider, setProvider] = useState('');
  const [llm, setLlm] = useState('');
  const [toolMode, setToolMode] = useState<'local' | 'mcf'>('local');
  const [enableChat, setEnableChat] = useState<'yes' | 'no'>('yes');
  const [uploadDocuments, setUploadDocuments] = useState(false);
  const [dataSources, setDataSources] = useState<string[]>([
    'Link 1',
    'Link 2',
    'Link 3',
    'Filename 1',
    'Filename 2'
  ]);
  const [urlInput, setUrlInput] = useState('');

  const handleRemoveDataSource = (index: number) => {
    setDataSources(dataSources.filter((_, i) => i !== index));
  };

  const handleAddUrl = () => {
    if (urlInput.trim()) {
      setDataSources([...dataSources, urlInput]);
      setUrlInput('');
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const fileNames = Array.from(files).map(file => file.name);
      setDataSources([...dataSources, ...fileNames]);
    }
  };

  const handleSave = () => {
    const agentData = {
      editMode,
      agentType,
      agentTitle,
      category,
      functionDesc,
      provider,
      llm,
      toolMode,
      enableChat,
      uploadDocuments,
      dataSources
    };
    onSave(agentData);
  };

  return (
    <div className="h-full overflow-auto bg-background">
      <div className="px-8 py-8">
        {/* Form Container - Left Aligned */}
        <div className="w-full max-w-[800px]">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <span>Agents</span>
            <span>{'>'}</span>
            <span className="text-foreground font-medium">Create Agent</span>
          </div>

          {/* Form Container */}
          <div className="bg-card border border-border rounded-lg p-6 space-y-6 shadow-sm">
            {/* Agent Edit Mode */}
            <div className="space-y-3">
              <Label className="text-sm font-medium text-foreground">Agent Edit Mode</Label>
              <RadioGroup value={editMode} onValueChange={(v) => setEditMode(v as 'automatic' | 'manual')}>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="automatic" id="automatic" />
                    <Label htmlFor="automatic" className="text-sm text-[#374151] font-normal cursor-pointer">
                      Automatic
                    </Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="manual" id="manual" />
                    <Label htmlFor="manual" className="text-sm text-[#374151] font-normal cursor-pointer">
                      Manual Edit
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            </div>

            {/* Agent Type */}
            <div className="space-y-3">
              <Label className="text-sm font-medium text-foreground">Agent Type</Label>
              <RadioGroup value={agentType} onValueChange={(v) => setAgentType(v as 'single' | 'multiple')}>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="single" id="single" />
                    <Label htmlFor="single" className="text-sm text-[#374151] font-normal cursor-pointer">
                      Single Agent
                    </Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="multiple" id="multiple" />
                    <Label htmlFor="multiple" className="text-sm text-[#374151] font-normal cursor-pointer">
                      Multiple Agents
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            </div>

            {/* Agent Title */}
            <div className="space-y-2">
              <Label htmlFor="title" className="text-sm font-medium text-foreground">
                Agent Title
              </Label>
              <Input
                id="title"
                placeholder="Input text"
                value={agentTitle}
                onChange={(e) => setAgentTitle(e.target.value)}
                className="w-full"
              />
            </div>

            {/* Category */}
            <div className="space-y-2">
              <Label htmlFor="category" className="text-sm font-medium text-foreground">
                Category
              </Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger id="category" className="w-full">
                  <SelectValue placeholder="Select your Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="customer-service">Customer Service</SelectItem>
                  <SelectItem value="sales">Sales</SelectItem>
                  <SelectItem value="marketing">Marketing</SelectItem>
                  <SelectItem value="support">Support</SelectItem>
                  <SelectItem value="analytics">Analytics</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Function */}
            <div className="space-y-2">
              <Label htmlFor="function" className="text-sm font-medium text-foreground">
                Function*
              </Label>
              <Textarea
                id="function"
                placeholder="Details about the usecase and its functionalities"
                value={functionDesc}
                onChange={(e) => setFunctionDesc(e.target.value)}
                className="w-full min-h-[100px] resize-none"
              />
            </div>

            {/* Provider */}
            <div className="space-y-2">
              <Label htmlFor="provider" className="text-sm font-medium text-foreground">
                Provider
              </Label>
              <Select value={provider} onValueChange={setProvider}>
                <SelectTrigger id="provider" className="w-full">
                  <SelectValue placeholder="Select your Provider" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="openai">OpenAI</SelectItem>
                  <SelectItem value="anthropic">Anthropic</SelectItem>
                  <SelectItem value="google">Google</SelectItem>
                  <SelectItem value="azure">Azure</SelectItem>
                  <SelectItem value="aws">AWS</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* LLM */}
            <div className="space-y-2">
              <Label htmlFor="llm" className="text-sm font-medium text-foreground">
                LLM
              </Label>
              <Select value={llm} onValueChange={setLlm}>
                <SelectTrigger id="llm" className="w-full">
                  <SelectValue placeholder="Select your LLM" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gpt-4">GPT-4</SelectItem>
                  <SelectItem value="gpt-3.5-turbo">GPT-3.5 Turbo</SelectItem>
                  <SelectItem value="claude-3">Claude 3</SelectItem>
                  <SelectItem value="gemini-pro">Gemini Pro</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Tool Mode */}
            <div className="space-y-3">
              <Label className="text-sm font-medium text-foreground">Tool Mode</Label>
              <RadioGroup value={toolMode} onValueChange={(v) => setToolMode(v as 'local' | 'mcf')}>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="local" id="local" />
                    <Label htmlFor="local" className="text-sm text-[#374151] font-normal cursor-pointer">
                      Local Tools
                    </Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="mcf" id="mcf" />
                    <Label htmlFor="mcf" className="text-sm text-[#374151] font-normal cursor-pointer">
                      MCF Server
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            </div>

            {/* Chat with Agent */}
            <div className="space-y-3">
              <Label className="text-sm font-medium text-foreground">
                Do you wish to chat with the agent?
              </Label>
              <RadioGroup value={enableChat} onValueChange={(v) => setEnableChat(v as 'yes' | 'no')}>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="yes" id="chat-yes" />
                    <Label htmlFor="chat-yes" className="text-sm text-[#374151] font-normal cursor-pointer">
                      Yes
                    </Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="no" id="chat-no" />
                    <Label htmlFor="chat-no" className="text-sm text-[#374151] font-normal cursor-pointer">
                      No
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            </div>

            {/* Upload Documents */}
            <div className="flex items-center gap-2">
              <Checkbox
                id="upload-docs"
                checked={uploadDocuments}
                onCheckedChange={(checked) => setUploadDocuments(checked as boolean)}
              />
              <Label htmlFor="upload-docs" className="text-sm text-[#374151] cursor-pointer">
                Upload documents
              </Label>
            </div>

            {/* Data Source */}
            <div className="space-y-3">
              <Label className="text-sm font-medium text-foreground">Data source*</Label>
              <div className="flex gap-3">
                <div className="relative">
                  <input
                    type="file"
                    multiple
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => document.getElementById('file-upload')?.click()}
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
                  <Button type="button" variant="outline" onClick={handleAddUrl}>
                    Add
                  </Button>
                </div>
              </div>

              {/* Data Source Tags */}
              {dataSources.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {dataSources.map((source, index) => (
                    <div
                      key={index}
                      className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#F3F4F6] text-sm text-[#374151] rounded-md"
                    >
                      <span>{source}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveDataSource(index)}
                        className="hover:text-red-600 transition-colors"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
              >
                Cancel
              </Button>
              <Button
                type="button"
                onClick={handleSave}
                className="bg-[#5B5FC7] hover:bg-[#4A4FB0] text-white"
              >
                Save
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}