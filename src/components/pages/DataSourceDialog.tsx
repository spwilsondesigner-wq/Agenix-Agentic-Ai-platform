import React, { useState } from 'react';
import { X, Upload } from 'lucide-react';
import { Button } from '../ui/button';
import { Checkbox } from '../ui/checkbox';

interface Document {
  id: string;
  name: string;
  type: string;
}

interface DataSourceDialogProps {
  isOpen: boolean;
  onClose: () => void;
  documents?: Document[];
  onApply?: (selectedDocs: string[]) => void;
}

export function DataSourceDialog({
  isOpen,
  onClose,
  documents = [],
  onApply
}: DataSourceDialogProps) {
  const [selectedDocs, setSelectedDocs] = useState<string[]>([]);
  const [allDocuments, setAllDocuments] = useState<Document[]>(
    documents.length > 0
      ? documents
      : [
          { id: '1', name: 'Document Name.doc', type: 'doc' },
          { id: '2', name: 'Document Name.txt', type: 'txt' },
          { id: '3', name: 'Doc Name.txt', type: 'txt' },
          { id: '4', name: 'Document Name.pdf', type: 'pdf' },
          { id: '5', name: 'Report Summary.docx', type: 'docx' },
          { id: '6', name: 'Project Outline.pptx', type: 'pptx' },
          { id: '7', name: 'Meeting Notes.xlsx', type: 'xlsx' },
          { id: '8', name: 'Research Paper.pdf', type: 'pdf' },
          { id: '9', name: 'Presentation Slides.ppt', type: 'ppt' },
        ]
  );

  if (!isOpen) return null;

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedDocs(allDocuments.map((doc) => doc.id));
    } else {
      setSelectedDocs([]);
    }
  };

  const handleSelectDoc = (docId: string, checked: boolean) => {
    if (checked) {
      setSelectedDocs([...selectedDocs, docId]);
    } else {
      setSelectedDocs(selectedDocs.filter((id) => id !== docId));
    }
  };

  const handleRemoveDoc = (docId: string) => {
    setAllDocuments(allDocuments.filter((doc) => doc.id !== docId));
    setSelectedDocs(selectedDocs.filter((id) => id !== docId));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const newDocs = Array.from(files).map((file, index) => ({
        id: `new-${Date.now()}-${index}`,
        name: file.name,
        type: file.name.split('.').pop() || 'file',
      }));
      setAllDocuments([...allDocuments, ...newDocs]);
    }
  };

  const allSelected =
    allDocuments.length > 0 && selectedDocs.length === allDocuments.length;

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
          <h2 className="text-lg font-semibold text-[#111827]">Data Source</h2>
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
            {/* Select All */}
            <div className="flex items-center gap-2">
              <Checkbox
                id="select-all"
                checked={allSelected}
                onCheckedChange={handleSelectAll}
              />
              <label
                htmlFor="select-all"
                className="text-sm font-medium text-[#374151] cursor-pointer"
              >
                Select all
              </label>
            </div>

            {/* Description */}
            <p className="text-sm text-[#6B7280]">
              Use only Selected document(s) to get the answers
            </p>

            {/* Document List */}
            <div className="space-y-2">
              {allDocuments.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center justify-between p-3 bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg group hover:bg-[#F3F4F6] transition-colors"
                >
                  <div className="flex items-center gap-3 flex-1">
                    <Checkbox
                      id={`doc-${doc.id}`}
                      checked={selectedDocs.includes(doc.id)}
                      onCheckedChange={(checked) =>
                        handleSelectDoc(doc.id, checked as boolean)
                      }
                    />
                    <label
                      htmlFor={`doc-${doc.id}`}
                      className="text-sm text-[#374151] cursor-pointer flex-1"
                    >
                      {doc.name}
                    </label>
                  </div>
                  <button
                    onClick={() => handleRemoveDoc(doc.id)}
                    className="text-[#6B7280] hover:text-red-600 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Upload Area */}
            <div
              onClick={() =>
                document.getElementById('data-source-file-upload')?.click()
              }
              className="border-2 border-dashed border-[#C7D2FE] rounded-lg p-8 bg-[#F5F7FF] hover:bg-[#EEF2FF] transition-colors cursor-pointer mt-6"
            >
              <div className="text-center">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mx-auto mb-3">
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
              id="data-source-file-upload"
              accept=".doc,.docx,.xls,.xlsx,.csv,.pdf"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-[#E5E7EB]">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              if (onApply) {
                onApply(selectedDocs);
              }
              onClose();
            }}
            className="bg-[#5B5FC7] hover:bg-[#4A4FB0] text-white px-8"
          >
            Apply
          </Button>
        </div>
      </div>
    </>
  );
}