import React, { useState } from 'react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { 
  BookOpen,
  Settings,
  Link2,
  TrendingUp,
  Database,
  Shield,
  Zap,
  Search,
  Lightbulb,
  Plus,
  MessageCircle,
  Edit2,
  Trash2,
  Eye,
  Tag,
  Upload,
  X,
  File
} from 'lucide-react';

interface KnowledgeTopic {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  category: string;
  badgeColor: string;
  tags: string[];
}

const knowledgeTopics: KnowledgeTopic[] = [
  {
    id: '1',
    title: 'Platform Setup & Configuration',
    description: 'Learn about core platform functionality and system configuration ...',
    icon: Settings,
    category: 'documentation',
    badgeColor: 'bg-orange-100 text-orange-700',
    tags: ['Login setup', 'Dashboard configuration', 'System setup'],
  },
  {
    id: '2',
    title: 'Third-party Integration Guide',
    description: 'Connect with external services',
    icon: Link2,
    category: 'integration',
    badgeColor: 'bg-green-100 text-green-700',
    tags: ['API connections', 'Authentication setup', 'Data synchronization', '+1 more'],
  },
  {
    id: '3',
    title: 'Agent Performance & Optimization',
    description: 'Optimize agent behavior, response quality, and execution performance',
    icon: TrendingUp,
    category: 'performance',
    badgeColor: 'bg-blue-100 text-blue-700',
    tags: ['Response optimization', 'Output enhancement', 'Memory management', '+1 more'],
  },
  {
    id: '4',
    title: 'Data & Database Management',
    description: 'Manage data flows, database connections, and storage configurations...',
    icon: Database,
    category: 'documentation',
    badgeColor: 'bg-orange-100 text-orange-700',
    tags: ['Data synchronization', 'Query optimization', 'Storage management', '+1 more'],
  },
  {
    id: '5',
    title: 'Security & Access Control',
    description: 'Configure permissions, security settings, and access management ...',
    icon: Shield,
    category: 'security',
    badgeColor: 'bg-purple-100 text-purple-700',
    tags: ['Permission setup', 'Token management', 'Role configuration', '+1 more'],
  },
  {
    id: '6',
    title: 'Workflow & Automation',
    description: 'Set up automation workflows and optimize process configurations',
    icon: Zap,
    category: 'troubleshooting',
    badgeColor: 'bg-red-100 text-red-700',
    tags: ['Workflow setup', 'Trigger configuration', 'Step optimization', '+1 more'],
  },
];

