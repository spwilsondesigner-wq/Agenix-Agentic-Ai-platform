import React, { useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  Settings,
  Sparkles,
  FileText,
  Clock,
  Edit2,
  Share2,
  ChevronDown,
  ChevronUp,
  Check,
  Copy,
  Download,
  ExternalLink,
  Plus,
  Layers,
} from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

interface AgentDetailsData {
  name: string;
  description: string;
  status: 'Active' | 'Inactive';
  agentType: 'Single Agent' | 'Multi Agent';
  provider: string;
  model: string;
  category: string;
  createdDate: string;
  editMode: string;
  toolMode: string;
  chatEnabled: boolean;
  functionDescription: string;
  uploadDocuments: string;
  dataSources: string[];
  configProgress: number;
  dataSourceCount: number;
  testingProgress: number;
}

const mockAgent: AgentDetailsData = {
  name: 'Customer Service Agent',
  description:
    'An intelligent customer service agent designed to handle inquiries, provide support, and resolve issues efficiently using advanced NLP capabilities.',
  status: 'Active',
  agentType: 'Single Agent',
  provider: 'OpenAI',
  model: 'GPT-4 Turbo',
  category: 'Customer Support',
  createdDate: 'Mar 15, 2026',
  editMode: 'Standard',
  toolMode: 'Function Calling',
  chatEnabled: true,
  functionDescription:
    'Handles customer inquiries by analyzing context, retrieving relevant information from knowledge bases, and generating accurate, helpful responses in real-time.',
  uploadDocuments: 'Enabled — PDF, DOCX, TXT',
  dataSources: [
    'Knowledge Base — Customer FAQ',
    'Product Documentation v3.2',
    'Support Ticket History',
    'Company Policies & Guidelines',
  ],
  configProgress: 100,
  dataSourceCount: 4,
  testingProgress: 65,
};

const yamlContent = `# Agent Configuration
# Customer Service Agent
# ————————————————————————————————

agent:
  name: "Customer Service Agent"
  type: single_agent
  status: active
  category: customer_support

  model:
    provider: openai
    name: gpt-4-turbo
    parameters:
      temperature: 0.3
      max_tokens: 4096
      top_p: 0.95
      frequency_penalty: 0.1

  system_prompt: |
    You are a customer service AI assistant.
    Your role is to handle inquiries, provide support,
    and resolve issues efficiently.

    Guidelines:
      - Always be polite and professional
      - Provide accurate information from knowledge base
      - Escalate complex issues to human agents
      - Follow company policies at all times

  tools:
    - name: knowledge_search
      enabled: true
      description: "Search customer FAQ and docs"
    - name: ticket_lookup
      enabled: true
      description: "Look up support ticket history"
    - name: escalation_handler
      enabled: true
      description: "Escalate to human agent"

  data_sources:
    - Knowledge Base — Customer FAQ
    - Product Documentation v3.2
    - Support Ticket History
    - Company Policies & Guidelines

  settings:
    edit_mode: standard
    tool_mode: function_calling
    chat_enabled: true
    upload_documents: true
    supported_formats:
      - pdf
      - docx
      - txt

  guardrails:
    max_retries: 3
    confidence_threshold: 0.85
    fallback_behavior: escalate_to_human
    content_filtering: enabled`;

