# StudyZen - AI-Powered Student Chaos Manager

<div align="center">

**Transform academic chaos into organized success with AI-powered task management**

[Live Demo](#getting-started) • [Features](#features) • [Tech Stack](#tech-stack) • [Installation](#installation)

</div>

---

## 🎯 Overview

StudyZen (Student Chaos Manager) is an intelligent task management platform designed specifically for students. Built for the USFCA MSDS Hackathon, it leverages AI and RAG (Retrieval-Augmented Generation) technology to help students manage assignments, deadlines, and study groups while providing personalized learning recommendations.

## ✨ Features

### 🤖 AI-Powered Features
- **Intelligent Assignment Analysis**: Upload homework and get AI-powered insights and suggestions
- **Smart Rubric Checking**: Automated rubric evaluation to ensure all requirements are met
- **Personalized Learning Recommendations**: RAG-based system for customized study paths
- **AI Reminders**: Context-aware notifications based on task urgency and deadlines
- **YouTube Integration**: Curated educational content recommendations

### 📊 Core Functionality
- **Task Management**: Create, track, and organize assignments across multiple courses
- **Smart Dashboard**: Real-time statistics, progress tracking, and upcoming deadlines
- **Calendar View**: Visual timeline of all assignments and deadlines
- **Analytics**: Detailed insights into completion rates and academic performance
- **Study Groups**: Collaborative learning with group creation and management
- **Course Progress Tracking**: Monitor completion rates per subject

### 🎨 User Experience
- **Modern, Responsive UI**: Beautiful interface with Tailwind CSS and shadcn/ui
- **Real-time Updates**: Live data synchronization across all components
- **Interactive Charts**: Visual representations of academic progress
- **Mobile-Friendly**: Fully responsive design for all devices

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI library
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - High-quality component library
- **Recharts** - Data visualization
- **Lucide Icons** - Beautiful icon set

### Backend
- **Node.js + Express** - Server framework
- **SQLite** - Lightweight database
- **OpenAI GPT-4** - AI-powered analysis
- **Pinecone/ChromaDB** - Vector database for RAG
- **LangChain** - AI orchestration
- **YouTube Data API** - Educational content integration

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm
- OpenAI API key (for AI features)
- YouTube API key (for video recommendations)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/USFCA-MSDS-StudyZen/studtzen-app.git
cd studtzen-app
```

2. **Install dependencies**

Frontend:
```bash
npm install
```

Backend:
```bash
cd server
npm install
cd ..
```

3. **Configure environment variables**

Create `.env` file in the root directory:
```env
VITE_API_URL=http://localhost:5001
```

Create `server/.env` file:
```env
PORT=5001
OPENAI_API_KEY=your_openai_api_key_here
YOUTUBE_API_KEY=your_youtube_api_key_here
NODE_ENV=development
```

4. **Run the application**

Start both frontend and backend:
```bash
# Terminal 1 - Backend
cd server
npm start

# Terminal 2 - Frontend
npm run dev
```

The app will be available at: **http://localhost:3000**

## 📖 Usage Guide

### Quick Start Demo Flow

1. **Dashboard Overview**
   - View task statistics and completion rates
   - Check upcoming deadlines
   - Review AI-generated reminders

2. **Create a Task**
   - Click "Add Task" or use Quick Actions
   - Fill in assignment details (name, course, due date, description)
   - Submit to add to your task list

3. **Use AI Features**
   - Click on any task to view details
   - Navigate to "AI Analyze" tab for intelligent insights
   - Use "Rubric Check" to validate assignment requirements

4. **Explore Calendar**
   - Visual timeline of all assignments
   - Color-coded by course
   - Click events for quick access

5. **Check Analytics**
   - View completion rates by course
   - Track overall progress
   - Identify areas needing attention

6. **Join Study Groups**
   - Browse available study groups
   - Create new groups for collaboration
   - Connect with classmates

## 🎯 Key Features Showcase

### AI Assignment Analyzer
Upload or paste your homework and get:
- Complexity analysis
- Estimated completion time
- Step-by-step approach recommendations
- Key concepts identification

### Smart Rubric Checker
Ensure your assignments meet all requirements:
- Automated rubric evaluation
- Missing requirement detection
- Completion percentage
- Improvement suggestions

### RAG-Powered Learning Paths
Personalized recommendations based on:
- Your performance history
- Current course load
- Learning patterns
- Knowledge gaps

## 📊 Demo Data

The app comes pre-loaded with 14 realistic sample tasks across 5 courses to showcase functionality:
- Mathematics (Calculus, Linear Algebra)
- Physics (Mechanics, Thermodynamics)
- Chemistry (Organic Chemistry)
- Biology (Molecular Biology)
- Computer Science (Algorithms, Data Structures)

## 🏗️ Project Structure

```
studtzen-app/
├── src/                      # Frontend source code
│   ├── components/          # React components
│   ├── pages/              # Page components
│   ├── contexts/           # React contexts
│   ├── services/           # API services
│   └── utils/              # Utility functions
├── server/                  # Backend source code
│   ├── src/
│   │   ├── controllers/    # Route controllers
│   │   ├── models/         # Data models
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   └── config/         # Configuration
│   └── database.db         # SQLite database
└── README.md
```

## 🎨 Screenshots

### Dashboard
![Dashboard Overview](screenshots/dashboard.png)
*Real-time statistics, upcoming deadlines, and AI reminders*

### Task Management
![Task List](screenshots/tasks.png)
*Organized task view with filtering and search*

### AI Analysis
![AI Features](screenshots/ai-analysis.png)
*Intelligent homework analysis and recommendations*

### Calendar View
![Calendar](screenshots/calendar.png)
*Visual timeline of all assignments*

### Analytics
![Analytics](screenshots/analytics.png)
*Detailed performance insights*

## 🤝 Contributing

This project was built for the USFCA MSDS Hackathon. Contributions, issues, and feature requests are welcome!

## 👥 Team

**USFCA MSDS StudyZen Team**
- Organization: [USFCA-MSDS-StudyZen](https://github.com/USFCA-MSDS-StudyZen)

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Built with ❤️ for the USFCA MSDS Hackathon
- Powered by OpenAI GPT-4
- Icons by Lucide
- UI Components by shadcn/ui

---

<div align="center">

**Made with passion for better student organization** 🎓

[⬆ Back to Top](#studyzen---ai-powered-student-chaos-manager)

</div>