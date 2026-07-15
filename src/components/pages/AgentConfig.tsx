import React, { useState, useCallback, useMemo } from 'react';
import {
  Bot,
  Search,
  SlidersHorizontal,
  ChevronRight,
  Clock,
  User,
  Eye,
  Edit2,
  Copy,
  RotateCcw,
  GitCompare,
  Check,
  X,
  AlertTriangle,
  Plus,
  FileCode,
  ArrowLeft,
  ToggleLeft,
  ToggleRight,
  ChevronDown,
  Download,
  History,
  Code2,
} from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '../ui/dialog';

// ---- Mock Data ----

interface AgentConfigAgent {
  id: string;
  name: string;
  status: 'Active' | 'Draft';
  lastUpdated: string;
  activeVersion: string;
  versions: ConfigVersion[];
}

interface ConfigVersion {
  version: string;
  date: string;
  author: string;
  isActive: boolean;
  description: string;
  yaml: string;
  formData: {
    model: string;
    temperature: number;
    maxTokens: number;
    systemPrompt: string;
    userPromptTemplate: string;
  };
}

const createVersions = (agentName: string): ConfigVersion[] => [
  {
    version: 'v3.2',
    date: 'Mar 17, 2026',
    author: 'Dr. Sarah Chen',
    isActive: true,
    description: 'Added guardrails, expanded tool set, lowered temperature for clinical safety',
    yaml: `# Agent Configuration
# ${agentName} — Healthcare Platform
# ————————————————————————————————

agent:
  model:
    provider: openai
    name: gpt-4-turbo
    parameters:
      temperature: 0.3
      max_tokens: 4096
      top_p: 0.95

  system_prompt: |
    You are a clinical AI assistant for a healthcare platform.
    Your role is to assess patient symptoms, determine urgency levels,
    and route patients to appropriate care pathways.

    Guidelines:
      - Always prioritize patient safety
      - Follow evidence-based clinical protocols
      - Maintain HIPAA compliance at all times
      - Escalate to human clinician when confidence < 85%

  tools:
    - name: symptom_checker
      enabled: true
    - name: drug_interaction_lookup
      enabled: true
    - name: clinical_guidelines_search
      enabled: true

  guardrails:
    max_retries: 3
    confidence_threshold: 0.85
    fallback_behavior: escalate_to_human
    audit_logging: enabled`,
    formData: {
      model: 'gpt-4-turbo',
      temperature: 0.3,
      maxTokens: 4096,
      systemPrompt: 'You are a clinical AI assistant for a healthcare platform.\nYour role is to assess patient symptoms, determine urgency levels,\nand route patients to appropriate care pathways.',
      userPromptTemplate: 'Patient Context: {{patient_context}}\nClinical Question: {{question}}\nRelevant History: {{history}}',
    },
  },
  {
    version: 'v3.1',
    date: 'Mar 10, 2026',
    author: 'James Wilson',
    isActive: false,
    description: 'Added memory and basic tool integration',
    yaml: `# Agent Configuration
# ${agentName} — Healthcare Platform
# ————————————————————————————————

agent:
  model:
    provider: openai
    name: gpt-4-turbo
    parameters:
      temperature: 0.4
      max_tokens: 3072
      top_p: 0.9

  system_prompt: |
    You are a healthcare AI assistant.
    Follow clinical guidelines.
    Cite evidence-based sources when possible.

  tools:
    - name: symptom_checker
      enabled: true

  guardrails:
    max_retries: 2
    confidence_threshold: 0.8
    fallback_behavior: warn_user`,
    formData: {
      model: 'gpt-4-turbo',
      temperature: 0.4,
      maxTokens: 3072,
      systemPrompt: 'You are a healthcare AI assistant.\nFollow clinical guidelines.\nCite evidence-based sources when possible.',
      userPromptTemplate: 'Patient Context: {{patient_context}}\nQuestion: {{question}}',
    },
  },
  {
    version: 'v3.0',
    date: 'Feb 15, 2026',
    author: 'Admin',
    isActive: false,
    description: 'Initial agent configuration',
    yaml: `# Agent Configuration
# ${agentName} — Healthcare Platform
# ————————————————————————————————

agent:
  model:
    provider: openai
    name: gpt-4
    parameters:
      temperature: 0.5
      max_tokens: 2048

  system_prompt: |
    You are a healthcare assistant.
    Follow guidelines.

  guardrails:
    confidence_threshold: 0.7
    fallback_behavior: warn_user`,
    formData: {
      model: 'gpt-4',
      temperature: 0.5,
      maxTokens: 2048,
      systemPrompt: 'You are a healthcare assistant.\nFollow guidelines.',
      userPromptTemplate: 'Question: {{question}}',
    },
  },
];

