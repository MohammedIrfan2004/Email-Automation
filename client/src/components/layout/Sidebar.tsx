import {
  Archive,
  Inbox,
  PenSquare,
  Send,
  ShieldAlert,
  Sparkles,
  Star,
  Trash2,
  Zap
} from 'lucide-react';
import React from 'react';
import { FolderType } from '../../types';

interface SidebarProps {
  currentFolder: FolderType;
  onSelectFolder: (folder: FolderType) => void;
  unreadCounts: Record<string, number>;
  onOpenCompose: () => void;
  selectedCategory: string | null;
  onSelectCategory: (cat: string | null) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentFolder,
  onSelectFolder,
  unreadCounts,
  onOpenCompose,
  selectedCategory,
  onSelectCategory
}) => {
  const folders: { id: FolderType; label: string; icon: React.ReactNode }[] = [
    { id: 'INBOX', label: 'Inbox', icon: <Inbox className="w-4 h-4" /> },
    { id: 'STARRED', label: 'Starred', icon: <Star className="w-4 h-4" /> },
    { id: 'SENT', label: 'Sent', icon: <Send className="w-4 h-4" /> },
    { id: 'ARCHIVE', label: 'Archive', icon: <Archive className="w-4 h-4" /> },
    { id: 'SPAM', label: 'Spam & Threats', icon: <ShieldAlert className="w-4 h-4" /> },
    { id: 'TRASH', label: 'Trash', icon: <Trash2 className="w-4 h-4" /> }
  ];

  const smartTags = [
    { id: 'urgent', label: 'Urgent Action', color: 'bg-rose-500' },
    { id: 'action_needed', label: 'Tasks & Deadlines', color: 'bg-amber-500' },
    { id: 'billing', label: 'Invoices & Billing', color: 'bg-emerald-500' },
    { id: 'newsletter', label: 'Tech Newsletters', color: 'bg-indigo-500' }
  ];

  return (
    <aside className="w-64 border-r border-slate-800/80 bg-slate-950/60 flex flex-col justify-between p-3 select-none shrink-0">
      <div className="space-y-6">
        {/* Compose CTA */}
        <button
          onClick={onOpenCompose}
          className="w-full flex items-center justify-center gap-2.5 py-3 px-4 rounded-2xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-xl shadow-brand-600/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <PenSquare className="w-4 h-4" />
          <span>New Message</span>
        </button>

        {/* Mail Folders */}
        <div>
          <div className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Mail Folders
          </div>
          <nav className="space-y-1">
            {folders.map((folder) => {
              const isActive = currentFolder === folder.id;
              const count = unreadCounts[folder.id] || 0;

              return (
                <button
                  key={folder.id}
                  onClick={() => onSelectFolder(folder.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-brand-600/15 text-brand-300 border border-brand-500/20 font-semibold'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/80 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={isActive ? 'text-brand-400' : 'text-slate-400'}>{folder.icon}</span>
                    <span>{folder.label}</span>
                  </div>
                  {count > 0 && (
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                        isActive
                          ? 'bg-brand-500 text-white'
                          : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* AI Smart Categorization Tags */}
        <div>
          <div className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-brand-400" />
            <span>AI Smart Tags</span>
          </div>
          <div className="space-y-1">
            {smartTags.map((tag) => {
              const isSelected = selectedCategory === tag.id;
              return (
                <button
                  key={tag.id}
                  onClick={() => onSelectCategory(isSelected ? null : tag.id)}
                  className={`w-full flex items-center justify-between px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                    isSelected
                      ? 'bg-slate-800 text-white font-semibold border border-slate-700'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className={`w-2 h-2 rounded-full ${tag.color}`} />
                    <span>{tag.label}</span>
                  </div>
                  {isSelected && <span className="text-[10px] text-brand-400 font-bold">Active</span>}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* AI Intelligence Footer Widget */}
      <div className="p-3.5 rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-950/40 border border-slate-800/80 shadow-lg">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-6 h-6 rounded-lg bg-brand-500/20 text-brand-300 flex items-center justify-center">
            <Zap className="w-3.5 h-3.5" />
          </div>
          <span className="text-xs font-bold text-slate-200">Gemini 1.5 / 2.0 Engine</span>
        </div>
        <p className="text-[11px] text-slate-400 leading-relaxed">
          Real-time thread synthesis, threat radar, and contextual tone-based responses enabled.
        </p>
      </div>
    </aside>
  );
};
