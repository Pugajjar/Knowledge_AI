import { useRef, useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../services/api.js';
import {
  generateSummary,
  generateFlashcards,
  generateQuiz,
  askDocument
} from '../services/aiService.js';
import AIResult from '../components/AIResult.jsx';
import logoImg from '../assets/logo.png';
import OnboardingModal from '../components/OnboardingModal.jsx';

function Dashboard() {
  const { currentUser, logout } = useAuth();
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState('idle'); // 'idle' | 'uploading' | 'success' | 'error'
  const [message, setMessage] = useState('');
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    const onboardingCompleted = sessionStorage.getItem('knowledgeAI_session_intro_seen');
    if (!onboardingCompleted) {
      setShowOnboarding(true);
    }
  }, []);

  // AI workspace states
  const [documentId, setDocumentId] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const [aiResult, setAiResult] = useState('');
  const [aiResultTitle, setAiResultTitle] = useState('');
  const [chatQuestion, setChatQuestion] = useState('');

  const handlePanelClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setSelectedFile(file);
    setUploadStatus('uploading');
    setMessage('');
    setDocumentId(null);
    setAiResult('');
    setAiError('');
    setValidationError('');

    const formData = new FormData();
    formData.append('file', file);
    if (currentUser) {
      formData.append('userId', currentUser.uid);
    }

    try {
      const response = await api.post('/api/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data && response.data.success) {
        setUploadStatus('success');
        setDocumentId(response.data.documentId);
        setMessage(response.data.message || 'File uploaded successfully.');
      } else {
        setUploadStatus('error');
        setMessage('Upload failed. Unexpected response from server.');
      }
    } catch (error) {
      console.error(error);
      setUploadStatus('error');
      setMessage(
        error.response?.data?.message || 'Upload failed. Please ensure the backend is running.'
      );
    }
  };

  const handleLogout = async () => {
    try {
      sessionStorage.removeItem('knowledgeAI_session_intro_seen');
      await logout();
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  const getInitials = () => {
    if (!currentUser || !currentUser.email) return 'U';
    return currentUser.email.substring(0, 2).toUpperCase();
  };

  const handleAIAction = async (actionType, apiCall) => {
    if (!documentId || !currentUser) return;
    setAiLoading(true);
    setAiError('');
    setAiResult('');
    setAiResultTitle(actionType);

    try {
      const data = await apiCall();
      if (data && data.success) {
        setAiResult(data.response);
      } else {
        setAiError('Failed to get a response from Gemini.');
      }
    } catch (err) {
      console.error(err);
      setAiError(err.response?.data?.message || err.message || 'AI action execution failed.');
    } finally {
      setAiLoading(false);
    }
  };

  const triggerSummary = () => {
    if (!documentId) {
      setValidationError('Please Upload the Material First!');
      return;
    }
    setValidationError('');
    handleAIAction('Document Summary', () => generateSummary(documentId, currentUser.uid));
  };

  const triggerFlashcards = () => {
    if (!documentId) {
      setValidationError('Please Upload the Material First!');
      return;
    }
    setValidationError('');
    handleAIAction('Revision Flashcards', () => generateFlashcards(documentId, currentUser.uid));
  };

  const triggerQuiz = () => {
    if (!documentId) {
      setValidationError('Please Upload the Material First!');
      return;
    }
    setValidationError('');
    handleAIAction('Practice MCQ Quiz', () => generateQuiz(documentId, currentUser.uid));
  };

  const triggerChat = (e) => {
    e.preventDefault();
    if (!chatQuestion.trim()) return;
    handleAIAction(`Q: ${chatQuestion}`, () =>
      askDocument(documentId, chatQuestion, currentUser.uid)
    );
    setChatQuestion('');
  };

  return (
    <main className="dashboard-page">
      <nav className="navbar">
        <div className="nav-brand" style={{ display: 'flex', alignItems: 'center' }}>
          <img src={logoImg} alt="KnowledgeAI Logo" style={{ height: '36px', width: 'auto' }} />
        </div>
        <div className="nav-profile">
          <span className="user-email">{currentUser?.email}</span>
          <div className="profile-placeholder">{getInitials()}</div>
          <button onClick={handleLogout} className="logout-button">Log Out</button>
        </div>
      </nav>

      <section className="dashboard-content">
        <div className="workspace-layout">
          {/* LEFT PANE */}
          <div className="left-pane">
            {/* Section 1: Upload Material */}
            <div className="pane-card">
              <h3 className="section-subtitle">Upload Material</h3>
              <div className="upload-container">
                <div className="upload-panel" onClick={handlePanelClick}>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept=".pdf,.ppt,.pptx,.doc,.docx,.txt"
                    style={{ display: 'none' }}
                  />
                  <div className="upload-icon">+</div>
                  <h1 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Upload your learning material</h1>
                  <p>PDF | PPT | DOC | TXT</p>
                </div>

                {selectedFile && (
                  <div className="file-info-bar" style={{ marginTop: '12px' }}>
                    <span className="file-name" style={{ fontSize: '0.85rem' }}>{selectedFile.name}</span>
                    {uploadStatus === 'uploading' && <span className="status status-uploading">Uploading...</span>}
                    {uploadStatus === 'success' && <span className="status status-success">✓ Uploaded</span>}
                    {uploadStatus === 'error' && <span className="status status-error">✗ Failed</span>}
                  </div>
                )}

                {message && (
                  <div className={`upload-feedback-message ${uploadStatus}`} style={{ marginTop: '12px', fontSize: '0.85rem' }}>
                    {message}
                  </div>
                )}
              </div>
            </div>

            {/* Section 2: AI Action Cards */}
            <div className="pane-card">
              <h3 className="section-subtitle">AI Action Cards</h3>
              <div className="ai-feature-cards-grid">
                <button onClick={triggerSummary} className="ai-feature-card card-summarize" disabled={aiLoading}>
                  Summarize
                </button>
                <button onClick={triggerFlashcards} className="ai-feature-card card-flashcards" disabled={aiLoading}>
                  Create Flashcards
                </button>
                <button onClick={triggerQuiz} className="ai-feature-card card-quiz" disabled={aiLoading}>
                  Generate Quiz
                </button>
              </div>
              
              {validationError && (
                <div className="validation-error">
                  {validationError}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT PANE */}
          <div className="right-pane">
            {documentId ? (
              <div className="ai-workspace-panel">
                <div className="section-heading" style={{ borderBottom: '1px solid #f0f0f0', paddingBottom: '16px', marginBottom: '20px' }}>
                  <p className="eyebrow">Interactive Workspace</p>
                  <h2 style={{ fontSize: '1.3rem', margin: 0 }}>Document: {selectedFile?.name}</h2>
                </div>

                <div className="workspace-results-area">
                  {aiLoading && (
                    <div className="workspace-status-message loading">
                      Gemini is processing your request...
                    </div>
                  )}

                  {aiError && (
                    <div className="workspace-status-message error">
                      {aiError}
                    </div>
                  )}

                  <AIResult title={aiResultTitle} text={aiResult} documentName={selectedFile?.name} />
                </div>

                {/* Ask Document input bar at the bottom */}
                <form onSubmit={triggerChat} className="workspace-chat-form">
                  <input
                    type="text"
                    placeholder="Ask document a question..."
                    value={chatQuestion}
                    onChange={(e) => setChatQuestion(e.target.value)}
                    disabled={aiLoading}
                  />
                  <button type="submit" disabled={aiLoading || !chatQuestion.trim()}>
                    Ask
                  </button>
                </form>
              </div>
            ) : (
              <div className="workspace-placeholder">
                <div className="workspace-placeholder-content">
                  <h3>AI Document Workspace</h3>
                  <p>Please upload a learning material from the left panel to activate your workspace and start generating summaries, flashcards, or quizzes.</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Recent Workspaces section remains at the bottom, outside the layout columns */}
        <section className="workspace-section" style={{ marginTop: '48px' }}>
          <div className="section-heading">
            <p className="eyebrow">Recent</p>
            <h2>Recent Workspaces</h2>
          </div>

          <div className="workspace-grid">
            <article className="workspace-card">
              <h3>Operating System Notes</h3>
              <p>Workspace placeholder</p>
            </article>
            <article className="workspace-card">
              <h3>Research Paper</h3>
              <p>Workspace placeholder</p>
            </article>
            <article className="workspace-card">
              <h3>Assignment Material</h3>
              <p>Workspace placeholder</p>
            </article>
          </div>
        </section>
      </section>
      {showOnboarding && (
        <OnboardingModal onClose={() => setShowOnboarding(false)} />
      )}
    </main>
  );
}

export default Dashboard;
