import { useState } from 'react';
import type { MoodEntry, BodyFeelingType } from '../types';
import { BODY_FEELINGS, COPING_STRATEGIES } from '../types';
import { getMoodCategoryFromScore, getMoodEmojiForScore } from '../utils';
import { TooltipInfo } from './TooltipInfo';
import '../styles/MoodEntry.css';

interface MoodEntryProps {
  onAdd: (entry: MoodEntry) => void;
}

const conceptTooltips = {
  selfMonitoring: {
    title: 'Self-Monitoring',
    description:
      'Self-monitoring means paying attention to how you feel right now. It helps you notice patterns and respond with care.',
  },
  cognitiveAppraisal: {
    title: 'Cognitive Appraisal',
    description:
      'Cognitive appraisal is how you interpret a situation. Noticing your first thought lets you see if it is helpful or not.',
  },
  bodyAwareness: {
    title: 'Body Awareness',
    description:
      'Body awareness helps you feel how emotions show up physically, like tightness, butterflies, or restlessness.',
  },
  copingStrategy: {
    title: 'Coping Strategy',
    description:
      'A coping strategy is an action you choose to manage stress or strong feelings in a healthier way.',
  },
};

export const MoodEntryForm: React.FC<MoodEntryProps> = ({ onAdd }) => {
  const [moodBefore, setMoodBefore] = useState(5);
  const [trigger, setTrigger] = useState('');
  const [automaticThought, setAutomaticThought] = useState('');
  const [cognitiveReframe, setCognitiveReframe] = useState('');
  const [bodyFeelings, setBodyFeelings] = useState<string[]>([]);
  const [copingStrategy, setCopingStrategy] = useState(COPING_STRATEGIES[0]);
  const [copingNotes, setCopingNotes] = useState('');
  const [moodAfter, setMoodAfter] = useState(5);
  const [note, setNote] = useState('');

  const bodyFeelingOptions = Object.entries(BODY_FEELINGS) as [BodyFeelingType, string][];
  const moodLabel = getMoodCategoryFromScore(moodBefore) as MoodEntry['mood'];

  const toggleBodyFeeling = (feeling: BodyFeelingType) => {
    setBodyFeelings(prev =>
      prev.includes(feeling)
        ? prev.filter(item => item !== feeling)
        : [...prev, feeling]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newEntry: MoodEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      moodBefore,
      trigger,
      automaticThought,
      cognitiveReframe,
      bodyFeelings,
      copingStrategy,
      copingNotes: copingNotes || undefined,
      moodAfter,
      note: note || undefined,
      mood: moodLabel,
      emoji: getMoodEmojiForScore(moodBefore),
      intensity: moodBefore,
    };

    onAdd(newEntry);

    setMoodBefore(5);
    setTrigger('');
    setAutomaticThought('');
    setCognitiveReframe('');
    setBodyFeelings([]);
    setCopingStrategy(COPING_STRATEGIES[0]);
    setCopingNotes('');
    setMoodAfter(5);
    setNote('');
  };

  return (
    <form className="mood-entry-form" onSubmit={handleSubmit}>
      <h2>Build a psychology-aware mood entry</h2>

      <div className="section-card">
        <div className="section-title">
          <h3>Self-Monitoring</h3>
          <TooltipInfo {...conceptTooltips.selfMonitoring} />
        </div>
        <p className="section-description">
          Start by rating how you feel before coping. This helps you track your mood over time.
        </p>
        <div className="form-group">
          <label htmlFor="moodBefore">Mood score before coping</label>
          <input
            type="range"
            id="moodBefore"
            min="1"
            max="10"
            value={moodBefore}
            onChange={e => setMoodBefore(parseInt(e.target.value))}
          />
          <div className="mood-preview">
            <span>{getMoodEmojiForScore(moodBefore)}</span>
            <span>{moodLabel} • {moodBefore}/10</span>
          </div>
        </div>
      </div>

      <div className="section-card">
        <div className="section-title">
          <h3>Cognitive Appraisal</h3>
          <TooltipInfo {...conceptTooltips.cognitiveAppraisal} />
        </div>
        <div className="form-group">
          <label htmlFor="trigger">Trigger</label>
          <input
            type="text"
            id="trigger"
            value={trigger}
            onChange={e => setTrigger(e.target.value)}
            placeholder="What happened or what are you thinking about?"
          />
        </div>
        <div className="form-group">
          <label htmlFor="automaticThought">Automatic thought</label>
          <textarea
            id="automaticThought"
            value={automaticThought}
            onChange={e => setAutomaticThought(e.target.value)}
            placeholder="What was your first thought in this situation?"
            rows={3}
          />
        </div>
        <div className="form-group">
          <label htmlFor="cognitiveReframe">Cognitive reframe</label>
          <textarea
            id="cognitiveReframe"
            value={cognitiveReframe}
            onChange={e => setCognitiveReframe(e.target.value)}
            placeholder="How can you reframe this thought in a kinder or more balanced way?"
            rows={3}
          />
        </div>
      </div>

      <div className="section-card">
        <div className="section-title">
          <h3>Body Awareness</h3>
          <TooltipInfo {...conceptTooltips.bodyAwareness} />
        </div>
        <p className="section-description">
          Notice physical sensations in your body when you feel this way.
        </p>
        <div className="checkbox-grid">
          {bodyFeelingOptions.map(([key, label]) => (
            <label key={key} className={`checkbox-chip ${bodyFeelings.includes(key) ? 'selected' : ''}`}>
              <input
                type="checkbox"
                value={key}
                checked={bodyFeelings.includes(key)}
                onChange={() => toggleBodyFeeling(key)}
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="section-card">
        <div className="section-title">
          <h3>Emotion Regulation</h3>
          <TooltipInfo {...conceptTooltips.copingStrategy} />
        </div>
        <div className="form-group">
          <label htmlFor="copingStrategy">Coping strategy</label>
          <select
            id="copingStrategy"
            value={copingStrategy}
            onChange={e => setCopingStrategy(e.target.value)}
          >
            {COPING_STRATEGIES.map(strategy => (
              <option key={strategy} value={strategy}>
                {strategy}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="copingNotes">Coping notes (optional)</label>
          <textarea
            id="copingNotes"
            value={copingNotes}
            onChange={e => setCopingNotes(e.target.value)}
            placeholder="What did you do and how did it feel?"
            rows={3}
          />
        </div>
      </div>

      <div className="section-card">
        <div className="section-title">
          <h3>Mood After Coping</h3>
          <TooltipInfo
            title="Mood After Coping"
            description="Rate how you feel after using your chosen strategy. This helps you see what works best for you."
          />
        </div>
        <div className="form-group">
          <label htmlFor="moodAfter">Mood score after coping</label>
          <input
            type="range"
            id="moodAfter"
            min="1"
            max="10"
            value={moodAfter}
            onChange={e => setMoodAfter(parseInt(e.target.value))}
          />
          <div className="mood-preview">
            <span>{getMoodEmojiForScore(moodAfter)}</span>
            <span>{getMoodCategoryFromScore(moodAfter)} • {moodAfter}/10</span>
          </div>
        </div>
      </div>

      <div className="section-card">
        <div className="form-group">
          <label htmlFor="note">Additional notes</label>
          <textarea
            id="note"
            value={note}
            onChange={e => setNote(e.target.value)}
            placeholder="Optional thoughts or reflections on this mood entry"
            rows={3}
          />
        </div>
      </div>

      <button type="submit" className="submit-btn">Save Entry</button>
    </form>
  );
};
