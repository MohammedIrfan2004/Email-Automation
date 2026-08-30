import {
  RefreshCw,
  Send,
  Sparkles,
  Wand2,
  X,
  Zap
} from 'lucide-react';
import React, { useState } from 'react';
import { useToast } from '../../context/ToastContext';
import { aiApi, emailApi } from '../../services/api';

interface ComposeModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTo?: string;
  initialSubject?: string;
  initialBody?: string;
  threadId?: string;
  onSuccess: () => void;
}

export const ComposeModal: React.FC<ComposeModalProps> = ({
  isOpen,
  onClose,
  initialTo = '',
  initialSubject = '',
  initialBody = '',
  threadId,
  onSuccess
}) => {
  const { showToast } = useToast();
  const [to, setTo] = useState(initialTo);
  const [subject, setSubject] = useState(initialSubject);
  const [body, setBody] = useState(initialBody);
  const [isSending, setIsSending] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [enhancingMode, setEnhancingMode] = useState<string | null>(null);

  // Sync props when opening
  React.useEffect(() => {
    setTo(initialTo);
    setSubject(initialSubject);
    setBody(initialBody);
  }, [initialTo, initialSubject, initialBody, isOpen]);

  if (!isOpen) return null;

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!to.trim()) {
      showToast('Recipient address is required', 'error');
      return;
    }
    if (!body.trim()) {
      showToast('Email body cannot be empty', 'error');
      return;
    }

    setIsSending(true);
    try {
      await emailApi.sendEmail({
        to,
        subject: subject || '(No Subject)',
        body,
        threadId
      });
      showToast('Message sent successfully!', 'success');
      onSuccess();
      onClose();
    } catch (err: any) {
      showToast('Failed to send email', 'error');
    } finally {
      setIsSending(false);
    }
  };

  const handleEnhance = async (mode: 'polish' | 'formal' | 'friendly' | 'concise' | 'subject') => {
    if (!body.trim() && mode !== 'subject') {
      showToast('Please type some draft text before enhancing', 'warning');
      return;
    }

    setIsEnhancing(true);
    setEnhancingMode(mode);
    try {
      const res = await aiApi.enhanceDraft({ draftText: body || subject, mode });
      if (mode === 'subject') {
        const firstLine = res.enhancedText.split('\n')[0].replace(/^\d+\.\s*/, '');
        setSubject(firstLine);
        showToast('AI subject line generated!', 'success');
      } else {
        setBody(res.enhancedText);
        showToast(`Draft enhanced with ${mode} style!`, 'success');
      }
    } catch (err: any) {
      showToast('AI enhancement failed', 'error');
    } finally {
      setIsEnhancing(false);
      setEnhancingMode(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-5 py-3.5 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-brand-400" />
            <h3 className="text-sm font-bold text-slate-100">
              {threadId ? 'Reply to Thread' : 'New Message'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* AI Enhancement Toolbar */}
        <div className="px-4 py-2 bg-slate-950/40 border-b border-slate-800/80 flex items-center justify-between gap-2 overflow-x-auto select-none">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[11px] font-bold text-brand-400 flex items-center gap-1">
              <Wand2 className="w-3 h-3" />
              <span>AI Polish:</span>
            </span>

            <button
              type="button"
              onClick={() => handleEnhance('polish')}
              disabled={isEnhancing}
              className="text-xs px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium transition-colors disabled:opacity-50"
            >
              {isEnhancing && enhancingMode === 'polish' ? 'Polishing...' : '✨ Polish Grammar'}
            </button>

            <button
              type="button"
              onClick={() => handleEnhance('formal')}
              disabled={isEnhancing}
              className="text-xs px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium transition-colors disabled:opacity-50"
            >
              {isEnhancing && enhancingMode === 'formal' ? 'Rewriting...' : '👔 Formal'}
            </button>

            <button
              type="button"
              onClick={() => handleEnhance('friendly')}
              disabled={isEnhancing}
              className="text-xs px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium transition-colors disabled:opacity-50"
            >
              {isEnhancing && enhancingMode === 'friendly' ? 'Rewriting...' : '😊 Friendly'}
            </button>

            <button
              type="button"
              onClick={() => handleEnhance('concise')}
              disabled={isEnhancing}
              className="text-xs px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium transition-colors disabled:opacity-50"
            >
              {isEnhancing && enhancingMode === 'concise' ? 'Shortening...' : '⚡ Concise'}
            </button>

            <button
              type="button"
              onClick={() => handleEnhance('subject')}
              disabled={isEnhancing}
              className="text-xs px-2.5 py-1 rounded-lg bg-indigo-950/60 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-900/60 font-medium transition-colors disabled:opacity-50"
            >
              {isEnhancing && enhancingMode === 'subject' ? 'Generating...' : '💡 Auto Subject'}
            </button>
          </div>
        </div>

        {/* Compose Form */}
        <form onSubmit={handleSend} className="flex-1 flex flex-col overflow-hidden">
          <div className="p-4 space-y-3 border-b border-slate-800">
            {/* Recipient */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-400 w-16">To:</span>
              <input
                type="email"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                placeholder="recipient@example.com"
                required
                className="flex-1 bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
              />
            </div>

            {/* Subject */}
            <div className="flex items-center gap-2 border-t border-slate-800/60 pt-3">
              <span className="text-xs font-semibold text-slate-400 w-16">Subject:</span>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Subject of your message"
                className="flex-1 bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Body Textarea */}
          <div className="flex-1 p-4 overflow-y-auto">
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Write your email here, or use the AI tools above to generate and polish your draft..."
              rows={12}
              className="w-full h-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none resize-none leading-relaxed font-sans"
            />
          </div>

          {/* Footer Actions */}
          <div className="p-4 bg-slate-950/60 border-t border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-brand-400" />
                Gemini Assistant Active
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                Discard
              </button>

              <button
                type="submit"
                disabled={isSending}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-brand-600/30 transition-all disabled:opacity-50"
              >
                {isSending ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
