# Student Chaos Manager - Complete Setup Guide

## Quick Start (5 Minutes)

### Prerequisites
- Node.js 16+ and npm installed
- Modern web browser (Chrome, Firefox, Safari)

### Installation Steps

1. **Clone/Navigate to Project**
```bash
cd student-chaos-manager
```

2. **Install Backend Dependencies**
```bash
cd server
npm install
```

3. **Install Frontend Dependencies**
```bash
cd ..
npm install
```

4. **Environment Setup (Optional)**

Create `server/.env` file for AI features:
```bash
cp server/.env.example server/.env
```

Edit `server/.env` to add API keys (optional):
```
OPENAI_API_KEY=your-key-here
YOUTUBE_API_KEY=your-key-here
```

**Note:** App works perfectly without API keys using intelligent fallbacks.

5. **Start the Application**

**Option A: Single Command (Recommended)**
```bash
npm run demo
```

**Option B: Separate Terminals**

Terminal 1 (Backend):
```bash
cd server
npm run dev
```

Terminal 2 (Frontend):
```bash
npm run dev
```

6. **Access the App**
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## Demo Mode

The app comes with 6 pre-loaded homework assignments ready for demonstration:

1. React Task Manager (Full Stack)
2. Binary Search Tree (Algorithms)
3. AI in Healthcare (Research)
4. E-commerce Database (SQL)
5. Statistical Hypothesis Testing (Math)
6. ML Model Deployment (Machine Learning)

## Features to Demonstrate

### 1. AI Homework Analysis
- Click any homework card
- Click "AI Analyze" button
- See instant analysis: complexity, time estimate, knowledge areas, timeline

### 2. Learning Resources
- After analysis, scroll to "Learning Resources"
- View curated YouTube tutorials
- See personalized study plan
- Get practice exercises

### 3. Rubric Checker
- Navigate to "Rubric Checker" (sidebar)
- Paste sample homework content
- Upload or select rubric
- Get scoring and "extra mile" suggestions

### 4. Smart Timeline
- View Dashboard
- See color-coded priority system
- Check Start-by, Finish-by, Review-by dates
- Track progress visually

## Using Real AI (Optional)

### OpenAI API Setup

1. Get API key from https://platform.openai.com
2. Add to `server/.env`:
```
OPENAI_API_KEY=sk-...
ENABLE_REAL_AI=true
```
3. Restart backend server

**Benefits:**
- More accurate complexity analysis
- Better requirement extraction
- Smarter rubric checking
- Natural language understanding

**Cost:** ~$0.50/user/month with caching

### YouTube API Setup

1. Get API key from Google Cloud Console
2. Enable YouTube Data API v3
3. Add to `server/.env`:
```
YOUTUBE_API_KEY=AIza...
ENABLE_YOUTUBE_API=true
```
4. Restart backend server

**Benefits:**
- Real educational videos
- Quality filtering
- View counts and ratings

## Project Structure

```
student-chaos-manager/
├── src/                      # React frontend
│   ├── components/           # Reusable UI components
│   ├── pages/               # Page components
│   ├── services/            # API services
│   ├── contexts/            # React contexts
│   └── utils/               # Utility functions
├── server/                  # Node.js backend
│   ├── src/
│   │   ├── controllers/     # Route controllers
│   │   ├── models/          # Data models
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic
│   │   │   ├── openaiService.js    # GPT-4 integration
│   │   │   ├── ragService.js       # RAG system
│   │   │   ├── youtubeService.js   # Video search
│   │   │   ├── aiService.js        # Fallback AI
│   │   │   └── notificationService.js
│   │   └── config/          # Database config
│   └── data/                # Demo data & SQLite DB
├── DEMO_WALKTHROUGH.md      # Presentation guide
└── README.md                # Documentation
```

## API Endpoints

### AI Analysis
- `POST /api/ai/analyze` - Analyze homework
- `POST /api/ai/check-rubric` - Check against rubric
- `GET /api/ai/resources` - Get learning resources
- `POST /api/ai/study-guide` - Generate study guide

### Tasks
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Authentication (Optional)
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

## Troubleshooting

### Port Already in Use

**Backend (5000):**
```bash
lsof -ti:5000 | xargs kill -9
```

**Frontend (5173):**
```bash
lsof -ti:5173 | xargs kill -9
```

### Dependencies Won't Install

```bash
# Clean install
rm -rf node_modules package-lock.json
npm install

# Or use specific version
npm install --legacy-peer-deps
```

### Database Issues

```bash
cd server
rm data/database.sqlite
npm run db:setup
```

### API Calls Failing

1. Check backend is running: http://localhost:5000/api/health
2. Check browser console for errors
3. Verify CORS settings in `server/src/server.js`

## Development Tips

### Hot Reload
Both frontend and backend support hot reload:
- Frontend: Changes reflect immediately
- Backend: Nodemon restarts on file changes

### Adding Demo Data
Edit `server/data/demoData.js` to customize homework assignments.

### Customizing AI Responses
Modify prompts in `server/src/services/openaiService.js`

### Styling
- Uses Tailwind CSS
- Custom theme in `tailwind.config.js`
- Component library: Custom components in `src/components/`

## Production Deployment

### Environment Variables
```
NODE_ENV=production
DATABASE_URL=postgresql://...
OPENAI_API_KEY=sk-...
YOUTUBE_API_KEY=AIza...
JWT_SECRET=strong-secret-here
```

### Build Commands
```bash
# Frontend
npm run build

# Serve
npm run preview
```

### Recommended Platforms
- **Frontend:** Vercel, Netlify, GitHub Pages
- **Backend:** Railway, Render, Heroku
- **Database:** Supabase, PlanetScale, MongoDB Atlas

## Support & Documentation

- **Demo Guide:** See DEMO_WALKTHROUGH.md
- **API Docs:** http://localhost:5000/api/docs (when running)
- **Issues:** Check console logs and network tab

## Performance Notes

- Initial load: < 2 seconds
- AI analysis: < 3 seconds (with API) or instant (fallback)
- YouTube search: < 2 seconds (with API) or instant (fallback)
- Database queries: < 100ms

## Security Notes

- API keys stored in environment variables
- JWT for authentication
- Input validation on all endpoints
- SQL injection protection
- XSS protection in React

## License

MIT License - Feel free to use for educational purposes