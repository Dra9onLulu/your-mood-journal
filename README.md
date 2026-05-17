# 🎭 Mood Journal - College Student Edition

A modern web app for college students to track their mood, emotions, and mental wellness journey. Built with React, TypeScript, and Vite.

## ✨ Features

### 📝 Daily Mood Logging
- Log your mood in 5 categories: Excellent 😄, Good 😊, Okay 😐, Bad 😔, Terrible 😢
- Rate mood intensity on a 1-10 scale
- Add personal notes and reflections
- Track mood triggers and current activities
- All entries timestamped automatically

### 📚 Mood History
- View all past mood entries organized by date
- See mood triggers and activities for each entry
- Delete entries as needed
- Categorized view with date grouping

### 📊 Insights & Analytics
- Overall mood average (normalized to 5-point scale)
- This week's average mood trend
- Total number of entries tracked
- Most common mood identification
- Visual mood distribution with percentages
- AI-powered mood interpretation

### 💾 Local Storage
- All data persists in browser's localStorage
- No server required
- Private and secure - your data stays on your device
- Automatic save on every entry

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

### Development

Start the development server:
```bash
npm run dev
```

The app will open at `http://localhost:5173/`

The development server supports Hot Module Replacement (HMR) - changes to your code will reflect immediately.

### Build for Production

Build the app:
```bash
npm run build
```

Output will be in the `dist/` folder.

Preview the production build:
```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── MoodEntry.tsx      # Form for logging new mood entries
│   ├── MoodHistory.tsx    # View past entries
│   └── MoodStats.tsx      # Analytics and insights dashboard
├── styles/
│   ├── MoodEntry.css      # Mood entry form styling
│   ├── MoodHistory.css    # History view styling
│   └── MoodStats.css      # Stats dashboard styling
├── types.ts               # TypeScript interfaces
├── utils.ts               # Utility functions and calculations
├── App.tsx                # Main app component
├── App.css                # App-level styling
├── main.tsx               # React entry point
└── index.css              # Global styles
```

## 🎯 How to Use

### Creating an Entry
1. Click on "📝 New Entry" tab
2. Select your current mood by clicking an emoji
3. Set the intensity from 1-10
4. Write what's on your mind (optional)
5. Add mood triggers (optional) - what caused this mood?
6. List current activities (optional) - what are you doing?
7. Click "Save Entry"

### Viewing History
1. Click on "📚 History" tab to see all past entries
2. Entries are organized by date (most recent first)
3. Click the ✕ button to delete an entry

### Checking Insights
1. Click on "📊 Insights" tab
2. View your mood statistics:
   - Overall average mood
   - This week's trend
   - Total entries
   - Most common mood
   - Mood distribution chart

## 🛠 Technical Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server
- **CSS3** - Styling with flexbox and grid
- **localStorage** - Data persistence

## 🎨 Design Features

- **Responsive Design** - Works on mobile, tablet, and desktop
- **Gradient Background** - Modern purple gradient aesthetic
- **Smooth Animations** - Transitions and hover effects
- **Intuitive UI** - Easy navigation with tab-based interface
- **Color-Coded Moods** - Each mood has a distinct color
- **Accessible** - Proper semantic HTML and ARIA labels

## 💡 Tips for College Students

1. **Make it a Habit** - Log your mood at the same time daily for patterns
2. **Track Triggers** - Identify what affects your mental health
3. **Review Weekly** - Check insights to see trends in your wellbeing
4. **Be Honest** - This is for you - no judgment
5. **Use for Wellness** - Share insights with counselors or mental health professionals if needed

## 📱 Browser Support

- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🔒 Privacy

Your mood data is stored entirely in your browser using localStorage. No data is sent to any server. This is a completely private application.

## 🚦 Future Features (Roadmap)

- [ ] Export data as CSV/PDF
- [ ] Mood patterns visualization
- [ ] Weekly/monthly summaries
- [ ] Dark mode
- [ ] Data backup/restore
- [ ] Multiple device sync (with authentication)
- [ ] Mood predictions using ML

## 📝 License

MIT

## 🤝 Contributing

Feel free to fork, modify, and use for your own mental wellness journey!

---

**Remember**: This app is a personal wellness tool, not a replacement for professional mental health care. If you're struggling, please reach out to your campus counseling center or a mental health professional.

💙 Be kind to yourself.
