import { QueryClient, QueryClientProvider, useQuery, useQueryClient } from '@tanstack/react-query';
import React, { useState } from 'react';
import { AiPowerHub } from './components/ai/AiPowerHub';
import { ComposeModal } from './components/composer/ComposeModal';
import { ThreadDetail } from './components/email/ThreadDetail';
import { ThreadList } from './components/email/ThreadList';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider, useToast } from './context/ToastContext';
import { emailApi } from './services/api';
import { EmailThread, FolderType } from './types';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 1000 * 30
    }
  }
});

const MailMindApp: React.FC = () => {
  const { showToast } = useToast();
  const clientQuery = useQueryClient();

  // Navigation state
  const [currentFolder, setCurrentFolder] = useState<FolderType>('INBOX');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedThread, setSelectedThread] = useState<EmailThread | null>(null);

  // Compose modal state
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [composeInitialData, setComposeInitialData] = useState<{
    to?: string;
    subject?: string;
    body?: string;
    threadId?: string;
  }>({});

  // Fetch threads with React Query
  const {
    data,
    isLoading: isLoadingThreads,
    isRefetching,
    refetch
  } = useQuery({
    queryKey: ['emails', currentFolder, searchQuery],
    queryFn: () =>
      emailApi.getThreads({
        labelIds: currentFolder === 'INBOX' ? undefined : currentFolder,
        q: searchQuery
      })
  });

  const rawThreads = data?.threads || [];
  const unreadCounts = data?.unreadCounts || {
    INBOX: 0,
    STARRED: 0,
    SENT: 0,
    ARCHIVE: 0,
    TRASH: 0,
    SPAM: 0
  };

  // Filter threads by AI category if selected
  const threads = selectedCategory
    ? rawThreads.filter((t) => t.category === selectedCategory)
    : rawThreads;

  // Auto-select first thread if none selected or if folder changes
  React.useEffect(() => {
    if (threads.length > 0 && !selectedThread) {
      setSelectedThread(threads[0]);
    } else if (threads.length > 0 && selectedThread) {
      // Keep selected thread synced if it exists in new list
      const matched = threads.find((t) => t.id === selectedThread.id);
      if (matched) setSelectedThread(matched);
    } else if (threads.length === 0) {
      setSelectedThread(null);
    }
  }, [threads]);

  // Actions
  const handleToggleStar = async (threadId: string, currentStarred: boolean, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    try {
      const action = currentStarred ? 'unstar' : 'star';
      const updated = await emailApi.updateAction(threadId, action);
      clientQuery.invalidateQueries({ queryKey: ['emails'] });
      if (selectedThread?.id === threadId) setSelectedThread(updated);
      showToast(currentStarred ? 'Removed from Starred' : 'Conversation starred', 'info');
    } catch {
      showToast('Failed to update star status', 'error');
    }
  };

  const handleToggleRead = async (threadId: string, currentUnread: boolean, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    try {
      const action = currentUnread ? 'read' : 'unread';
      const updated = await emailApi.updateAction(threadId, action);
      clientQuery.invalidateQueries({ queryKey: ['emails'] });
      if (selectedThread?.id === threadId) setSelectedThread(updated);
      showToast(currentUnread ? 'Marked as read' : 'Marked as unread', 'info');
    } catch {
      showToast('Failed to update read status', 'error');
    }
  };

  const handleArchive = async (threadId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    try {
      await emailApi.updateAction(threadId, 'archive');
      clientQuery.invalidateQueries({ queryKey: ['emails'] });
      showToast('Thread moved to Archive', 'info');
      if (selectedThread?.id === threadId) {
        setSelectedThread(null);
      }
    } catch {
      showToast('Failed to archive thread', 'error');
    }
  };

  const handleDelete = async (threadId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    try {
      await emailApi.updateAction(threadId, 'trash');
      clientQuery.invalidateQueries({ queryKey: ['emails'] });
      showToast('Thread moved to Trash', 'info');
      if (selectedThread?.id === threadId) {
        setSelectedThread(null);
      }
    } catch {
      showToast('Failed to delete thread', 'error');
    }
  };

  const handleOpenCompose = (initialData = {}) => {
    setComposeInitialData(initialData);
    setIsComposeOpen(true);
  };

  const handleQuickReply = () => {
    if (!selectedThread) return;
    handleOpenCompose({
      to: selectedThread.from.email,
      subject: selectedThread.subject.startsWith('Re:')
        ? selectedThread.subject
        : `Re: ${selectedThread.subject}`,
      body: '',
      threadId: selectedThread.id
    });
  };

  const handleApplyReplyFromAI = (replyText: string, suggestedSubject?: string) => {
    if (!selectedThread) return;
    handleOpenCompose({
      to: selectedThread.from.email,
      subject: suggestedSubject || selectedThread.subject,
      body: replyText,
      threadId: selectedThread.id
    });
  };

  return (
    <div className="premium-shell h-screen w-screen flex flex-col overflow-hidden font-sans transition-colors duration-300 text-slate-100">
      {/* Top Navigation Header */}
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        onOpenCompose={() => handleOpenCompose()}
        onRefresh={() => refetch()}
        isRefreshing={isRefetching}
      />

      {/* Main Workspace Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar
          currentFolder={currentFolder}
          onSelectFolder={(f) => {
            setCurrentFolder(f);
            setSelectedCategory(null);
          }}
          unreadCounts={unreadCounts}
          onOpenCompose={() => handleOpenCompose()}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* Middle Column: Email Thread List */}
        <div className="w-80 md:w-96 border-r border-slate-800/80 bg-slate-950/40 flex flex-col shrink-0">
          <div className="p-3 border-b border-slate-800/80 flex items-center justify-between bg-slate-900/30">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {currentFolder} ({threads.length})
            </span>
            {selectedCategory && (
              <span className="text-[10px] px-2 py-0.5 rounded bg-brand-500/20 text-brand-300 border border-brand-500/30 font-bold">
                Filter: {selectedCategory}
              </span>
            )}
          </div>

          <ThreadList
            threads={threads}
            selectedThreadId={selectedThread?.id || null}
            onSelectThread={(t) => {
              setSelectedThread(t);
              if (t.isUnread) {
                handleToggleRead(t.id, true);
              }
            }}
            onToggleStar={handleToggleStar}
            onToggleRead={handleToggleRead}
            onArchive={handleArchive}
            onDelete={handleDelete}
            isLoading={isLoadingThreads}
          />
        </div>

        {/* Center-Right Column: Thread View Detail */}
        <div className="flex-1 flex overflow-hidden">
          {selectedThread ? (
            <ThreadDetail
              thread={selectedThread}
              onBack={() => setSelectedThread(null)}
              onToggleStar={(id, curr) => handleToggleStar(id, curr)}
              onToggleRead={(id, curr) => handleToggleRead(id, curr)}
              onArchive={(id) => handleArchive(id)}
              onDelete={(id) => handleDelete(id)}
              onQuickReply={handleQuickReply}
            />
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-slate-500">
              <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-4">
                <span className="text-2xl">📬</span>
              </div>
              <h3 className="text-base font-semibold text-slate-300">Select a conversation</h3>
              <p className="text-xs text-slate-400 max-w-sm mt-1">
                Choose any thread from the list to view its full conversation and generate AI insights.
              </p>
            </div>
          )}

          {/* Right Column: AI Power Hub Suite */}
          <AiPowerHub
            thread={selectedThread}
            onApplyReplyToComposer={handleApplyReplyFromAI}
          />
        </div>
      </div>

      {/* Compose / Reply Modal */}
      <ComposeModal
        isOpen={isComposeOpen}
        onClose={() => setIsComposeOpen(false)}
        initialTo={composeInitialData.to}
        initialSubject={composeInitialData.subject}
        initialBody={composeInitialData.body}
        threadId={composeInitialData.threadId}
        onSuccess={() => {
          clientQuery.invalidateQueries({ queryKey: ['emails'] });
        }}
      />
    </div>
  );
};

