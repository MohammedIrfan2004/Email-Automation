import {
  Archive,
  ArrowLeft,
  ChevronDown,
  Download,
  FileText,
  Mail,
  Paperclip,
  Reply,
  Sparkles,
  Star,
  Trash2
} from 'lucide-react';
import React, { useState } from 'react';
import { EmailMessage, EmailThread } from '../../types';
import { SandboxedHtmlViewer } from './SandboxedHtmlViewer';

interface ThreadDetailProps {
  thread: EmailThread;
  onBack: () => void;
  onToggleStar: (threadId: string, currentStarred: boolean) => void;
  onToggleRead: (threadId: string, currentUnread: boolean) => void;
  onArchive: (threadId: string) => void;
  onDelete: (threadId: string) => void;
  onQuickReply: () => void;
}

export const ThreadDetail: React.FC<ThreadDetailProps> = ({
  thread,
  onBack,
  onToggleStar,
  onToggleRead,
  onArchive,
  onDelete,
  onQuickReply
}) => {
  const [expandedMessageIds, setExpandedMessageIds] = useState<Record<string, boolean>>(() => {
    const map: Record<string, boolean> = {};
    (thread.messages || []).forEach((m) => {
      map[m.id] = true;
    });
    return map;
  });

  const toggleExpand = (msgId: string) => {
    setExpandedMessageIds((prev) => ({
      ...prev,
      [msgId]: !prev[msgId]
    }));
  };

  const messages: EmailMessage[] =
    thread.messages && thread.messages.length > 0
      ? thread.messages
      : [
          {
            id: 'msg-default',
            threadId: thread.id,
            from: thread.from,
            to: thread.to,
            subject: thread.subject,
            date: thread.date,
            snippet: thread.snippet,
            bodyText: thread.snippet,
            bodyHtml: `<div>${thread.snippet}</div>`
          }
        ];

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-slate-950/40">
      {/* Top action toolbar */}
      <div className="h-14 border-b border-slate-800/80 px-4 flex items-center justify-between gap-3 bg-slate-900/40 shrink-0">
        <div className="flex items-center gap-2">
          <button
            onClick={onBack}
            className="lg:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <button
            onClick={() => onToggleStar(thread.id, thread.isStarred)}
            className="p-2 rounded-xl text-slate-400 hover:text-amber-400 hover:bg-slate-800 transition-colors"
            title={thread.isStarred ? 'Unstar' : 'Star'}
          >
            <Star
              className={`w-4 h-4 ${
                thread.isStarred ? 'text-amber-400 fill-amber-400' : ''
              }`}
            />
          </button>

          <button
            onClick={() => onToggleRead(thread.id, thread.isUnread)}
            className="p-2 rounded-xl text-slate-400 hover:text-brand-400 hover:bg-slate-800 transition-colors"
            title={thread.isUnread ? 'Mark as read' : 'Mark as unread'}
          >
            <Mail className="w-4 h-4" />
          </button>

          <button
            onClick={() => onArchive(thread.id)}
            className="p-2 rounded-xl text-slate-400 hover:text-indigo-400 hover:bg-slate-800 transition-colors"
            title="Archive"
          >
            <Archive className="w-4 h-4" />
          </button>

          <button
            onClick={() => onDelete(thread.id)}
            className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors"
            title="Delete"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        <button
          onClick={onQuickReply}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-brand-600/20 hover:bg-brand-600/30 text-brand-300 border border-brand-500/30 font-medium text-xs transition-all shadow-sm"
        >
          <Reply className="w-3.5 h-3.5" />
          <span>Reply</span>
        </button>
      </div>

      {/* Main Conversation Container */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Subject Header */}
        <div className="border-b border-slate-800/80 pb-4">
          <div className="flex items-center gap-2 mb-2">
            {thread.priority === 'urgent' && (
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-rose-500/20 text-rose-300 border border-rose-500/30">
                Urgent Priority
              </span>
            )}
            {thread.category === 'action_needed' && (
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30">
                Action Required
              </span>
            )}
            {thread.category === 'billing' && (
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Billing
              </span>
            )}
          </div>
          <h1 className="text-xl font-bold text-slate-100 tracking-tight leading-snug">
            {thread.subject}
          </h1>
        </div>

        {/* Message Thread List */}
        <div className="space-y-4">
          {messages.map((msg, index) => {
            const isExpanded = expandedMessageIds[msg.id] ?? true;
            const isLast = index === messages.length - 1;

            return (
              <div
                key={msg.id}
                className={`rounded-2xl border transition-all ${
                  isLast
                    ? 'bg-slate-900/80 border-slate-800 shadow-xl'
                    : 'bg-slate-900/40 border-slate-800/60'
                }`}
              >
                {/* Message Header */}
                <div
                  onClick={() => toggleExpand(msg.id)}
                  className="p-4 flex items-center justify-between gap-3 cursor-pointer hover:bg-slate-800/30 rounded-2xl transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                      {msg.from.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-slate-200 truncate">
                          {msg.from.name}
                        </span>
                        <span className="text-xs text-slate-400 truncate">&lt;{msg.from.email}&gt;</span>
                      </div>
                      <p className="text-xs text-slate-400 truncate">
                        to {msg.to.map((t) => t.name || t.email).join(', ')}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs text-slate-400 font-medium">
                      {new Date(msg.date).toLocaleString([], {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 transition-transform ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </div>

                {/* Message Body */}
                {isExpanded && (
                  <div className="p-4 pt-1 border-t border-slate-800/50 space-y-4">
                    <SandboxedHtmlViewer htmlContent={msg.bodyHtml || msg.bodyText} />

                    {/* Attachments */}
                    {msg.attachments && msg.attachments.length > 0 && (
                      <div className="pt-3 border-t border-slate-800/60">
                        <p className="text-xs font-semibold text-slate-400 mb-2 flex items-center gap-1.5">
                          <Paperclip className="w-3.5 h-3.5" />
                          <span>{msg.attachments.length} Attachments</span>
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {msg.attachments.map((att) => (
                            <div
                              key={att.id}
                              className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-300 text-xs font-medium transition-all shadow-sm"
                            >
                              <FileText className="w-4 h-4 text-brand-400" />
                              <div>
                                <p className="truncate max-w-[160px]">{att.filename}</p>
                                <p className="text-[10px] text-slate-500">
                                  {(att.size / (1024 * 1024)).toFixed(2)} MB
                                </p>
                              </div>
                              <button
                                title="Download file"
                                className="p-1 hover:text-white transition-colors"
                              >
                                <Download className="w-3.5 h-3.5 text-slate-400" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Quick Reply CTA */}
        <div className="pt-2">
          <button
            onClick={onQuickReply}
            className="w-full flex items-center justify-between p-4 rounded-2xl bg-slate-900/60 border border-dashed border-slate-700 hover:border-brand-500/60 hover:bg-slate-900/90 text-slate-400 hover:text-slate-200 transition-all group"
          >
            <div className="flex items-center gap-3">
              <Reply className="w-4 h-4 group-hover:text-brand-400 transition-colors" />
              <span className="text-sm font-medium">Click to reply to this thread...</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-brand-400 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Use AI Smart Composer</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};
