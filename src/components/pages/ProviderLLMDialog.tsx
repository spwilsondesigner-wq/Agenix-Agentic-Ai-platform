import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '../ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';

interface ProviderLLMDialogProps {
  isOpen: boolean;
  onClose: () => void;
  currentProvider?: string;
  currentLLM?: string;
  onApply?: (provider: string, llm: string, setAsDefault: boolean) => void;
}

export function ProviderLLMDialog({
  isOpen,
  onClose,
  currentProvider = 'OpenAI',
  currentLLM = 'GPT-4',
  onApply
}: ProviderLLMDialogProps) {
  const [selectedProvider, setSelectedProvider] = useState(currentProvider);
  const [selectedLLM, setSelectedLLM] = useState(currentLLM);
  const [setAsDefault, setSetAsDefault] = useState(false);

  if (!isOpen) return null;

  const handleApply = () => {
    if (onApply) {
      onApply(selectedProvider, selectedLLM, setAsDefault);
    }
    onClose();
  };

  const providers = [
    'OpenAI',
    'Anthropic',
    'Google',
    'Cohere',
    'Hugging Face',
    'Azure OpenAI'
  ];

  const llmsByProvider: Record<string, string[]> = {
    'OpenAI': ['GPT-4', 'GPT-4 Turbo', 'GPT-3.5 Turbo', 'GPT-3.5'],
    'Anthropic': ['Claude 3 Opus', 'Claude 3 Sonnet', 'Claude 3 Haiku', 'Claude 2'],
    'Google': ['Gemini Pro', 'Gemini Ultra', 'PaLM 2'],
    'Cohere': ['Command', 'Command Light'],
    'Hugging Face': ['Llama 2', 'Falcon', 'Mistral'],
    'Azure OpenAI': ['GPT-4', 'GPT-3.5 Turbo']
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/20 z-40"
        onClick={onClose}
      />
      
      {/* Right Side Panel */}
      <div className="fixed top-0 right-0 bottom-0 w-[400px] bg-white shadow-2xl z-50 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E7EB]">
          <div>
            <h2 className="text-lg font-semibold text-[#111827]">Provider and LLM</h2>
            <p className="text-sm text-[#6B7280] mt-1">
              Previous conversations for Platform Setup & Configuration
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-[#6B7280] hover:text-[#111827] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Provider */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#374151]">Provider</label>
            <Select value={selectedProvider} onValueChange={setSelectedProvider}>
              <SelectTrigger className="w-full bg-white border border-[#E5E7EB]">
                <SelectValue placeholder="Provider Name" />
              </SelectTrigger>
              <SelectContent>
                {providers.map((provider) => (
                  <SelectItem key={provider} value={provider}>
                    {provider}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* LLM */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#374151]">LLM</label>
            <Select value={selectedLLM} onValueChange={setSelectedLLM}>
              <SelectTrigger className="w-full bg-white border border-[#E5E7EB]">
                <SelectValue placeholder="LLM Name" />
              </SelectTrigger>
              <SelectContent>
                {llmsByProvider[selectedProvider]?.map((llm) => (
                  <SelectItem key={llm} value={llm}>
                    {llm}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-[#E5E7EB]">
          <Button
            variant="outline"
            onClick={() => setSetAsDefault(!setAsDefault)}
            className={setAsDefault ? 'border-[#5B5FC7] text-[#5B5FC7]' : ''}
          >
            {setAsDefault ? '✓ Set as Default' : 'Set as Default'}
          </Button>
          <Button
            onClick={handleApply}
            className="bg-[#5B5FC7] hover:bg-[#4A4FB0] text-white px-8"
          >
            Apply
          </Button>
        </div>
      </div>
    </>
  );
}