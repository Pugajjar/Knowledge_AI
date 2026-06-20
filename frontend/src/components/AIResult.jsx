import { useState } from 'react';
import { marked } from 'marked';

function AIResult({ title, text, documentName }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  if (!text) return null;

  // Configure marked for line breaks and standard markdown rules
  marked.setOptions({
    breaks: true,
    gfm: true
  });

  const parsedHTML = marked.parse(text);

  return (
    <div className="ai-workspace-container">
      <div className="ai-result-header" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid #e0e0e0',
        paddingBottom: '12px',
        marginBottom: '16px'
      }}>
        <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, color: '#000000' }}>
          AI Workspace Result
        </h3>
        <div className="ai-result-actions" style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={handleCopy}
            className="logout-button"
            style={{ fontSize: '0.8rem', padding: '6px 12px' }}
          >
            {copied ? 'Copied!' : 'Copy'}
          </button>
          <button
            className="logout-button"
            style={{ fontSize: '0.8rem', padding: '6px 12px', opacity: 0.5, cursor: 'not-allowed' }}
            disabled
            title="Download PDF/TXT coming soon"
          >
            Download
          </button>
        </div>
      </div>

      <div className="ai-workspace-meta">
        <div className="workspace-meta-row">
          <span className="workspace-meta-label">DOCUMENT:</span>
          <span className="workspace-meta-value">{documentName || 'N/A'}</span>
        </div>
        <div className="workspace-meta-row">
          <span className="workspace-meta-label">AI MODE:</span>
          <span className="workspace-meta-value">{title || 'N/A'}</span>
        </div>
      </div>

      <div className="ai-workspace-content-section">
        <span className="workspace-meta-label" style={{ marginBottom: '4px', display: 'block' }}>RESULT:</span>
        <div
          className="ai-result-content markdown-body"
          dangerouslySetInnerHTML={{ __html: parsedHTML }}
        />
      </div>
    </div>
  );
}

export default AIResult;