export function Knowledge() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [newTopicTitle, setNewTopicTitle] = useState('');
  const [newTopicCategory, setNewTopicCategory] = useState('documentation');
  const [newTopicDescription, setNewTopicDescription] = useState('');
  const [newTopicTags, setNewTopicTags] = useState<string[]>(['Policies', 'HR', 'onboarding']);
  const [tagInput, setTagInput] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<string[]>(['File Name', 'File Name', 'Link Name']);

  const handleAddTag = () => {
    if (tagInput.trim() && !newTopicTags.includes(tagInput.trim())) {
      setNewTopicTags([...newTopicTags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setNewTopicTags(newTopicTags.filter(tag => tag !== tagToRemove));
  };

  const handleRemoveFile = (fileToRemove: string) => {
    setUploadedFiles(uploadedFiles.filter(file => file !== fileToRemove));
  };

  const handleCreateTopic = () => {
    // Handle topic creation logic here
    setShowCreateDialog(false);
    // Reset form
    setNewTopicTitle('');
    setNewTopicCategory('documentation');
    setNewTopicDescription('');
    setNewTopicTags(['Policies', 'HR', 'onboarding']);
    setUploadedFiles(['File Name', 'File Name', 'Link Name']);
  };

  const filteredTopics = knowledgeTopics.filter((topic) => {
    const matchesSearch = topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || topic.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="h-full overflow-auto bg-[#FAFBFC]">
      <div className="p-6 space-y-6">
        {/* Header Section */}
        <div className="bg-white rounded-lg p-8 text-center space-y-4 border border-[#E5E7EB]">
          <div className="flex items-center justify-center gap-2">
            <BookOpen className="w-6 h-6" />
            <h1 className="text-2xl">Knowledge Base & Support</h1>
          </div>
          
          <p className="text-[#6B7280] max-w-3xl mx-auto">
            Get instant help with our AI-powered knowledge assistants. Select a topic below to chat with a
            specialist that can guide you through setup, configuration, and optimization.
          </p>

          <div className="flex items-center justify-center gap-2 text-sm text-[#6B7280]">
            <Lightbulb className="w-4 h-4" />
            <span>
              Need guidance on setup or configuration? Our assistants will help you with platform, integration, and optimization topics.
            </span>
          </div>

          <Button className="bg-[#5B5FC7] hover:bg-[#4A4FB5] gap-2" onClick={() => setShowCreateDialog(true)}>
            <Plus className="w-4 h-4" />
            Create Topic
          </Button>
        </div>

        {/* Search and Filter Section */}
        <div className="flex items-center gap-4">
          <div className="w-48">
            <label className="text-sm text-[#374151] mb-2 block">Select Category</label>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="bg-white border-[#E5E7EB]">
                <SelectValue placeholder="All" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="documentation">Documentation</SelectItem>
                <SelectItem value="integration">Integration</SelectItem>
                <SelectItem value="performance">Performance</SelectItem>
                <SelectItem value="security">Security</SelectItem>
                <SelectItem value="troubleshooting">Troubleshooting</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex-1">
            <label className="text-sm text-[#374151] mb-2 block opacity-0">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
              <Input
                placeholder="Search topics or keywords... (Press / to focus)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white border-[#E5E7EB]"
                onKeyDown={(e) => {
                  if (e.key === '/' && !searchQuery) {
                    e.preventDefault();
                    e.currentTarget.focus();
                  }
                }}
              />
            </div>
          </div>
        </div>

        {/* Knowledge Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTopics.map((topic) => {
            const Icon = topic.icon;
            return (
              <Card key={topic.id} className="bg-white p-5 hover:shadow-md transition-shadow flex flex-col h-full">
                {/* Header */}
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 bg-[#F3F4F6] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-[#374151]"/>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-[#374151] leading-tight mb-1">
                      {topic.title}
                    </h3>
                    <Badge className={`${topic.badgeColor} text-xs px-2 py-0.5`}>
                      {topic.category}
                    </Badge>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-[#6B7280] line-clamp-2 mb-3">
                  {topic.description}
                </p>

                {/* Tags */}
                <div className="mb-3">
                  <div className="text-xs font-medium text-[#374151] mb-2">Tags:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {topic.tags.map((tag, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-1 text-xs px-2 py-1 bg-[#F9FAFB] border border-[#E5E7EB] rounded-md text-[#374151]"
                      >
                        <Tag className="w-3 h-3" />
                        {tag}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 mt-auto pt-2">
                  <Button 
                    className="flex-1 bg-[#E8E9FF] text-[#5B5FC7] hover:bg-[#D8D9EF] gap-2 h-9"
                    variant="secondary"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Start Chat
                  </Button>
                  <Button variant="ghost" size="icon" className="w-9 h-9 text-[#6B7280] hover:text-[#374151]">
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="w-9 h-9 text-[#6B7280] hover:text-[#374151]">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="w-9 h-9 text-[#6B7280] hover:text-[#374151]">
                    <Eye className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>

        {/* No Results */}
        {filteredTopics.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-[#F3F4F6] rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-[#9CA3AF]" />
            </div>
            <h3 className="text-lg font-semibold text-[#374151] mb-2">No topics found</h3>
            <p className="text-[#6B7280]">
              Try adjusting your search or filter to find what you're looking for
            </p>
          </div>
        )}
      </div>

      {/* Create Topic Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader className="border-b pb-4">
            <DialogTitle className="text-lg font-semibold">Create New Knowledge Topic</DialogTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Create a custom knowledge topic with documents and common issues for your support bot to reference during conversations.
            </p>
          </DialogHeader>

          <div className="space-y-5 py-4">
            {/* Topic Title and Category */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#374151]">
                  Topic Title<span className="text-red-500">*</span>
                </label>
                <Input
                  placeholder="e.g., API Authentication Guide"
                  value={newTopicTitle}
                  onChange={(e) => setNewTopicTitle(e.target.value)}
                  className="bg-white border-[#E5E7EB]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-[#374151]">Category</label>
                <Select value={newTopicCategory} onValueChange={setNewTopicCategory}>
                  <SelectTrigger className="bg-white border-[#E5E7EB]">
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4" />
                      <SelectValue />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="documentation">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4" />
                        Documentation
                      </div>
                    </SelectItem>
                    <SelectItem value="integration">Integration</SelectItem>
                    <SelectItem value="performance">Performance</SelectItem>
                    <SelectItem value="security">Security</SelectItem>
                    <SelectItem value="troubleshooting">Troubleshooting</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#374151]">Description</label>
              <Textarea
                placeholder="Describe what this topic covers and how it helps users..."
                value={newTopicDescription}
                onChange={(e) => setNewTopicDescription(e.target.value)}
                className="bg-white border-[#E5E7EB] min-h-[80px] resize-none"
              />
            </div>

            {/* Tags & Keywords */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#374151]">Tags & Keywords</label>
              <div className="flex items-center gap-2">
                <Input
                  placeholder="Add a tag or keyword"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  className="bg-white border-[#E5E7EB] flex-1"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddTag();
                    }
                  }}
                />
                <Button
                  type="button"
                  variant="outline"
                  className="border-[#E5E7EB]"
                  onClick={handleAddTag}
                >
                  Add
                </Button>
              </div>
              
              {/* Display Tags */}
              {newTopicTags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {newTopicTags.map((tag, index) => (
                    <Badge
                      key={index}
                      variant="outline"
                      className="bg-white border-[#E5E7EB] text-[#374151] px-3 py-1 gap-2"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => handleRemoveTag(tag)}
                        className="hover:bg-[#F3F4F6] rounded-sm"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            {/* Upload Documents */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#374151]">
                Upload Documents<span className="text-red-500">*</span>
              </label>
              
              {/* Upload Area */}
              <div className="border-2 border-dashed border-[#E5E7EB] rounded-lg p-8 text-center bg-[#FAFBFC] hover:bg-[#F9FAFB] transition-colors cursor-pointer">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center border border-[#E5E7EB]">
                    <Upload className="w-6 h-6 text-[#6B7280]" />
                  </div>
                  <div>
                    <p className="text-sm text-[#374151] font-medium">
                      Upload guides, references, or helpful materials
                    </p>
                    <p className="text-xs text-[#9CA3AF] mt-1">Supported formats:</p>
                    <p className="text-xs text-[#9CA3AF]">
                      .pdf, .txt, .xlsx, .xls, .csv, .json, .md, .html, .htm, .docx, .jpg, .png, .jpeg
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    className="border-[#E5E7EB] gap-2"
                  >
                    <File className="w-4 h-4" />
                    Choose Files
                  </Button>
                </div>
              </div>

              {/* Uploaded Files */}
              {uploadedFiles.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {uploadedFiles.map((file, index) => (
                    <Badge
                      key={index}
                      variant="outline"
                      className="bg-white border-[#E5E7EB] text-[#374151] px-3 py-1 gap-2"
                    >
                      {file}
                      <button
                        type="button"
                        onClick={() => handleRemoveFile(file)}
                        className="hover:bg-[#F3F4F6] rounded-sm"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex justify-end gap-3 border-t pt-4">
            <Button
              type="button"
              variant="outline"
              className="border-[#E5E7EB]"
              onClick={() => setShowCreateDialog(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              className="bg-[#7C3AED] hover:bg-[#6D28D9] text-white"
              onClick={handleCreateTopic}
            >
              Create Topic
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}