const AuthGate: React.FC = () => {
  const { user, isLoading, loginWithEmailPassword, registerWithEmailPassword, loginWithGoogle, activateDemo } = useAuth();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-100">
        <div className="text-sm text-slate-300">Loading your workspace...</div>
      </div>
    );
  }

  if (user) {
    return <MailMindApp />;
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      if (mode === 'register') {
        await registerWithEmailPassword(form);
      } else {
        await loginWithEmailPassword({ email: form.email, password: form.password });
      }
    } catch (err: any) {
      const backendMessage = err?.response?.data?.error || err?.response?.data?.message || err?.message;
      const friendlyMessage =
        backendMessage && backendMessage.toLowerCase().includes('already exists')
          ? 'This email is already registered. Please log in or use a different email.'
          : backendMessage || 'Authentication failed. Please try again.';

      setError(friendlyMessage);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="premium-auth-shell min-h-screen text-slate-100 flex items-center justify-center p-6">
      <div className="premium-auth-card w-full max-w-md rounded-[28px] p-6">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 via-indigo-500 to-cyan-400 text-xl font-bold text-white shadow-lg shadow-brand-500/30">
            M
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white">MailMind AI</h1>
          <p className="mt-2 text-sm text-slate-300">Executive email intelligence for your team</p>
        </div>

        <div className="mb-5 flex rounded-2xl border border-slate-700/70 bg-slate-950/70 p-1 shadow-inner shadow-slate-950/40">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`flex-1 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${mode === 'login' ? 'bg-gradient-to-r from-brand-600 to-indigo-600 text-white shadow-lg shadow-brand-500/25' : 'text-slate-400 hover:text-slate-200'}`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            className={`flex-1 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${mode === 'register' ? 'bg-gradient-to-r from-brand-600 to-indigo-600 text-white shadow-lg shadow-brand-500/25' : 'text-slate-400 hover:text-slate-200'}`}
          >
            Create account
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <label className="block text-sm">
              <span className="mb-1 block text-slate-300">Full name</span>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="premium-input w-full rounded-xl border px-3 py-2.5 text-white outline-none ring-0 placeholder:text-slate-500 focus:border-brand-500"
                placeholder="Alex Morgan"
                required
              />
            </label>
          )}

          <label className="block text-sm">
            <span className="mb-1 block text-slate-300">Email</span>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="premium-input w-full rounded-xl border px-3 py-2.5 text-white outline-none placeholder:text-slate-500 focus:border-brand-500"
              placeholder="you@example.com"
              required
            />
          </label>

          <label className="block text-sm">
            <span className="mb-1 block text-slate-300">Password</span>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="premium-input w-full rounded-xl border px-3 py-2.5 text-white outline-none placeholder:text-slate-500 focus:border-brand-500"
              placeholder="••••••••"
              minLength={6}
              required
            />
          </label>

          {error && <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-200">{error}</div>}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? 'Please wait...' : mode === 'register' ? 'Create account' : 'Login'}
          </button>
        </form>

        <div className="my-4 flex items-center gap-3 text-xs text-slate-500">
          <div className="h-px flex-1 bg-slate-800" />
          <span>or</span>
          <div className="h-px flex-1 bg-slate-800" />
        </div>

        <div className="space-y-3">
          <button
            type="button"
            onClick={() => loginWithGoogle().catch(() => setError('Google login is unavailable right now.'))}
            className="w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-brand-500/70 hover:text-white"
          >
            Continue with Google
          </button>

          <button
            type="button"
            onClick={async () => {
              setError('');
              try {
                await activateDemo();
              } catch {
                setError('Demo mode is unavailable.');
              }
            }}
            className="w-full rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-sm font-medium text-amber-200 transition hover:border-amber-400 hover:bg-amber-500/15"
          >
            Use sandbox demo
          </button>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <ToastProvider>
          <AuthProvider>
            <AuthGate />
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
