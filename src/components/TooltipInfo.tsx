import { useState } from 'react';
import '../styles/TooltipInfo.css';

interface TooltipInfoProps {
  title: string;
  description: string;
}

export const TooltipInfo: React.FC<TooltipInfoProps> = ({ title, description }) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="tooltip-container">
      <button
        className="tooltip-trigger"
        onClick={() => setIsVisible(!isVisible)}
        title={title}
        aria-label={`Info: ${title}`}
      >
        ?
      </button>
      {isVisible && (
        <div className="tooltip-content">
          <div className="tooltip-header">
            <strong>{title}</strong>
            <button
              className="tooltip-close"
              onClick={() => setIsVisible(false)}
              aria-label="Close tooltip"
            >
              ✕
            </button>
          </div>
          <p>{description}</p>
        </div>
      )}
    </div>
  );
};
