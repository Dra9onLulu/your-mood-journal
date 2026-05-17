import type { MoodStats } from '../types';
import { getMoodEmoji, getMoodColor } from '../utils';
import { TooltipInfo } from './TooltipInfo';
import '../styles/MoodStats.css';

interface MoodStatsProps {
  stats: MoodStats;
}

const conceptCards = [
  {
    title: 'Self-Monitoring',
    text: 'Notice your mood before and after coping. This builds awareness and helps you learn from patterns.',
  },
  {
    title: 'Cognitive Appraisal',
    text: 'Capture your automatic thoughts and reframe them in a more balanced way.',
  },
  {
    title: 'Emotion Regulation',
    text: 'Choose coping tools that help calm your body and mind.',
  },
  {
    title: 'Coping Strategies',
    text: 'Track which strategies improve your mood so you can use them again.',
  }
];

export const MoodStatsView: React.FC<MoodStatsProps> = ({ stats }) => {
  if (stats.totalEntries === 0) {
    return null;
  }

  const getMoodPercentage = (mood: string) => {
    if (stats.totalEntries === 0) return 0;
    return Math.round((stats.moodCounts[mood] / stats.totalEntries) * 100);
  };

  const topBodyFeelings = Object.entries(stats.commonBodyFeelings)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3);

  return (
    <div className="mood-stats">
      <h2>Your Psychology Insights</h2>

      <div className="concept-grid">
        {conceptCards.map(card => (
          <div key={card.title} className="concept-card">
            <div className="concept-heading">
              <h4>{card.title}</h4>
              <TooltipInfo title={card.title} description={card.text} />
            </div>
            <p>{card.text}</p>
          </div>
        ))}
      </div>

      <div className="stats-grid">
        <div className="stat-card highlight">
          <h3>Average Before Mood</h3>
          <div className="stat-value">{stats.averageMoodBefore}/10</div>
          <p className="sub-text">Self-monitoring baseline</p>
        </div>

        <div className="stat-card">
          <h3>Average After Mood</h3>
          <div className="stat-value">{stats.averageMoodAfter}/10</div>
          <p className="sub-text">After coping</p>
        </div>

        <div className="stat-card">
          <h3>Average Improvement</h3>
          <div className="stat-value">{stats.averageImprovement >= 0 ? `+${stats.averageImprovement}` : stats.averageImprovement}</div>
          <p className="sub-text">Mood change after coping</p>
        </div>

        <div className="stat-card">
          <h3>Coping Success</h3>
          <div className="stat-value">{stats.copingSuccessRate}%</div>
          <p className="sub-text">Mood improved or stayed the same</p>
        </div>
      </div>

      <div className="mood-distribution">
        <h3>Mood Category Distribution</h3>
        <div className="distribution-container">
          {['excellent', 'good', 'okay', 'bad', 'terrible'].map(mood => (
            <div key={mood} className="mood-bar-container">
              <div className="mood-info">
                <span className="mood-emoji">{getMoodEmoji(mood)}</span>
                <span className="mood-name">{mood}</span>
              </div>
              <div className="bar-wrapper">
                <div
                  className="bar"
                  style={{
                    width: `${getMoodPercentage(mood)}%`,
                    backgroundColor: getMoodColor(mood)
                  }}
                />
                <span className="percentage">{getMoodPercentage(mood)}%</span>
              </div>
              <span className="count">({stats.moodCounts[mood] || 0})</span>
            </div>
          ))}
        </div>
      </div>

      <div className="extra-insights">
        <div className="insight-block">
          <h3>Top Coping Strategies</h3>
          <ul>
            {stats.topCopingStrategies.length > 0 ? (
              stats.topCopingStrategies.map(strategy => <li key={strategy}>{strategy}</li>)
            ) : (
              <li>No coping choices logged yet.</li>
            )}
          </ul>
        </div>
        <div className="insight-block">
          <h3>Common Triggers</h3>
          <ul>
            {stats.topTriggers.length > 0 ? (
              stats.topTriggers.map(trigger => <li key={trigger}>{trigger}</li>)
            ) : (
              <li>No triggers logged yet.</li>
            )}
          </ul>
        </div>
        <div className="insight-block">
          <h3>Body Signals</h3>
          <ul>
            {topBodyFeelings.length > 0 ? (
              topBodyFeelings.map(([feeling, count]) => (
                <li key={feeling}>{feeling} ({count})</li>
              ))
            ) : (
              <li>No body sensations recorded yet.</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};
