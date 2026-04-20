import { useEffect, useState } from 'react';
import usePokedexSound from '../hooks/usePokedexSound';
import '../assets/styles/saveDialog.css';

function SaveGameDialog({ isOpen, onClose, fileUrl, fileName = 'MarkIvanbern_CV.pdf' }) {
  const [dialogState, setDialogState] = useState('idle'); // 'idle', 'loading', 'done'
  const [progress, setProgress] = useState(0);
  const { playClick, playSave } = usePokedexSound();

  useEffect(() => {
    if (!isOpen) {
      setDialogState('idle');
      setProgress(0);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleYes = () => {
    playSave();
    setDialogState('loading');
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
          setDialogState('done');
        }, 500);
      }
    }, 150);
  };

  const handleNo = () => {
    playClick();
    onClose();
  };

  const handleFinish = () => {
    playClick();
    onClose();
  };

  return (
    <div className="save-dialog-overlay" onClick={dialogState === 'idle' ? handleNo : undefined}>
      <div className="save-dialog-box" onClick={(e) => e.stopPropagation()}>
        <div className="save-dialog-content">
          {dialogState === 'loading' ? (
            <div className="save-progress-container">
              <p>Accessing data... Please wait.</p>
              <div className="save-progress-bar">
                <div className="save-progress-fill" style={{ width: `${progress}%` }}></div>
              </div>
            </div>
          ) : dialogState === 'done' ? (
            <div className="save-prompt">
              <div className="save-prompt-text">
                <p>Data successfully retrieved!</p>
              </div>
              <div className="save-dialog-choices">
                <a 
                  href={fileUrl} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="save-choice-btn"
                  onClick={handleFinish}
                  style={{ textDecoration: 'none' }}
                >
                  OPEN LOG
                </a>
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