const mockConfigAgents: AgentConfigAgent[] = [
  {
    id: '1',
    name: 'Diabetes Risk Advisor',
    status: 'Active',
    lastUpdated: '2026-03-15',
    activeVersion: 'v3.2',
    versions: createVersions('Diabetes Risk Advisor'),
  },
  {
    id: '2',
    name: 'Cardiology Triage Agent',
    status: 'Active',
    lastUpdated: '2026-03-14',
    activeVersion: 'v2.1',
    versions: createVersions('Cardiology Triage Agent'),
  },
  {
    id: '3',
    name: 'Mental Health Screener',
    status: 'Draft',
    lastUpdated: '2026-03-12',
    activeVersion: 'v1.0',
    versions: createVersions('Mental Health Screener'),
  },
  {
    id: '4',
    name: 'Lab Result Interpreter',
    status: 'Active',
    lastUpdated: '2026-03-10',
    activeVersion: 'v4.0',
    versions: createVersions('Lab Result Interpreter'),
  },
  {
    id: '5',
    name: 'Medication Interaction Checker',
    status: 'Draft',
    lastUpdated: '2026-03-08',
    activeVersion: 'v1.2',
    versions: createVersions('Medication Interaction Checker'),
  },
  {
    id: '6',
    name: 'Patient Onboarding Assistant',
    status: 'Active',
    lastUpdated: '2026-03-05',
    activeVersion: 'v2.5',
    versions: createVersions('Patient Onboarding Assistant'),
  },
];

// ---- Validation helpers ----

interface ValidationResult {
  errors: string[];
  warnings: string[];
  isValid: boolean;
}

function validateYaml(yaml: string): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Basic YAML checks
  const lines = yaml.split('\n');
  lines.forEach((line, i) => {
    if (line.includes('\t')) {
      errors.push(`Line ${i + 1}: Tabs are not allowed in YAML, use spaces`);
    }
  });

  if (!yaml.includes('model:')) {
    errors.push('Missing required "model" section');
  }
  if (!yaml.includes('prompts:')) {
    errors.push('Missing required "prompts" section');
  }
  if (!yaml.includes('temperature')) {
    warnings.push('Temperature not specified, default will be used');
  }
  if (!yaml.includes('max_tokens')) {
    warnings.push('max_tokens not specified, default will be used');
  }

  return { errors, warnings, isValid: errors.length === 0 };
}

// ---- Sub-Components ----

