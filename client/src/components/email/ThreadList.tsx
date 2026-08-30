import {
  AlertCircle,
  Archive,
  CheckCircle2,
  Mail,
  Paperclip,
  ShieldAlert,
  Star,
  Trash2
} from 'lucide-react';
import React from 'react';
import { EmailThread } from '../../types';

interface ThreadListProps {
  threads: EmailThread[];
  selectedThreadId: string | null;
  onSelectThread: (thread: EmailThread) => void;
  onToggleStar: (threadId: string, currentStarred: boolean, e: React.MouseEvent) => void;
  onToggleRead: (threadId: string, currentUnread: boolean, e: React.MouseEvent) => void;
  onArchive: (threadId: string, e: React.MouseEvent) => void;
  onDelete: (threadId: string, e: React.MouseEvent) => void;
  isLoading: boolean;
}

export const ThreadList: React.FC<ThreadListProps> = ({
  threads,
  selectedThreadId,
  onSelectThread,
  onToggleStar,
  onToggleRead,
  onArchive,
  onDelete,
  isLoading
}) => {
  const formatDate = (isoString: string) => {
    try {
      const date = new Date(isoString);
      const now = new Date();
      const isToday = date.toDateString() === now.toDateString();

      if (isToday) {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      }
      return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    } catch {
      return '';
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .slice(0, 2)
      .map((part) => part[0])
      .join('')
      .toUpperCase();
  };

  const getAvatarGradient = (name: string) => {
    const gradients = [
      'from-indigo-600 to-purple-600',
      'from-blue-600 to-cyan-600',
      'from-emerald-600 to-teal-600',
      'from-rose-600 to-pink-600',
      'from-amber-600 to-orange-600'
    ];
    const index = (name.charCodeAt(0) + (name.charCodeAt(1) || 0)) % gradients.length;
    return gradients[index];
  };

  if (isLoading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 space-y-4">
        <div className="w-10 h-10 rounded-full border-2 border-brand-500/30 border-t-brand-500 animate-spin" />
        <p className="text-sm text-slate-400 font-medium">Syncing mail threads...</p>
      </div>
    );
  }

  if (threads.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
        <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-3 text-slate-500">
          <Mail className="w-6 h-6" />
        </div>
        <h3 className="text-base font-semibold text-slate-200">No emails found</h3>
        <p className="text-xs text-slate-400 max-w-xs mt-1">
          No conversations match your current folder or search filter.
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto divide-y divide-slate-800/60">
      {threads.map((thread) => {
        const isSelected = selectedThreadId === thread.id;

        return (
          <div
            key={thread.id}
            onClick={() => onSelectThread(thread)}
            className={`group relative p-4 cursor-pointer transition-all ${
              isSelected
                ? 'bg-brand-600/10 border-l-4 border-l-brand-500 pl-3'
                : thread.isUnread
                ? 'bg-slate-900/60 hover:bg-slate-900/90'
                : 'bg-transparent hover:bg-slate-900/40 opacity-85 hover:opacity-100'
            }`}
          >
            <div className="flex items-start justify-between gap-2.5 mb-1.5">
              {/* Sender info */}
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className={`w-7 h-7 rounded-lg bg-gradient-to-br ${getAvatarGradient(
                    thread.from.name
                  )} text-white font-bold text-[11px] flex items-center justify-center shrink-0 shadow-sm`}
                >
                  {getInitials(thread.from.name)}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`text-sm truncate ${
                        thread.isUnread ? 'font-bold text-slate-100' : 'font-medium text-slate-300'
                      }`}
                    >
                      {thread.from.name}
                    </span>
                    {thread.messageCount > 1 && (
                      <span className="text-[10px] px-1.5 py-0.2 rounded-md bg-slate-800 text-slate-400 font-bold">
                        {thread.messageCount}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Date & Quick Hover Actions */}
              <div className="flex items-center gap-2 shrink-0">
                <div className="hidden group-hover:flex items-center gap-1 bg-slate-800/90 px-1.5 py-0.5 rounded-lg border border-slate-700/60 shadow-lg">
                  <button
                    onClick={(e) => onToggleStar(thread.id, thread.isStarred, e)}
                    title={thread.isStarred ? 'Unstar' : 'Star'}
                    className="p-1 text-slate-400 hover:text-amber-400 transition-colors"
                  >
                    <Star
                      className={`w-3.5 h-3.5 ${
                        thread.isStarred ? 'text-amber-400 fill-amber-400' : ''
                      }`}
                    />
                  </button>
                  <button
                    onClick={(e) => onToggleRead(thread.id, thread.isUnread, e)}
                    title={thread.isUnread ? 'Mark as read' : 'Mark as unread'}
                    className="p-1 text-slate-400 hover:text-brand-400 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={(e) => onArchive(thread.id, e)}
                    title="Archive"
                    className="p-1 text-slate-400 hover:text-indigo-400 transition-colors"
                  >
                    <Archive className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={(e) => onDelete(thread.id, e)}
                    title="Delete"
                    className="p-1 text-slate-400 hover:text-rose-400 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <span className="text-xs text-slate-400 font-medium">{formatDate(thread.date)}</span>
              </div>
            </div>

            {/* Subject */}
            <div className="flex items-center gap-2 mb-1">
              {thread.isUnread && <div className="w-2 h-2 rounded-full bg-brand-400 shrink-0" />}
              <h4
                className={`text-sm truncate ${
                  thread.isUnread ? 'font-bold text-slate-100' : 'font-medium text-slate-300'
                }`}
              >
                {thread.subject}
              </h4>
            </div>

            {/* Snippet */}
            <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-2">
              {thread.snippet}
            </p>

            {/* Badges footer */}
            <div className="flex items-center gap-1.5 flex-wrap">
              {thread.priority === 'urgent' && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-rose-500/20 text-rose-300 border border-rose-500/30 flex items-center gap-1">
                  <AlertCircle className="w-2.5 h-2.5" /> Urgent
                </span>
              )}
              {thread.category === 'action_needed' && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1">
                  <CheckCircle2 className="w-2.5 h-2.5" /> Action Required
                </span>
              )}
              {thread.category === 'billing' && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Billing
                </span>
              )}
              {thread.category === 'newsletter' && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  Newsletter
                </span>
              )}
              {thread.isSpam && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-rose-900/60 text-rose-200 border border-rose-700/60 flex items-center gap-1">
                  <ShieldAlert className="w-2.5 h-2.5" /> Suspected Threat
                </span>
              )}
              {thread.hasAttachments && (
                <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-md bg-slate-800 text-slate-400 flex items-center gap-1">
                  <Paperclip className="w-2.5 h-2.5" /> Attachment
                </span>
              )}
              {thread.isStarred && (
                <Star className="w-3 h-3 text-amber-400 fill-amber-400 shrink-0" />
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
