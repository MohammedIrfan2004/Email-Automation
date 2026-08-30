import DOMPurify from 'dompurify';
import React, { useEffect, useRef, useState } from 'react';

interface SandboxedHtmlViewerProps {
  htmlContent: string;
  className?: string;
}

export const SandboxedHtmlViewer: React.FC<SandboxedHtmlViewerProps> = ({ htmlContent, className = '' }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [iframeHeight, setIframeHeight] = useState<number>(200);

  // Sanitize the HTML with DOMPurify
  const sanitizedHtml = DOMPurify.sanitize(htmlContent, {
    ADD_ATTR: ['target'],
    FORBID_TAGS: ['script', 'iframe', 'object', 'embed', 'form'],
    FORBID_ATTR: ['onerror', 'onload', 'onclick', 'onmouseover']
  });

  const injectedDoc = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <style>
          * { box-sizing: border-box; }
          body {
            margin: 0;
            padding: 16px;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
            font-size: 14.5px;
            line-height: 1.65;
            color: #334155;
            background-color: #ffffff;
            word-break: break-word;
          }
          a {
            color: #4f46e5;
            text-decoration: underline;
          }
          img {
            max-width: 100% !important;
            height: auto !important;
            border-radius: 6px;
          }
          blockquote {
            margin: 12px 0;
            padding-left: 14px;
            border-left: 3px solid #cbd5e1;
            color: #64748b;
          }
          table {
            max-width: 100% !important;
            border-collapse: collapse;
          }
          pre, code {
            font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
            background-color: #f1f5f9;
            padding: 2px 4px;
            border-radius: 4px;
            font-size: 13px;
          }
        </style>
      </head>
      <body>
        <div id="email-content">${sanitizedHtml}</div>
        <script>
          function updateHeight() {
            var body = document.body;
            var html = document.documentElement;
            var height = Math.max(
              body.scrollHeight, body.offsetHeight,
              html.clientHeight, html.scrollHeight, html.offsetHeight
            );
            window.parent.postMessage({ type: 'RESIZE_IFRAME', height: height + 30 }, '*');
          }
          window.addEventListener('load', updateHeight);
          window.addEventListener('resize', updateHeight);
          setTimeout(updateHeight, 300);
          setTimeout(updateHeight, 1000);
        </script>
      </body>
    </html>
  `;

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === 'RESIZE_IFRAME' && typeof event.data.height === 'number') {
        setIframeHeight(Math.max(160, event.data.height));
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return (
    <div className={`w-full rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm bg-white ${className}`}>
      <iframe
        ref={iframeRef}
        srcDoc={injectedDoc}
        title="Sanitized Email Body"
        sandbox="allow-same-origin allow-scripts allow-popups"
        style={{
          width: '100%',
          height: `${iframeHeight}px`,
          border: 'none',
          display: 'block'
        }}
      />
    </div>
  );
};
