import type { MoodEntry } from '../types';
import { getMoodCategoryFromScore, getMoodEmojiForScore, getMoodColor, formatDate } from '../utils';
import { BODY_FEELINGS } from '../types';
import '../styles/MoodHistory.css';

interface MoodHistoryProps {
  entries: MoodEntry[];
  onDelete: (id: string) => void;
}

export const MoodHistory: React.FC<MoodHistoryProps> = ({ entries, onDelete }) => {
  const sortedEntries = [...entries].sort((a, b) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  if (sortedEntries.length === 0) {
    return (
      <div className="mood-history">
        <h2>Your Mood History</h2>
        <p className="empty-state">No entries yet. Start tracking your mood and your thoughts.</p>
      </div>
    );
  }

  const groupedByDate: Record<string, MoodEntry[]> = {};
  sortedEntries.forEach(entry => {
    if (!groupedByDate[entry.date]) {
      groupedByDate[entry.date] = [];
    }
    groupedByDate[entry.date].push(entry);
  });

  const bodyFeelingLabels = (feelings: string[]) =>
    feelings.map(feeling => BODY_FEELINGS[feeling as keyof typeof BODY_FEELINGS] || feeling);

  return (
    <div className="mood-history">
      <h2>Your Mood History</h2>
      <div className="history-container">
        {Object.entries(groupedByDate).map(([date, dayEntries]) => (
          <div key={date} className="date-group">
            <h3 className="date-header">{formatDate(date)}</h3>
            <div className="entries-list">
              {dayEntries.map(entry => {
                const category = getMoodCategoryFromScore(entry.moodBefore);
                const improvement = entry.moodAfter - entry.moodBefore;

                return (
                  <div
                    key={entry.id}
                    className="entry-card"
                    style={{ borderLeftColor: getMoodColor(category) }}
                  >
                    <div className="entry-header">
                      <div className="entry-main">
                        <span className="entry-emoji">{getMoodEmojiForScore(entry.moodBefore)}</span>
                        <div>
                          <div className="entry-mood">{category}</div>
                          <div className="entry-subtitle">Before: {entry.moodBefore}/10</div>
                        </div>
                      </div>
                      <div className="entry-after">
                        <span>After: {entry.moodAfter}/10</span>
                        <span className={`improvement ${improvement >= 0 ? 'positive' : 'negative'}`}>
                          {improvement >= 0 ? `+${improvement}` : improvement}
                        </span>
                      </div>
                    </div>

                    <div className="entry-section">
                      <h4>Trigger</h4>
                      <p>{entry.trigger || 'Not specified'}</p>
                    </div>

                    <div className="entry-section">
                      <div className="entry-label-row">
                        <h4>Automatic thought</h4>
                      </div>
                      <p>{entry.automaticThought || 'Not specified'}</p>
                    </div>

                    <div className="entry-section">
                      <h4>Cognitive reframe</h4>
                      <p>{entry.cognitiveReframe || 'Not specified'}</p>
                    </div>

                    {entry.bodyFeelings && entry.bodyFeelings.length > 0 && (
                      <div className="entry-section">
                        <h4>Body feelings</h4>
                        <div className="entry-tags">
                          {bodyFeelingLabels(entry.bodyFeelings).map((feeling, idx) => (
                            <span key={idx} className="tag body-tag">{feeling}</span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="entry-section">
                      <h4>Coping strategy</h4>
                      <p>{entry.copingStrategy}</p>
                      {entry.copingNotes && <p className="entry-note">{entry.copingNotes}</p>}
                    </div>

                    {entry.note && (
                      <div className="entry-section">
                        <h4>Reflection</h4>
                        <p>{entry.note}</p>
                      </div>
                    )}

                    <button
                      className="delete-btn"
                      onClick={() => onDelete(entry.id)}
                      title="Delete entry"
                    >
                      ✕
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
