import { useEffect, useState } from 'react';
import usePokedexSound from '../hooks/usePokedexSound';
import '../assets/styles/saveDialog.css';

function SaveGameDialog({ isOpen, onClose, fileUrl, fileName = 'MarkIvanbern_CV.pdf' }) {
  const [isSaving, setIsSaving] = useState(false);
  const [progress, setProgress] = useState(0);
  const { playClick, playSave } = usePokedexSound();

  useEffect(() => {
    if (!isOpen) {
      setIsSaving(false);
      setProgress(0);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleYes = () => {
    playSave();
    setIsSaving(true);
    setProgress(0);

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 12;
      if (currentProgress > 100) {
        currentProgress = 100;
      }
      setProgress(currentProgress);

      if (currentProgress === 100) {
        clearInterval(interval);
        setTimeout(() => {
          // Open in new tab
          window.open(fileUrl, '_blank');
          onClose(); // Close dialog after opening
        }, 500);
      }
    }, 150); // Total save time around 1.2s to match the sound
  };

  const handleNo = () => {
    playClick();
    onClose();
  };

  return (
    <div className="save-dialog-overlay" onClick={isSaving ? undefined : handleNo}>
      <div className="save-dialog-box" onClick={(e) => e.stopPropagation()}>
        <div className="save-dialog-content">
          {isSaving ? (
            <div className="save-progress-container">
              <p>Accessing data... Please wait.</p>
              <div className="save-progress-bar">
                <div className="save-progress-fill" style={{ width: `${progress}%` }}></div>
              </div>
            </div>
          ) : (
            <div className="save-prompt">
              <div className="save-prompt-text">
                <p>Access Trainer Mark's data log?</p>
              </div>
              <div className="save-dialog-choices">
                <button className="save-choice-btn" onClick={handleYes}>
                  YES
                </button>
                <button className="save-choice-btn" onClick={handleNo}>
                  NO
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SaveGameDialog;
