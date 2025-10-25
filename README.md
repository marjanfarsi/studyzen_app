# Student Chaos Manager - Hackathon Demo

> Transform academic chaos into organized success with AI-powered homework management

## Quick Start (Demo Ready in 2 Minutes)

### Prerequisites
- Node.js 16+ installed
- npm or yarn

### Setup & Run

1. **Install Dependencies**
```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..
```

2. **Start Backend Server**
```bash
cd server
npm run dev
```
Server runs on http://localhost:5000

3. **Start Frontend (New Terminal)**
```bash
npm run dev
```
App opens on http://localhost:5173

### Demo Features Showcase

#### 1. AI Homework Analyzer
- Navigate to Tasks page
- Click "AI Analyze" on any homework
- See complexity analysis, timeline suggestions, and YouTube resources

#### 2. Grading Rubric Checker
- Navigate to "Rubric Checker" in sidebar
- Paste sample homework content
- Get instant scoring and improvement suggestions

#### 3. Smart Features
- Automatic complexity detection
- Learning resource recommendations
- Timeline optimization (Start by, Finish by, Review by)
- Knowledge area extraction
- "Extra mile" suggestions for better grades

## Tech Stack

**Frontend:** React 18, Vite, Tailwind CSS, Framer Motion
**Backend:** Node.js, Express, SQLite
**AI:** Custom pattern-matching algorithms (no API costs)
**Integration:** YouTube Data API for learning resources

## Key Innovation

- **Zero API Costs:** Smart pattern matching instead of expensive AI APIs
- **Works Offline:** All AI features work without internet
- **Instant Analysis:** Real-time homework complexity assessment
- **Actionable Insights:** Specific, useful advice for students

## Demo Data Included

The app comes pre-loaded with 5 realistic homework assignments:
- React Task Manager (Web Development)
- Binary Search Tree (Data Structures)
- AI Healthcare Research Paper
- Database Design Project
- Statistics Hypothesis Testing

## For Judges

**Problem Solved:** Students struggle to prioritize homework and often miss key requirements

**Solution:** AI-powered analysis that:
- Estimates time needed accurately
- Suggests optimal start times
- Checks work against rubrics
- Provides relevant learning resources

**Impact:** Helps students improve grades, reduce stress, and learn more effectively

## File Structure
```
student-chaos-manager/
├── src/                    # React frontend
│   ├── components/         # UI components
│   ├── pages/             # Page components
│   ├── services/          # API services
│   └── data/              # Demo data
├── server/                # Express backend
│   ├── src/
│   │   ├── services/      # AI & YouTube services
│   │   ├── controllers/   # Route controllers
│   │   └── routes/        # API routes
└── DEMO_GUIDE.md         # Detailed demo walkthrough
```

## API Endpoints

- `POST /api/ai/analyze` - Analyze homework
- `POST /api/ai/check-rubric` - Check against rubric
- `GET /api/ai/resources` - Get learning resources
- `POST /api/ai/suggestions` - Get improvement suggestions

## Environment Variables

Create `.env` in server folder (optional):
```
PORT=5000
YOUTUBE_API_KEY=your_key_here  # Optional - uses demo data if not provided
```

## Troubleshooting

**Port already in use?**
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or change port in server/.env
PORT=5001
```

**Dependencies issue?**
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

## Built for Hackathon

This project was built in 3 hours to demonstrate:
- Rapid prototyping skills
- Full-stack development
- AI/ML integration
- Modern UI/UX design
- Real-world problem solving

---

**License:** MIT
**Built with:** TypeScript, React, Node.js, AI Magic