// Screen 1: Agent List
function AgentListScreen({
  agents,
  onSelectAgent,
}: {
  agents: AgentConfigAgent[];
  onSelectAgent: (agent: AgentConfigAgent) => void;
}) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'Active' | 'Draft'>('all');

  const filtered = useMemo(
    () =>
      agents.filter((a) => {
        const matchesSearch = a.name.toLowerCase().includes(search.toLowerCase());
        const matchesStatus = statusFilter === 'all' || a.status === statusFilter;
        return matchesSearch && matchesStatus;
      }),
    [agents, search, statusFilter]
  );

  return (
    <div className="h-full overflow-auto bg-[#FAFBFC]">
      <div className="max-w-[1200px] mx-auto px-8 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl text-[#111827] mb-1">Agent Configurations</h1>
          <p className="text-sm text-[#6B7280]">View and manage YAML-based configurations for AI agents</p>
        </div>

        {/* Search & Filter */}
        <div className="flex items-center gap-3 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
            <input
              type="text"
              placeholder="Search agents..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm border border-[#E5E7EB] rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#1E88E5] focus:border-transparent"
            />
          </div>
          <div className="flex items-center gap-2">
            {(['all', 'Active', 'Draft'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-4 py-2 text-sm rounded-lg transition-colors ${
                  statusFilter === s
                    ? 'bg-[#1E88E5] text-white'
                    : 'bg-white border border-[#E5E7EB] text-[#6B7280] hover:bg-[#F3F4F6]'
                }`}
              >
                {s === 'all' ? 'All' : s}
              </button>
            ))}
          </div>
        </div>

        {/* Agent Cards */}
        {filtered.length === 0 ? (
          <EmptyState onAction={() => {}} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((agent) => (
              <div
                key={agent.id}
                className="bg-white border border-[#E5E7EB] rounded-xl p-5 hover:shadow-md transition-all duration-200 group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-lg bg-[#EBF5FF] flex items-center justify-center">
                    <Bot className="w-5 h-5 text-[#1E88E5]" />
                  </div>
                  <Badge
                    className={`text-xs ${
                      agent.status === 'Active'
                        ? 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]'
                        : 'bg-[#FEF3C7] text-[#D97706] border-[#FDE68A]'
                    }`}
                    variant="outline"
                  >
                    {agent.status}
                  </Badge>
                </div>
                <h3 className="text-base text-[#111827] mb-1">{agent.name}</h3>
                <div className="flex items-center gap-3 text-xs text-[#9CA3AF] mb-4">
                  <span className="flex items-center gap-1">
                    <FileCode className="w-3 h-3" />
                    {agent.activeVersion}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {agent.lastUpdated}
                  </span>
                </div>
                <Button
                  className="w-full bg-[#1E88E5] hover:bg-[#1976D2] text-white rounded-lg text-sm gap-2"
                  onClick={() => onSelectAgent(agent)}
                >
                  View Configurations
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Screen 2: Config Dashboard
function ConfigDashboard({
  agent,
  onBack,
  onEdit,
  onCompare,
  onRollback,
}: {
  agent: AgentConfigAgent;
  onBack: () => void;
  onEdit: (version: ConfigVersion) => void;
  onCompare: () => void;
  onRollback: (version: ConfigVersion) => void;
}) {
  const [selectedVersion, setSelectedVersion] = useState<ConfigVersion>(
    agent.versions.find((v) => v.isActive) || agent.versions[0]
  );

  const activeVersion = agent.versions.find((v) => v.isActive);
  const slugName = agent.name.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="h-full overflow-auto bg-white">
      <div className="px-8 py-5">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2.5 text-sm text-[#6B7280] mb-5">
          <button onClick={onBack} className="hover:text-[#1E88E5] transition-colors">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <span className="text-[#9CA3AF] hover:text-[#1E88E5] cursor-pointer" onClick={onBack}>Agent Configurations</span>
          <ChevronRight className="w-3.5 h-3.5 text-[#D1D5DB]" />
          <span className="text-[#374151]">{agent.name}</span>
        </div>

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#42A5F5] to-[#1565C0] flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-[22px] text-[#111827]">{agent.name}</h1>
              <div className="flex items-center gap-3 mt-0.5">
                <Badge className="bg-[#E8F5E9] text-[#2E7D32] border-[#C8E6C9] text-[11px] px-2 py-0 rounded-full" variant="outline">
                  Active: {agent.activeVersion}
                </Badge>
                <span className="text-xs text-[#9CA3AF]">
                  Last updated {activeVersion?.date} by {activeVersion?.author}
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              className="gap-2 rounded-lg border-[#E0E0E0] text-[#424242] hover:bg-[#FAFAFA] h-9 px-4 text-sm"
              onClick={() => onEdit(selectedVersion)}
            >
              <Edit2 className="w-3.5 h-3.5" />
              Edit Configuration
            </Button>
            <Button
              variant="outline"
              className="gap-2 rounded-lg border-[#E0E0E0] text-[#424242] hover:bg-[#FAFAFA] h-9 px-4 text-sm"
              onClick={onCompare}
            >
              <GitCompare className="w-3.5 h-3.5" />
              Compare Versions
            </Button>
            <Button
              variant="outline"
              className="gap-2 rounded-lg border-[#FFCDD2] text-[#C62828] hover:bg-[#FFF5F5] h-9 px-4 text-sm"
              onClick={() => onRollback(selectedVersion)}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Rollback
            </Button>
          </div>
        </div>

        {/* Divider below header */}
        <div className="border-t border-[#E5E7EB]" />

        {/* Main content: Version History | YAML Viewer separated by vertical line */}
        <div className="flex">
          {/* Left: Version History */}
          <div className="w-[290px] flex-shrink-0 pr-5">
            {/* Version History header */}
            <div className="flex items-center gap-2 py-4">
              <History className="w-4 h-4 text-[#6B7280]" />
              <span className="text-sm text-[#374151]">Version History</span>
              <span className="ml-auto text-[11px] bg-[#F3F4F6] text-[#6B7280] w-5 h-5 rounded-full flex items-center justify-center">
                {agent.versions.length}
              </span>
            </div>

            {/* Version items separated by divider lines */}
            <div>
              {agent.versions.map((v, index) => (
                <div key={v.version}>
                  {/* Divider line between items */}
                  {index > 0 && <div className="border-t border-[#F0F0F0] my-0" />}
                  <button
                    onClick={() => setSelectedVersion(v)}
                    className={`w-full text-left py-4 px-3 -mx-3 transition-colors rounded-lg ${
                      selectedVersion.version === v.version
                        ? 'border-l-[3px] border-l-[#1E88E5] bg-[#DBEAFE] pl-2.5'
                        : 'border-l-[3px] border-l-transparent hover:bg-[#FAFAFA]'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-[15px] text-[#111827]">{v.version}</span>
                      {v.isActive && (
                        <Badge className="text-[9px] bg-[#E8F5E9] text-[#2E7D32] border-[#C8E6C9] px-1.5 py-0 uppercase tracking-wider rounded-sm" variant="outline">
                          Active
                        </Badge>
                      )}
                      {selectedVersion.version === v.version && (
                        <Eye className="w-3.5 h-3.5 text-[#9CA3AF] ml-auto" />
                      )}
                    </div>
                    <p className="text-xs text-[#6B7280] mb-2 leading-relaxed">{v.description}</p>
                    <div className="flex items-center gap-3 text-[11px] text-[#BDBDBD]">
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {v.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {v.date}
                      </span>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Vertical divider line */}
          <div className="border-l border-[#E5E7EB] mx-0" />

          {/* Right: YAML Viewer */}
          <div className="flex-1 min-w-0 pl-5">
            {/* File tab bar */}
            <div className="flex items-center justify-between py-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-sm text-[#424242]">
                  <Code2 className="w-4 h-4 text-[#1E88E5]" />
                  <span className="font-mono text-[13px]">{slugName}-{selectedVersion.version}.yaml</span>
                </div>
                {selectedVersion.isActive && (
                  <Badge className="text-[10px] bg-[#E8F5E9] text-[#2E7D32] border-[#C8E6C9] px-2 py-0 rounded-sm" variant="outline">
                    Live
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-0">
                <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-[#757575] hover:text-[#1E88E5] rounded-md transition-colors">
                  <Copy className="w-3.5 h-3.5" />
                  Copy
                </button>
                <button
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-[#757575] hover:text-[#1E88E5] rounded-md transition-colors"
                  onClick={() => onEdit(selectedVersion)}
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  Edit
                </button>
                <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-[#757575] hover:text-[#1E88E5] rounded-md transition-colors">
                  <Download className="w-3.5 h-3.5" />
                  Export
                </button>
              </div>
            </div>

            {/* YAML Content — no outer card, just top border */}
            <div className="border-t border-[#E5E7EB]">
              <div className="overflow-auto max-h-[calc(100vh-260px)]">
                <YamlViewer yaml={selectedVersion.yaml} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// YAML Syntax Highlighted Viewer
function YamlViewer({ yaml }: { yaml: string }) {
  const lines = yaml.split('\n');

  const highlightLine = (line: string) => {
    // Comment with separator line (e.g., # ————————)
    if (line.trimStart().startsWith('#') && line.includes('————')) {
      return <span className="text-[#E57373]">{line}</span>;
    }

    // Regular comment
    if (line.trimStart().startsWith('#')) {
      return <span className="text-[#6A9955] italic">{line}</span>;
    }

    // Key-value
    const keyMatch = line.match(/^(\s*)([\w_.-]+)(\s*:\s*)(.*)/);
    if (keyMatch) {
      const [, indent, key, colon, value] = keyMatch;
      let valueEl: React.ReactNode = <span className="text-[#1565C0]">{value}</span>;
      if (value === 'true' || value === 'false') {
        valueEl = <span className="text-[#7B1FA2]">{value}</span>;
      } else if (/^\d+(\.\d+)?$/.test(value)) {
        valueEl = <span className="text-[#2E7D32]">{value}</span>;
      } else if (value.startsWith('|')) {
        valueEl = <span className="text-[#E65100]">{value}</span>;
      } else if (value.startsWith('"') || value.startsWith("'")) {
        valueEl = <span className="text-[#1565C0]">{value}</span>;
      }
      return (
        <>
          {indent}
          <span className="text-[#6A1B9A]">{key}</span>
          <span className="text-[#616161]">{colon}</span>
          {valueEl}
        </>
      );
    }

    // List item
    if (line.trimStart().startsWith('-')) {
      const listMatch = line.match(/^(\s*-\s*)(.*)/);
      if (listMatch) {
        return (
          <>
            <span className="text-[#616161]">{listMatch[1]}</span>
            <span className="text-[#1565C0]">{listMatch[2]}</span>
          </>
        );
      }
      return <span className="text-[#1565C0]">{line}</span>;
    }

    // Plain text (multiline string content)
    if (line.trim().length > 0) {
      return <span className="text-[#37474F]">{line}</span>;
    }

    return <span>{line}</span>;
  };

  return (
    <pre className="text-sm font-mono bg-white text-[#37474F] p-0 m-0">
      {lines.map((line, i) => (
        <div key={i} className="flex hover:bg-[#F5F5F5] transition-colors">
          <span className="inline-block w-12 text-right pr-4 text-[#BDBDBD] select-none flex-shrink-0 py-[3px] border-r border-[#F0F0F0]">
            {i + 1}
          </span>
          <span className="py-[3px] pl-5 pr-4">{highlightLine(line)}</span>
        </div>
      ))}
    </pre>
  );
}

// Screen 3 & 4: YAML Editor with Form View toggle
function YamlEditorScreen({
  version,
  agentName,
  onSave,
  onCancel,
}: {
  version: ConfigVersion;
  agentName: string;
  onSave: (yaml: string) => void;
  onCancel: () => void;
}) {
  const [yamlContent, setYamlContent] = useState(version.yaml);
  const [viewMode, setViewMode] = useState<'yaml' | 'form'>('yaml');
  const [validation, setValidation] = useState<ValidationResult>(() => validateYaml(version.yaml));
  const [formData, setFormData] = useState({ ...version.formData });
  const [showProductionWarning, setShowProductionWarning] = useState(version.isActive);

  const nextVersion = useMemo(() => {
    const parts = version.version.replace('v', '').split('.');
    const minor = parseInt(parts[1] || '0') + 1;
    return `v${parts[0]}.${minor}`;
  }, [version.version]);

  const handleYamlChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newYaml = e.target.value;
    setYamlContent(newYaml);
    setValidation(validateYaml(newYaml));
  };

  const updateFormField = (field: keyof typeof formData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Sync to YAML (simplified)
    let newYaml = yamlContent;
    if (field === 'temperature') {
      newYaml = newYaml.replace(/temperature:\s*[\d.]+/, `temperature: ${value}`);
    } else if (field === 'maxTokens') {
      newYaml = newYaml.replace(/max_tokens:\s*\d+/, `max_tokens: ${value}`);
    } else if (field === 'model') {
      newYaml = newYaml.replace(/name:\s*\S+/, `name: ${value}`);
    }
    setYamlContent(newYaml);
    setValidation(validateYaml(newYaml));
  };

  return (
    <div className="h-full overflow-auto bg-[#FAFBFC]">
      <div className="max-w-[1400px] mx-auto px-8 py-8">
        {/* Production Warning */}
        {showProductionWarning && (
          <div className="mb-4 flex items-center gap-3 p-4 bg-[#FEF3C7] border border-[#FDE68A] rounded-xl">
            <AlertTriangle className="w-5 h-5 text-[#D97706] flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm text-[#92400E]">
                You are editing an active production configuration. Changes will be saved as a new version.
              </p>
            </div>
            <button onClick={() => setShowProductionWarning(false)}>
              <X className="w-4 h-4 text-[#D97706]" />
            </button>
          </div>
        )}

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-1">
              <button onClick={onCancel} className="hover:text-[#1E88E5] flex items-center gap-1">
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
            </div>
            <h1 className="text-xl text-[#111827]">
              Edit Configuration ({version.version} → {nextVersion})
            </h1>
            <p className="text-sm text-[#6B7280]">{agentName}</p>
          </div>

          {/* View Toggle */}
          <div className="flex items-center gap-2 bg-[#F3F4F6] rounded-lg p-1">
            <button
              onClick={() => setViewMode('form')}
              className={`px-4 py-2 text-sm rounded-md transition-colors ${
                viewMode === 'form' ? 'bg-white text-[#111827] shadow-sm' : 'text-[#6B7280]'
              }`}
            >
              Form View
            </button>
            <button
              onClick={() => setViewMode('yaml')}
              className={`px-4 py-2 text-sm rounded-md transition-colors ${
                viewMode === 'yaml' ? 'bg-white text-[#111827] shadow-sm' : 'text-[#6B7280]'
              }`}
            >
              YAML View
            </button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          {/* Main Editor */}
          <div className="col-span-9">
            <div className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden">
              {viewMode === 'yaml' ? (
                <div className="relative">
                  <textarea
                    value={yamlContent}
                    onChange={handleYamlChange}
                    className="w-full h-[560px] p-5 font-mono text-sm bg-[#1E1E1E] text-[#D4D4D4] resize-none focus:outline-none"
                    spellCheck={false}
                  />
                </div>
              ) : (
                <FormView formData={formData} onChange={updateFormField} />
              )}
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center justify-end gap-3 mt-4">
              <Button variant="outline" className="rounded-lg border-[#E5E7EB]" onClick={onCancel}>
                Cancel
              </Button>
              <Button
                className="rounded-lg bg-[#1E88E5] hover:bg-[#1976D2] text-white gap-2"
                onClick={() => onSave(yamlContent)}
                disabled={!validation.isValid}
              >
                <Plus className="w-4 h-4" />
                Save as New Version ({nextVersion})
              </Button>
            </div>
          </div>

          {/* Right: Validation Panel */}
          <div className="col-span-3">
            <div className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden sticky top-8">
              <div className="px-4 py-3 border-b border-[#E5E7EB] bg-[#F9FAFB]">
                <h3 className="text-sm text-[#111827]">Validation</h3>
              </div>
              <div className="p-4 space-y-3">
                {validation.isValid && validation.warnings.length === 0 && (
                  <div className="flex items-center gap-2 p-3 bg-[#ECFDF5] rounded-lg">
                    <Check className="w-4 h-4 text-[#059669]" />
                    <span className="text-sm text-[#059669]">Configuration is valid</span>
                  </div>
                )}
                {validation.errors.map((err, i) => (
                  <div key={`e-${i}`} className="flex items-start gap-2 p-3 bg-[#FEF2F2] rounded-lg">
                    <X className="w-4 h-4 text-[#DC2626] flex-shrink-0 mt-0.5" />
                    <span className="text-xs text-[#991B1B]">{err}</span>
                  </div>
                ))}
                {validation.warnings.map((warn, i) => (
                  <div key={`w-${i}`} className="flex items-start gap-2 p-3 bg-[#FEF3C7] rounded-lg">
                    <AlertTriangle className="w-4 h-4 text-[#D97706] flex-shrink-0 mt-0.5" />
                    <span className="text-xs text-[#92400E]">{warn}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Form View
function FormView({
  formData,
  onChange,
}: {
  formData: ConfigVersion['formData'];
  onChange: (field: keyof ConfigVersion['formData'], value: any) => void;
}) {
  const models = ['gpt-4', 'gpt-4-turbo', 'gpt-4o', 'claude-3-opus', 'claude-3-sonnet', 'gemini-pro'];

  return (
    <div className="p-6 space-y-6">
      {/* Model */}
      <div>
        <label className="block text-sm text-[#374151] mb-1.5">Model</label>
        <p className="text-xs text-[#9CA3AF] mb-2">Select the AI model to use for this agent</p>
        <div className="relative">
          <select
            value={formData.model}
            onChange={(e) => onChange('model', e.target.value)}
            className="w-full px-4 py-2.5 text-sm border border-[#E5E7EB] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#1E88E5] appearance-none"
          >
            {models.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF] pointer-events-none" />
        </div>
      </div>

      {/* Temperature */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-sm text-[#374151]">Temperature</label>
          <span className="text-sm text-[#1E88E5]">{formData.temperature}</span>
        </div>
        <p className="text-xs text-[#9CA3AF] mb-2">Controls randomness. Lower = more focused, higher = more creative</p>
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={formData.temperature}
          onChange={(e) => onChange('temperature', parseFloat(e.target.value))}
          className="w-full accent-[#1E88E5]"
        />
        <div className="flex justify-between text-xs text-[#9CA3AF] mt-1">
          <span>0 (Focused)</span>
          <span>1 (Creative)</span>
        </div>
      </div>

      {/* Max Tokens */}
      <div>
        <label className="block text-sm text-[#374151] mb-1.5">Max Tokens</label>
        <p className="text-xs text-[#9CA3AF] mb-2">Maximum number of tokens in the response</p>
        <input
          type="number"
          value={formData.maxTokens}
          onChange={(e) => onChange('maxTokens', parseInt(e.target.value))}
          className="w-full px-4 py-2.5 text-sm border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E88E5]"
        />
        <div className="text-xs text-[#9CA3AF] mt-1 text-right">{formData.maxTokens.toLocaleString()} tokens</div>
      </div>

      {/* System Prompt */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-sm text-[#374151]">System Prompt</label>
          <span className="text-xs text-[#9CA3AF]">{formData.systemPrompt.length} characters</span>
        </div>
        <p className="text-xs text-[#9CA3AF] mb-2">Instructions that define the agent's behavior and personality</p>
        <textarea
          value={formData.systemPrompt}
          onChange={(e) => onChange('systemPrompt', e.target.value)}
          rows={5}
          className="w-full px-4 py-3 text-sm border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E88E5] resize-none"
        />
      </div>

      {/* User Prompt Template */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-sm text-[#374151]">User Prompt Template</label>
          <span className="text-xs text-[#9CA3AF]">{formData.userPromptTemplate.length} characters</span>
        </div>
        <p className="text-xs text-[#9CA3AF] mb-2">Template for user messages. Use {"{{variable}}"} for dynamic values</p>
        <textarea
          value={formData.userPromptTemplate}
          onChange={(e) => onChange('userPromptTemplate', e.target.value)}
          rows={4}
          className="w-full px-4 py-3 text-sm border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E88E5] resize-none"
        />
      </div>

      {/* Reset */}
      <div className="pt-2 border-t border-[#F3F4F6]">
        <Button variant="outline" className="gap-2 text-sm rounded-lg border-[#E5E7EB] text-[#6B7280]">
          <RotateCcw className="w-3.5 h-3.5" />
          Reset to Default
        </Button>
      </div>
    </div>
  );
}

// Screen 5: Version Diff
function VersionDiffScreen({
  agent,
  onBack,
}: {
  agent: AgentConfigAgent;
  onBack: () => void;
}) {
  const [leftVersion, setLeftVersion] = useState(agent.versions[1] || agent.versions[0]);
  const [rightVersion, setRightVersion] = useState(agent.versions[0]);
  const [diffMode, setDiffMode] = useState<'split' | 'inline'>('split');

  const computeDiff = useCallback(() => {
    const leftLines = leftVersion.yaml.split('\n');
    const rightLines = rightVersion.yaml.split('\n');
    const maxLen = Math.max(leftLines.length, rightLines.length);
    const result: { left: string; right: string; type: 'same' | 'removed' | 'added' | 'changed' }[] = [];

    for (let i = 0; i < maxLen; i++) {
      const l = leftLines[i] ?? '';
      const r = rightLines[i] ?? '';
      if (l === r) {
        result.push({ left: l, right: r, type: 'same' });
      } else if (!l && r) {
        result.push({ left: '', right: r, type: 'added' });
      } else if (l && !r) {
        result.push({ left: l, right: '', type: 'removed' });
      } else {
        result.push({ left: l, right: r, type: 'changed' });
      }
    }
    return result;
  }, [leftVersion, rightVersion]);

  const diff = computeDiff();

  const bgColor = (type: string, side: 'left' | 'right') => {
    if (type === 'same') return '';
    if (type === 'removed') return side === 'left' ? 'bg-[#FEE2E2]' : '';
    if (type === 'added') return side === 'right' ? 'bg-[#DCFCE7]' : '';
    if (type === 'changed') return side === 'left' ? 'bg-[#FEE2E2]' : 'bg-[#DCFCE7]';
    return '';
  };

  return (
    <div className="h-full overflow-auto bg-[#FAFBFC]">
      <div className="max-w-[1400px] mx-auto px-8 py-8">
        {/* Header */}
        <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-4">
          <button onClick={onBack} className="hover:text-[#1E88E5] flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
        </div>

        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl text-[#111827]">
            Compare Versions: {leftVersion.version} vs {rightVersion.version}
          </h1>
          <div className="flex items-center gap-2 bg-[#F3F4F6] rounded-lg p-1">
            <button
              onClick={() => setDiffMode('split')}
              className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
                diffMode === 'split' ? 'bg-white text-[#111827] shadow-sm' : 'text-[#6B7280]'
              }`}
            >
              Split View
            </button>
            <button
              onClick={() => setDiffMode('inline')}
              className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
                diffMode === 'inline' ? 'bg-white text-[#111827] shadow-sm' : 'text-[#6B7280]'
              }`}
            >
              Inline View
            </button>
          </div>
        </div>

        {/* Version selectors */}
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-[#6B7280]">Left:</span>
            <select
              value={leftVersion.version}
              onChange={(e) => {
                const v = agent.versions.find((v) => v.version === e.target.value);
                if (v) setLeftVersion(v);
              }}
              className="px-3 py-1.5 text-sm border border-[#E5E7EB] rounded-lg bg-white"
            >
              {agent.versions.map((v) => (
                <option key={v.version} value={v.version}>
                  {v.version} {v.isActive ? '(Active)' : ''}
                </option>
              ))}
            </select>
          </div>
          <GitCompare className="w-4 h-4 text-[#9CA3AF]" />
          <div className="flex items-center gap-2">
            <span className="text-sm text-[#6B7280]">Right:</span>
            <select
              value={rightVersion.version}
              onChange={(e) => {
                const v = agent.versions.find((v) => v.version === e.target.value);
                if (v) setRightVersion(v);
              }}
              className="px-3 py-1.5 text-sm border border-[#E5E7EB] rounded-lg bg-white"
            >
              {agent.versions.map((v) => (
                <option key={v.version} value={v.version}>
                  {v.version} {v.isActive ? '(Active)' : ''}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Diff View */}
        <div className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden">
          {diffMode === 'split' ? (
            <div className="grid grid-cols-2 divide-x divide-[#E5E7EB]">
              {/* Left header */}
              <div className="px-4 py-2 bg-[#FEF2F2] border-b border-[#E5E7EB] text-sm text-[#991B1B]">
                {leftVersion.version} — {leftVersion.date}
              </div>
              <div className="px-4 py-2 bg-[#F0FDF4] border-b border-[#E5E7EB] text-sm text-[#166534]">
                {rightVersion.version} — {rightVersion.date}
              </div>

              {/* Left content */}
              <div className="font-mono text-xs overflow-auto max-h-[500px]">
                {diff.map((d, i) => (
                  <div key={i} className={`flex ${bgColor(d.type, 'left')}`}>
                    <span className="w-10 text-right pr-2 text-[#9CA3AF] select-none py-0.5 flex-shrink-0">
                      {i + 1}
                    </span>
                    <span className="py-0.5 pr-2 whitespace-pre">{d.left}</span>
                  </div>
                ))}
              </div>
              <div className="font-mono text-xs overflow-auto max-h-[500px]">
                {diff.map((d, i) => (
                  <div key={i} className={`flex ${bgColor(d.type, 'right')}`}>
                    <span className="w-10 text-right pr-2 text-[#9CA3AF] select-none py-0.5 flex-shrink-0">
                      {i + 1}
                    </span>
                    <span className="py-0.5 pr-2 whitespace-pre">{d.right}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="font-mono text-xs overflow-auto max-h-[600px]">
              {diff.map((d, i) => {
                if (d.type === 'same') {
                  return (
                    <div key={i} className="flex text-[#6B7280]">
                      <span className="w-10 text-right pr-2 text-[#9CA3AF] select-none py-0.5 flex-shrink-0">{i + 1}</span>
                      <span className="py-0.5 pr-2 pl-6 whitespace-pre">{d.left}</span>
                    </div>
                  );
                }
                return (
                  <React.Fragment key={i}>
                    {d.left && (
                      <div className="flex bg-[#FEE2E2] text-[#991B1B]">
                        <span className="w-10 text-right pr-2 select-none py-0.5 flex-shrink-0">{i + 1}</span>
                        <span className="py-0.5 pr-2 whitespace-pre">- {d.left}</span>
                      </div>
                    )}
                    {d.right && (
                      <div className="flex bg-[#DCFCE7] text-[#166534]">
                        <span className="w-10 text-right pr-2 select-none py-0.5 flex-shrink-0">{i + 1}</span>
                        <span className="py-0.5 pr-2 whitespace-pre">+ {d.right}</span>
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          )}
        </div>

        {/* Legend */}
        <div className="flex items-center gap-6 mt-4 text-xs text-[#6B7280]">
          <div className="flex items-center gap-2">
            <div className="w-4 h-3 rounded bg-[#FEE2E2] border border-[#FECACA]" />
            Removed
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-3 rounded bg-[#DCFCE7] border border-[#BBF7D0]" />
            Added
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-3 rounded bg-[#F3F4F6] border border-[#E5E7EB]" />
            Unchanged
          </div>
        </div>
      </div>
    </div>
  );
}

// Screen 7: Empty State
function EmptyState({ onAction }: { onAction: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="w-16 h-16 rounded-2xl bg-[#EBF5FF] flex items-center justify-center mb-4">
        <FileCode className="w-8 h-8 text-[#1E88E5]" />
      </div>
      <h3 className="text-lg text-[#111827] mb-1">No configurations found</h3>
      <p className="text-sm text-[#6B7280] mb-6">Create your first configuration to get started</p>
      <Button className="gap-2 rounded-lg bg-[#1E88E5] hover:bg-[#1976D2] text-white" onClick={onAction}>
        <Plus className="w-4 h-4" />
        Create Configuration
      </Button>
    </div>
  );
}

// ---- Main Component ----

type Screen = 'list' | 'dashboard' | 'editor' | 'diff';

export function AgentConfig() {
  const [screen, setScreen] = useState<Screen>('list');
  const [selectedAgent, setSelectedAgent] = useState<AgentConfigAgent | null>(null);
  const [editingVersion, setEditingVersion] = useState<ConfigVersion | null>(null);
  const [rollbackDialogOpen, setRollbackDialogOpen] = useState(false);
  const [rollbackTarget, setRollbackTarget] = useState<ConfigVersion | null>(null);

  const handleSelectAgent = (agent: AgentConfigAgent) => {
    setSelectedAgent(agent);
    setScreen('dashboard');
  };

  const handleEdit = (version: ConfigVersion) => {
    setEditingVersion(version);
    setScreen('editor');
  };

  const handleSave = (yaml: string) => {
    console.log('Saving new version with YAML:', yaml.substring(0, 100) + '...');
    setScreen('dashboard');
  };

  const handleRollbackRequest = (version: ConfigVersion) => {
    // Find a non-active version to rollback to
    if (selectedAgent) {
      const prev = selectedAgent.versions.find((v) => !v.isActive);
      if (prev) {
        setRollbackTarget(prev);
        setRollbackDialogOpen(true);
      }
    }
  };

  const handleConfirmRollback = () => {
    console.log('Rolling back to:', rollbackTarget?.version);
    setRollbackDialogOpen(false);
    setRollbackTarget(null);
  };

  return (
    <>
      {screen === 'list' && (
        <AgentListScreen agents={mockConfigAgents} onSelectAgent={handleSelectAgent} />
      )}

      {screen === 'dashboard' && selectedAgent && (
        <ConfigDashboard
          agent={selectedAgent}
          onBack={() => setScreen('list')}
          onEdit={handleEdit}
          onCompare={() => setScreen('diff')}
          onRollback={handleRollbackRequest}
        />
      )}

      {screen === 'editor' && editingVersion && selectedAgent && (
        <YamlEditorScreen
          version={editingVersion}
          agentName={selectedAgent.name}
          onSave={handleSave}
          onCancel={() => setScreen('dashboard')}
        />
      )}

      {screen === 'diff' && selectedAgent && (
        <VersionDiffScreen agent={selectedAgent} onBack={() => setScreen('dashboard')} />
      )}

      {/* Rollback Dialog */}
      <Dialog open={rollbackDialogOpen} onOpenChange={setRollbackDialogOpen}>
        <DialogContent className="rounded-xl max-w-md">
          <DialogHeader>
            <div className="w-12 h-12 rounded-xl bg-[#FEF3C7] flex items-center justify-center mb-2 mx-auto">
              <RotateCcw className="w-6 h-6 text-[#D97706]" />
            </div>
            <DialogTitle className="text-center">Rollback to Previous Version?</DialogTitle>
            <DialogDescription className="text-center">
              This will make <span className="font-medium text-[#111827]">{rollbackTarget?.version}</span> the active
              configuration for this agent.
            </DialogDescription>
          </DialogHeader>
          <div className="mx-4 p-3 bg-[#FEF3C7] border border-[#FDE68A] rounded-lg flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-[#D97706] flex-shrink-0 mt-0.5" />
            <p className="text-xs text-[#92400E]">
              This action will affect live agents currently using the active configuration. Please ensure the previous
              version is compatible with current workflows.
            </p>
          </div>
          <DialogFooter className="gap-2 sm:gap-2">
            <Button
              variant="outline"
              className="rounded-lg border-[#E5E7EB] flex-1"
              onClick={() => setRollbackDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              className="rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white flex-1"
              onClick={handleConfirmRollback}
            >
              Confirm Rollback
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}