export function AgentDetails({ onBack }: { onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<'overview' | 'yaml'>('overview');
  const [showDetails, setShowDetails] = useState(false);
  const [copied, setCopied] = useState(false);

  const agent = mockAgent;

  const handleCopy = () => {
    navigator.clipboard.writeText(yamlContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([yamlContent], { type: 'text/yaml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'agent-config.yaml';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="h-full overflow-auto bg-[#FAFBFC]">
      <div className="max-w-[1200px] mx-auto px-8 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-sm text-[#8B5CF6] hover:text-[#7C3AED] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#D1D5DB]" />
          <span className="text-sm text-[#6B7280]">Agents</span>
          <ChevronRight className="w-3.5 h-3.5 text-[#D1D5DB]" />
          <span className="text-sm text-[#111827]">Agent Details</span>
        </div>

        {/* Header Card */}
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 shadow-sm mb-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl text-[#111827]">{agent.name}</h1>
                <Badge className="bg-[#ECFDF5] text-[#10B981] border-[#A7F3D0] rounded-full px-3 py-0.5 text-xs" variant="outline">
                  {agent.status}
                </Badge>
                <Badge
                  className={`rounded-full px-3 py-0.5 text-xs ${
                    agent.agentType === 'Single Agent'
                      ? 'bg-blue-50 text-blue-700 border-blue-200'
                      : 'bg-purple-50 text-purple-700 border-purple-200'
                  }`}
                  variant="outline"
                >
                  {agent.agentType}
                </Badge>
              </div>

              <p className="text-sm text-[#6B7280] mb-4 max-w-2xl leading-relaxed">
                {agent.description}
              </p>

              <div className="flex items-center gap-5 flex-wrap">
                <div className="flex items-center gap-1.5 text-xs text-[#6B7280]">
                  <Settings className="w-3.5 h-3.5 text-[#9CA3AF]" />
                  Provider: <span className="text-[#374151]">{agent.provider}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-[#6B7280]">
                  <Sparkles className="w-3.5 h-3.5 text-[#9CA3AF]" />
                  Model: <span className="text-[#374151]">{agent.model}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-[#6B7280]">
                  <FileText className="w-3.5 h-3.5 text-[#9CA3AF]" />
                  Category: <span className="text-[#374151]">{agent.category}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-[#6B7280]">
                  <Clock className="w-3.5 h-3.5 text-[#9CA3AF]" />
                  Created <span className="text-[#374151]">{agent.createdDate}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0 ml-6">
              <Button
                variant="outline"
                className="gap-2 rounded-lg border-[#E5E7EB] text-[#374151] hover:bg-[#F9FAFB] h-9 px-4 text-sm"
              >
                <Edit2 className="w-3.5 h-3.5" />
                Edit
              </Button>
              <Button
                variant="outline"
                className="gap-2 rounded-lg border-[#E5E7EB] text-[#374151] hover:bg-[#F9FAFB] h-9 px-4 text-sm"
              >
                <Share2 className="w-3.5 h-3.5" />
                Share
              </Button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-0 border-b border-[#E5E7EB] mb-6">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-5 py-3 text-sm transition-colors relative ${
              activeTab === 'overview'
                ? 'text-[#5B5FC7]'
                : 'text-[#6B7280] hover:text-[#374151]'
            }`}
          >
            Overview
            {activeTab === 'overview' && (
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#5B5FC7] rounded-t" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('yaml')}
            className={`px-5 py-3 text-sm transition-colors relative ${
              activeTab === 'yaml'
                ? 'text-[#5B5FC7]'
                : 'text-[#6B7280] hover:text-[#374151]'
            }`}
          >
            Configuration (YAML)
            {activeTab === 'yaml' && (
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#5B5FC7] rounded-t" />
            )}
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' ? (
          <div className="grid grid-cols-3 gap-6">
            {/* Left Column */}
            <div className="col-span-2 space-y-6">
              {/* Agent Configuration Card */}
              <div className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden">
                <div className="flex items-center justify-between px-6 py-4 border-b border-[#F3F4F6]">
                  <h2 className="text-base text-[#111827]">Agent Configuration</h2>
                  <button
                    onClick={() => setShowDetails(!showDetails)}
                    className="flex items-center gap-1.5 text-sm text-[#5B5FC7] hover:text-[#4A4FB0] transition-colors"
                  >
                    {showDetails ? 'Hide Details' : 'Show Details'}
                    {showDetails ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <div className="p-6">
                  <div className="grid grid-cols-2 gap-x-8 gap-y-5">
                    <div>
                      <p className="text-xs text-[#6B7280] mb-1">Edit Mode</p>
                      <p className="text-sm text-[#111827]">{agent.editMode}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#6B7280] mb-1">Agent Type</p>
                      <p className="text-sm text-[#111827]">{agent.agentType}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#6B7280] mb-1">Tool Mode</p>
                      <p className="text-sm text-[#111827]">{agent.toolMode}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#6B7280] mb-1">Chat Enabled</p>
                      <p className="text-sm text-[#111827]">{agent.chatEnabled ? 'Yes' : 'No'}</p>
                    </div>
                  </div>

                  {/* Expandable section */}
                  {showDetails && (
                    <div className="mt-6 pt-5 border-t border-[#F3F4F6] space-y-5">
                      <div>
                        <p className="text-xs text-[#6B7280] mb-1">Function Description</p>
                        <p className="text-sm text-[#374151] leading-relaxed">
                          {agent.functionDescription}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-[#6B7280] mb-1">Upload Documents</p>
                        <p className="text-sm text-[#374151]">{agent.uploadDocuments}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Data Sources Card */}
              <div className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-[#F3F4F6]">
                  <h2 className="text-base text-[#111827]">Data Sources</h2>
                </div>

                <div className="p-6">
                  {agent.dataSources.length > 0 ? (
                    <div className="space-y-3">
                      {agent.dataSources.map((source, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between px-4 py-3 bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg"
                        >
                          <div className="flex items-center gap-3">
                            <FileText className="w-4 h-4 text-[#9CA3AF]" />
                            <span className="text-sm text-[#374151]">{source}</span>
                          </div>
                          <Check className="w-4 h-4 text-[#10B981]" />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-[#9CA3AF] text-center py-4">
                      No data sources added
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Agent Stats Card */}
              <div className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-[#F3F4F6]">
                  <h2 className="text-base text-[#111827]">Agent Stats</h2>
                </div>

                <div className="p-6 space-y-5">
                  {/* Configuration */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-[#374151]">Configuration</span>
                      <span className="text-xs text-[#10B981]">Complete</span>
                    </div>
                    <div className="w-full h-[6px] bg-[#F3F4F6] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#10B981] rounded-full transition-all duration-500"
                        style={{ width: `${agent.configProgress}%` }}
                      />
                    </div>
                  </div>

                  {/* Data Sources */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-[#374151]">Data Sources</span>
                      <span className="text-xs text-[#5B5FC7]">{agent.dataSourceCount} added</span>
                    </div>
                    <div className="w-full h-[6px] bg-[#F3F4F6] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#5B5FC7] rounded-full transition-all duration-500"
                        style={{ width: `${Math.min(agent.dataSourceCount * 25, 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Testing */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-[#374151]">Testing</span>
                      <span className="text-xs text-[#F59E0B]">Pending</span>
                    </div>
                    <div className="w-full h-[6px] bg-[#F3F4F6] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#F59E0B] rounded-full transition-all duration-500"
                        style={{ width: `${agent.testingProgress}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Model Information Card */}
              <div className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-[#F3F4F6]">
                  <h2 className="text-base text-[#111827]">Model Information</h2>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#5B5FC7] to-[#4A4FB0] flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-[#111827]">{agent.model}</p>
                      <p className="text-xs text-[#6B7280]">Powered by {agent.provider}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-[#6B7280] mb-2">Capabilities</p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2.5 py-1 text-xs text-[#6B7280] bg-[#F3F4F6] rounded-full">
                        Text Generation
                      </span>
                      <span className="px-2.5 py-1 text-xs text-[#6B7280] bg-[#F3F4F6] rounded-full">
                        Context Aware
                      </span>
                      {agent.chatEnabled && (
                        <span className="px-2.5 py-1 text-xs text-[#6B7280] bg-[#F3F4F6] rounded-full">
                          Chat Interface
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions Card */}
              <div className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-[#F3F4F6]">
                  <h2 className="text-base text-[#111827]">Quick Actions</h2>
                </div>

                <div className="p-2">
                  <button className="w-full flex items-center gap-3 px-4 py-3 text-sm text-[#374151] hover:bg-[#F9FAFB] rounded-lg transition-colors text-left">
                    <Download className="w-4 h-4 text-[#9CA3AF]" />
                    Export Configuration
                  </button>
                  <button className="w-full flex items-center gap-3 px-4 py-3 text-sm text-[#374151] hover:bg-[#F9FAFB] rounded-lg transition-colors text-left">
                    <Layers className="w-4 h-4 text-[#9CA3AF]" />
                    Duplicate Agent
                  </button>
                  <button className="w-full flex items-center gap-3 px-4 py-3 text-sm text-[#374151] hover:bg-[#F9FAFB] rounded-lg transition-colors text-left">
                    <Plus className="w-4 h-4 text-[#9CA3AF]" />
                    Create New Agent
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* YAML Tab */
          <div className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#F3F4F6]">
              <h2 className="text-base text-[#111827]">Agent Configuration (YAML)</h2>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  className="gap-2 rounded-lg border-[#E5E7EB] text-[#374151] hover:bg-[#F9FAFB] h-8 px-3 text-xs"
                  onClick={handleCopy}
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#10B981]" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied!' : 'Copy'}
                </Button>
                <Button
                  variant="outline"
                  className="gap-2 rounded-lg border-[#E5E7EB] text-[#374151] hover:bg-[#F9FAFB] h-8 px-3 text-xs"
                  onClick={handleDownload}
                >
                  <Download className="w-3.5 h-3.5" />
                  Download
                </Button>
              </div>
            </div>

            <div className="bg-[#1E293B] overflow-auto max-h-[600px]">
              <pre className="p-6 text-sm font-mono leading-relaxed">
                {yamlContent.split('\n').map((line, i) => {
                  let colored: React.ReactNode = <span className="text-[#E2E8F0]">{line}</span>;

                  if (line.trimStart().startsWith('#') && line.includes('————')) {
                    colored = <span className="text-[#F87171]">{line}</span>;
                  } else if (line.trimStart().startsWith('#')) {
                    colored = <span className="text-[#6EE7B7] italic">{line}</span>;
                  } else {
                    const keyMatch = line.match(/^(\s*)([\w_.-]+)(\s*:\s*)(.*)/);
                    if (keyMatch) {
                      const [, indent, key, colon, value] = keyMatch;
                      let valueEl: React.ReactNode = <span className="text-[#7DD3FC]">{value}</span>;
                      if (value === 'true' || value === 'false') {
                        valueEl = <span className="text-[#C4B5FD]">{value}</span>;
                      } else if (/^\d+(\.\d+)?$/.test(value)) {
                        valueEl = <span className="text-[#FCD34D]">{value}</span>;
                      } else if (value.startsWith('"') || value.startsWith("'")) {
                        valueEl = <span className="text-[#86EFAC]">{value}</span>;
                      } else if (value === '|') {
                        valueEl = <span className="text-[#FB923C]">{value}</span>;
                      }
                      colored = (
                        <>
                          <span className="text-[#E2E8F0]">{indent}</span>
                          <span className="text-[#C4B5FD]">{key}</span>
                          <span className="text-[#94A3B8]">{colon}</span>
                          {valueEl}
                        </>
                      );
                    } else if (line.trimStart().startsWith('-')) {
                      const listMatch = line.match(/^(\s*-\s*)(.*)/);
                      if (listMatch) {
                        colored = (
                          <>
                            <span className="text-[#94A3B8]">{listMatch[1]}</span>
                            <span className="text-[#7DD3FC]">{listMatch[2]}</span>
                          </>
                        );
                      }
                    } else if (line.trim().length > 0) {
                      colored = <span className="text-[#CBD5E1]">{line}</span>;
                    }
                  }

                  return (
                    <div key={i} className="flex hover:bg-[#253347] transition-colors">
                      <span className="inline-block w-10 text-right pr-4 text-[#475569] select-none flex-shrink-0">
                        {i + 1}
                      </span>
                      <span className="pl-2">{colored}</span>
                    </div>
                  );
                })}
              </pre>
            </div>

            {/* Info box */}
            <div className="mx-6 my-5 p-4 bg-[#EEF2FF] border border-[#C7D2FE] rounded-lg flex items-start gap-3">
              <ExternalLink className="w-4 h-4 text-[#5B5FC7] flex-shrink-0 mt-0.5" />
              <p className="text-xs text-[#4338CA] leading-relaxed">
                This YAML configuration defines the agent's behavior, model settings, tools, and guardrails.
                You can export and use this configuration in external systems or version control repositories.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
