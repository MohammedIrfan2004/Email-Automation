import {
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Clock,
  Copy,
  HelpCircle,
  ListTodo,
  MessageSquareQuote,
  RefreshCw,
  Send,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  User,
  Zap
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useToast } from '../../context/ToastContext';
import { aiApi } from '../../services/api';
import { ActionItem, EmailThread, ReplyTone, ThreadAnalysis } from '../../types';

interface AiPowerHubProps {
  thread: EmailThread | null;
  onApplyReplyToComposer: (replyText: string, suggestedSubject?: string) => void;
}

type AiTab = 'summary' | 'security' | 'actions' | 'explain' | 'reply';

export const AiPowerHub: React.FC<AiPowerHubProps> = ({ thread, onApplyReplyToComposer }) => {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<AiTab>('summary');
  const [analysis, setAnalysis] = useState<ThreadAnalysis | null>(null);
  const [isLoadingAnalysis, setIsLoadingAnalysis] = useState(false);

  // Smart Reply state
  const [selectedTone, setSelectedTone] = useState<ReplyTone>('professional');
  const [promptHint, setPromptHint] = useState('');
  const [generatedReply, setGeneratedReply] = useState<string>('');
  const [isGeneratingReply, setIsGeneratingReply] = useState(false);

  // Action items local state
  const [actionItems, setActionItems] = useState<ActionItem[]>([]);

  useEffect(() => {
    if (!thread) {
      setAnalysis(null);
      setGeneratedReply('');
      return;
    }

    const fetchAnalysis = async () => {
      setIsLoadingAnalysis(true);
      try {
        const result = await aiApi.analyze(thread.id);
        setAnalysis(result);
        setActionItems(result.actionItems || []);
      } catch (err: any) {
        console.warn('AI analysis error:', err);
      } finally {
        setIsLoadingAnalysis(false);
      }
    };

    fetchAnalysis();
  }, [thread?.id]);

  const handleGenerateReply = async () => {
    if (!thread) return;
    setIsGeneratingReply(true);
    try {
      const res = await aiApi.generateReply(thread.id, selectedTone, promptHint);
      setGeneratedReply(res.replyText);
      showToast('Smart reply drafted with Gemini AI!', 'success');
    } catch (err: any) {
      showToast('Failed to generate reply', 'error');
    } finally {
      setIsGeneratingReply(false);
    }
  };

  const handleToggleTask = (id: string) => {
    setActionItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    showToast('Copied to clipboard!', 'info');
  };

  if (!thread) {
    return (
      <div className="w-84 lg:w-96 border-l border-slate-800/80 bg-slate-950/80 p-6 flex flex-col items-center justify-center text-center select-none shrink-0">
        <div className="w-12 h-12 rounded-2xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center mb-3 text-brand-400">
          <Sparkles className="w-6 h-6 animate-pulse" />
        </div>
        <h3 className="text-sm font-semibold text-slate-200">AI Intelligence Suite</h3>
        <p className="text-xs text-slate-400 max-w-[220px] mt-1">
          Select an email thread from the inbox to activate instant summarization, threat radar, and smart reply generator.
        </p>
      </div>
    );
  }

  const tones: { id: ReplyTone; label: string; emoji: string }[] = [
    { id: 'professional', label: 'Professional', emoji: '💼' },
    { id: 'friendly', label: 'Friendly', emoji: '😊' },
    { id: 'formal', label: 'Formal', emoji: '👔' },
    { id: 'concise', label: 'Concise', emoji: '⚡' },
    { id: 'empathetic', label: 'Empathetic', emoji: '🤝' }
  ];

  return (
    <div className="w-84 lg:w-96 border-l border-slate-800/80 bg-slate-950/90 flex flex-col h-full shrink-0">
      {/* Header */}
      <div className="p-3.5 border-b border-slate-800/80 flex items-center justify-between gap-2 bg-slate-900/60 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center text-white shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">
            MailMind Intelligence
          </span>
        </div>

        {isLoadingAnalysis && (
          <div className="flex items-center gap-1.5 text-[11px] text-brand-400 font-medium">
            <RefreshCw className="w-3 h-3 animate-spin" />
            <span>Analyzing...</span>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-5 p-1.5 bg-slate-900/80 border-b border-slate-800/80 text-[11px] font-semibold text-slate-400 select-none">
        <button
          onClick={() => setActiveTab('summary')}
          className={`py-1.5 rounded-lg flex flex-col items-center gap-1 transition-all ${
            activeTab === 'summary'
              ? 'bg-brand-600/20 text-brand-300 border border-brand-500/30'
              : 'hover:text-slate-200'
          }`}
          title="Summary"
        >
          <Zap className="w-3.5 h-3.5" />
          <span>TL;DR</span>
        </button>

        <button
          onClick={() => setActiveTab('security')}
          className={`py-1.5 rounded-lg flex flex-col items-center gap-1 transition-all ${
            activeTab === 'security'
              ? 'bg-brand-600/20 text-brand-300 border border-brand-500/30'
              : 'hover:text-slate-200'
          }`}
          title="Threat Radar"
        >
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>Threats</span>
        </button>

        <button
          onClick={() => setActiveTab('actions')}
          className={`py-1.5 rounded-lg flex flex-col items-center gap-1 transition-all ${
            activeTab === 'actions'
              ? 'bg-brand-600/20 text-brand-300 border border-brand-500/30'
              : 'hover:text-slate-200'
          }`}
          title="Action Items"
        >
          <ListTodo className="w-3.5 h-3.5" />
          <span>Tasks</span>
        </button>

        <button
          onClick={() => setActiveTab('explain')}
          className={`py-1.5 rounded-lg flex flex-col items-center gap-1 transition-all ${
            activeTab === 'explain'
              ? 'bg-brand-600/20 text-brand-300 border border-brand-500/30'
              : 'hover:text-slate-200'
          }`}
          title="Explain Email"
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Explain</span>
        </button>

        <button
          onClick={() => setActiveTab('reply')}
          className={`py-1.5 rounded-lg flex flex-col items-center gap-1 transition-all ${
            activeTab === 'reply'
              ? 'bg-brand-600/20 text-brand-300 border border-brand-500/30'
              : 'hover:text-slate-200'
          }`}
          title="Smart Reply"
        >
          <MessageSquareQuote className="w-3.5 h-3.5" />
          <span>Reply</span>
        </button>
      </div>

      {/* Tab Content Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* TAB 1: SUMMARY */}
        {activeTab === 'summary' && (
          <div className="space-y-4 animate-fade-in">
            {/* TLDR Box */}
            <div className="p-3.5 rounded-2xl bg-gradient-to-br from-brand-950/60 to-indigo-950/40 border border-brand-500/20 shadow-md">
              <div className="flex items-center gap-2 mb-1.5 text-brand-400 text-xs font-bold uppercase tracking-wider">
                <Zap className="w-3.5 h-3.5" />
                <span>Executive TL;DR</span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed font-medium">
                {analysis?.tldr || 'Synthesizing concise executive brief...'}
              </p>
            </div>

            {/* 3 Key Bullets */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                Key Thread Highlights
              </span>
              {(analysis?.summary || ['Extracting highlights...']).map((bullet, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80 text-xs text-slate-300 leading-relaxed"
                >
                  <div className="w-4 h-4 rounded-full bg-brand-500/20 text-brand-400 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <span>{bullet}</span>
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="pt-2">
              <button
                onClick={() => setActiveTab('reply')}
                className="w-full flex items-center justify-between p-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs text-slate-300 font-medium transition-all group"
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-brand-400" />
                  Generate AI Response for this email
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: SECURITY & PHISHING RADAR */}
        {activeTab === 'security' && (
          <div className="space-y-4 animate-fade-in">
            {/* Risk Gauge */}
            <div
              className={`p-4 rounded-2xl border ${
                (analysis?.spamScore ?? 0) > 70
                  ? 'bg-rose-950/40 border-rose-500/40'
                  : (analysis?.spamScore ?? 0) > 30
                  ? 'bg-amber-950/40 border-amber-500/40'
                  : 'bg-emerald-950/30 border-emerald-500/30'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Security Threat Score
                </span>
                <span
                  className={`text-xs font-extrabold uppercase px-2 py-0.5 rounded-md ${
                    (analysis?.spamScore ?? 0) > 70
                      ? 'bg-rose-500 text-white'
                      : (analysis?.spamScore ?? 0) > 30
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-emerald-500 text-white'
                  }`}
                >
                  {analysis?.phishingRisk || 'CLEAN'}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1.5">
                <div className="w-full h-2.5 rounded-full bg-slate-950 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      (analysis?.spamScore ?? 0) > 70
                        ? 'bg-rose-500'
                        : (analysis?.spamScore ?? 0) > 30
                        ? 'bg-amber-500'
                        : 'bg-emerald-500'
                    }`}
                    style={{ width: `${Math.max(5, analysis?.spamScore ?? 5)}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-slate-400 font-medium">
                  <span>0 (Safe)</span>
                  <span className="font-bold text-slate-200">{analysis?.spamScore ?? 0} / 100</span>
                  <span>100 (Critical)</span>
                </div>
              </div>
            </div>

            {/* Warning Reasons */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                Threat Indicators & Anomalies
              </span>

              {analysis?.warningReasons && analysis.warningReasons.length > 0 ? (
                analysis.warningReasons.map((reason, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-rose-950/30 border border-rose-500/30 text-xs text-rose-200 leading-relaxed"
                  >
                    <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    <span>{reason}</span>
                  </div>
                ))
              ) : (
                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-emerald-300 leading-relaxed">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>No suspicious links, spoofed headers, or credential harvesting detected.</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: ACTION ITEMS & DEADLINES */}
        {activeTab === 'actions' && (
          <div className="space-y-3 animate-fade-in">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
              Extracted Tasks ({actionItems.filter((t) => !t.completed).length} Pending)
            </span>

            {actionItems.length === 0 ? (
              <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 text-center text-xs text-slate-400">
                No open action items or explicit tasks extracted from this thread.
              </div>
            ) : (
              actionItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => handleToggleTask(item.id)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all ${
                    item.completed
                      ? 'bg-slate-900/30 border-slate-800/40 opacity-60'
                      : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <input
                      type="checkbox"
                      checked={item.completed}
                      onChange={() => {}}
                      className="mt-0.5 rounded text-brand-500 focus:ring-0 focus:ring-offset-0 bg-slate-800 border-slate-700"
                    />
                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-xs font-medium leading-relaxed ${
                          item.completed ? 'line-through text-slate-500' : 'text-slate-200'
                        }`}
                      >
                        {item.task}
                      </p>
                      <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                        {item.assignee && (
                          <span className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 font-medium flex items-center gap-1">
                            <User className="w-2.5 h-2.5 text-slate-400" />
                            {item.assignee}
                          </span>
                        )}
                        {item.deadline && (
                          <span className="text-[10px] px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-300 border border-amber-500/20 font-medium flex items-center gap-1">
                            <Clock className="w-2.5 h-2.5" />
                            {item.deadline}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 4: EXPLAIN THIS EMAIL */}
        {activeTab === 'explain' && (
          <div className="space-y-4 animate-fade-in">
            <div className="p-3.5 rounded-2xl bg-indigo-950/30 border border-indigo-500/20">
              <div className="flex items-center gap-2 mb-2 text-indigo-300 text-xs font-bold uppercase tracking-wider">
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Plain English Breakdown</span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">
                {analysis?.explanation || 'Analyzing email for complex jargon or legal terms...'}
              </p>
            </div>

            {analysis?.keyTakeaways && analysis.keyTakeaways.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                  Key Takeaways
                </span>
                {analysis.keyTakeaways.map((takeaway, i) => (
                  <div
                    key={i}
                    className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300 leading-relaxed flex items-start gap-2"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                    <span>{takeaway}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 5: SMART REPLY GENERATOR */}
        {activeTab === 'reply' && (
          <div className="space-y-4 animate-fade-in">
            {/* Tone Selector */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                Select Desired Tone
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {tones.map((t) => {
                  const isSelected = selectedTone === t.id;
                  return (
                    <button
                      key={t.id}
                      onClick={() => setSelectedTone(t.id)}
                      className={`px-2 py-1.5 rounded-xl text-xs font-medium flex items-center justify-center gap-1.5 transition-all ${
                        isSelected
                          ? 'bg-brand-600 text-white font-semibold shadow-md shadow-brand-600/30'
                          : 'bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-800 hover:text-slate-200'
                      }`}
                    >
                      <span>{t.emoji}</span>
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Prompt Guidance */}
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                Custom Instructions (Optional)
              </span>
              <input
                type="text"
                value={promptHint}
                onChange={(e) => setPromptHint(e.target.value)}
                placeholder="e.g., Mention I will follow up by Friday..."
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 placeholder:text-slate-500 focus:border-brand-500 focus:outline-none"
              />
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerateReply}
              disabled={isGeneratingReply}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-semibold text-xs shadow-md shadow-brand-600/20 transition-all disabled:opacity-50"
            >
              {isGeneratingReply ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Drafting Contextual Reply...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Generate Reply Draft</span>
                </>
              )}
            </button>

            {/* Generated Draft Box */}
            {generatedReply && (
              <div className="p-3 rounded-2xl bg-slate-900 border border-brand-500/30 space-y-3 animate-fade-in shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-[11px] font-bold uppercase text-brand-400">
                    Draft Preview ({selectedTone})
                  </span>
                  <button
                    onClick={() => copyToClipboard(generatedReply)}
                    className="text-slate-400 hover:text-white p-1 rounded-md transition-colors"
                    title="Copy"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="text-xs text-slate-200 whitespace-pre-wrap leading-relaxed max-h-48 overflow-y-auto">
                  {generatedReply}
                </div>

                <button
                  onClick={() =>
                    onApplyReplyToComposer(
                      generatedReply,
                      thread.subject.startsWith('Re:') ? thread.subject : `Re: ${thread.subject}`
                    )
                  }
                  className="w-full py-2 rounded-xl bg-brand-500 hover:bg-brand-400 text-slate-950 font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Send className="w-3 h-3" />
                  <span>Insert into Composer</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
