import React from 'react';
import { X, Clock, Trash2 } from 'lucide-react';
import { Button } from '../ui/button';

interface HistoryItem {
  id: string;
  title: string;
  messageCount: number;
  timestamp: string;
}

interface HistoryDialogProps {
  isOpen: boolean;
  onClose: () => void;
  agentName: string;
  onSelectHistory?: (historyId: string) => void;
  onDeleteHistory?: (historyId: string) => void;
}

export function HistoryDialog({
  isOpen,
  onClose,
  agentName,
  onSelectHistory,
  onDeleteHistory
}: HistoryDialogProps) {
  if (!isOpen) return null;

  // Mock history data
  const historyItems: HistoryItem[] = [
    {
      id: '1',
      title: 'Hi how Are you template text over here',
      messageCount: 5,
      timestamp: '10/27/2025, 6:26:21 PM'
    },
    {
      id: '2',
      title: 'Configuration setup discussion',
      messageCount: 12,
      timestamp: '10/27/2025, 4:15:30 PM'
    },
    {
      id: '3',
      title: 'Platform deployment questions',
      messageCount: 8,
      timestamp: '10/27/2025, 2:45:10 PM'
    }
  ];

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
            <h2 className="text-lg font-semibold text-[#111827]">Agent History</h2>
            <p className="text-sm text-[#6B7280] mt-1">
              Previous conversations for {agentName}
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
        <div className="flex-1 overflow-y-auto p-6">
          <div className="space-y-4">
            {/* Today */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Clock className="w-4 h-4 text-[#6B7280]" />
                <span className="text-sm font-medium text-[#111827]">Today</span>
              </div>
              <div className="space-y-2">
                {historyItems.map((item) => (
                  <div 
                    key={item.id}
                    className="relative w-full text-left p-3 bg-[#F9FAFB] hover:bg-[#F3F4F6] rounded-lg border border-[#E5E7EB] transition-colors group cursor-pointer"
                    onClick={() => onSelectHistory?.(item.id)}
                  >
                    <p className="text-sm text-[#374151] mb-1 pr-8">{item.title}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#6B7280]">{item.messageCount} messages</span>
                      <span className="text-xs text-[#6B7280]">{item.timestamp}</span>
                    </div>
                    <button 
                      className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteHistory?.(item.id);
                      }}
                    >
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Yesterday */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Clock className="w-4 h-4 text-[#6B7280]" />
                <span className="text-sm font-medium text-[#111827]">Yesterday</span>
              </div>
              <div className="space-y-2">
                <div className="relative w-full text-left p-3 bg-[#F9FAFB] hover:bg-[#F3F4F6] rounded-lg border border-[#E5E7EB] transition-colors group cursor-pointer">
                  <p className="text-sm text-[#374151] mb-1 pr-8">Database integration help</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#6B7280]">7 messages</span>
                    <span className="text-xs text-[#6B7280]">10/26/2025, 9:30:45 AM</span>
                  </div>
                  <button 
                    className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end px-6 py-4 border-t border-[#E5E7EB]">
          <Button
            variant="outline"
            onClick={onClose}
            className="mr-3"
          >
            Close
          </Button>
          <Button
            onClick={onClose}
            className="bg-[#5B5FC7] hover:bg-[#4A4FB0] text-white px-8"
          >
            Clear All History
          </Button>
        </div>
      </div>
    </>
  );
}
