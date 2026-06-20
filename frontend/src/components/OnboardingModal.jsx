import { useState } from 'react';

const slides = [
  {
    title: "Upload your learning material",
    description: "Upload PDF, PPT, DOC or TXT files and let KnowledgeAI understand your content."
  },
  {
    title: "AI Powered Learning",
    description: "Generate summaries, flashcards, quizzes and ask questions from your uploaded document."
  },
  {
    title: "Interactive Workspace",
    description: "Select any AI tool and transform your document into useful study material."
  },
  {
    title: "Ask Anything",
    description: "Ask questions and get answers based only on your uploaded document."
  }
];

function OnboardingModal({ onClose }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isClosing, setIsClosing] = useState(false);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const handlePrevious = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const handleComplete = () => {
    setIsClosing(true);
    sessionStorage.setItem('knowledgeAI_session_intro_seen', 'true');
    setTimeout(() => {
      onClose();
    }, 300); // Wait for transition animation to finish
  };

  const slide = slides[currentSlide];

  return (
    <div className={`onboarding-overlay ${isClosing ? 'closing' : ''}`}>
      <div className="onboarding-modal">
        <div className="onboarding-header">
          <span className="onboarding-brand">KnowledgeAI</span>
          <span className="onboarding-tagline">Your AI Learning Workspace</span>
        </div>

        <div className="onboarding-content">
          <div className="onboarding-slide-info">
            <h2 className="onboarding-title">{slide.title}</h2>
            <p className="onboarding-description">{slide.description}</p>
          </div>
          
          {currentSlide === slides.length - 1 && (
            <div className="onboarding-action fade-in-element">
              <button onClick={handleComplete} className="primary-button start-learning-btn">
                Start Learning
              </button>
            </div>
          )}
        </div>

        <div className="onboarding-navigation">
          <button 
            onClick={handlePrevious} 
            className="nav-btn prev-btn"
            disabled={currentSlide === 0}
          >
            &lt; Previous
          </button>
          
          <span className="slide-counter">
            {currentSlide + 1} / {slides.length}
          </span>
          
          <button 
            onClick={currentSlide === slides.length - 1 ? handleComplete : handleNext} 
            className="nav-btn next-btn"
          >
            {currentSlide === slides.length - 1 ? 'Finish >' : 'Next >'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default OnboardingModal;
