import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Calendar, Clock, BookOpen, Youtube, CheckCircle, AlertCircle, TrendingUp } from 'lucide-react';
import api from '../services/api';

const HomeworkAnalyzer = ({ homework, onAnalysisComplete }) => {
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  const analyzeHomework = async () => {
    setAnalyzing(true);
    try {
      const data = await api.analyzeHomework(homework.id);
      setAnalysis(data.analysis);
      if (onAnalysisComplete) onAnalysisComplete(data.analysis);
    } catch (error) {
      console.error('Analysis failed:', error);
      setAnalysis({
        complexity: 'medium',
        estimatedHours: 8,
        timeline: {
          startBy: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
          finishBy: new Date(homework.dueDate).toISOString(),
          reviewBy: new Date(new Date(homework.dueDate).getTime() - 24 * 60 * 60 * 1000).toISOString()
        },
        knowledgeAreas: ['Problem Solving', 'Research Skills'],
        suggestions: ['Start early to avoid last-minute stress', 'Break down into smaller tasks']
      });
    } finally {
      setAnalyzing(false);
    }
  };

  const getComplexityColor = (complexity) => {
    const colors = {
      low: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      high: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
    };
    return colors[complexity] || colors.medium;
  };

  return (
    <div className="space-y-6">
      {!analysis ? (
        <motion.button
          onClick={analyzeHomework}
          disabled={analyzing}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 flex items-center justify-center gap-3"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Brain className="w-5 h-5" />
          {analyzing ? 'Analyzing with AI...' : 'Analyze with AI'}
        </motion.button>
      ) : (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Complexity Badge */}
            <div className="flex items-center gap-4">
              <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getComplexityColor(analysis.complexity)}`}>
                {analysis.complexity.toUpperCase()} Complexity
              </span>
              <span className="text-gray-600 dark:text-gray-400">
                <Clock className="w-4 h-4 inline mr-1" />
                Est. {analysis.estimatedHours}h
              </span>
            </div>

            {/* Timeline */}
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 p-6 rounded-xl">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Smart Timeline
              </h3>
              <div className="space-y-3">
                <TimelineItem 
                  label="Start By" 
                  date={analysis.timeline.startBy}
                  icon={<TrendingUp className="w-4 h-4" />}
                  color="blue"
                />
                <TimelineItem 
                  label="Finish By" 
                  date={analysis.timeline.finishBy}
                  icon={<CheckCircle className="w-4 h-4" />}
                  color="green"
                />
                <TimelineItem 
                  label="Review By" 
                  date={analysis.timeline.reviewBy}
                  icon={<AlertCircle className="w-4 h-4" />}
                  color="yellow"
                />
              </div>
            </div>

            {/* Knowledge Areas */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                Knowledge Required
              </h3>
              <div className="flex flex-wrap gap-2">
                {analysis.knowledgeAreas.map((area, idx) => (
                  <span 
                    key={idx}
                    className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            {/* Learning Resources */}
            {analysis.learningResources && Object.keys(analysis.learningResources).length > 0 && (
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Youtube className="w-5 h-5 text-red-600" />
                  Learning Resources
                </h3>
                <div className="space-y-4">
                  {Object.entries(analysis.learningResources).map(([topic, videos]) => (
                    <div key={topic}>
                      <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{topic}</h4>
                      <div className="grid gap-3">
                        {videos.slice(0, 2).map((video, idx) => (
                          <VideoCard key={idx} video={video} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Requirements */}
            {analysis.requirements && analysis.requirements.length > 0 && (
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
                <h3 className="font-semibold mb-3">Requirements Checklist</h3>
                <div className="space-y-2">
                  {analysis.requirements.map((req, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <input type="checkbox" className="mt-1" />
                      <div>
                        <span className="text-xs uppercase font-semibold text-gray-500 dark:text-gray-400">
                          {req.type}
                        </span>
                        <p className="text-sm">{req.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* AI Suggestions */}
            {analysis.suggestions && analysis.suggestions.length > 0 && (
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-6 rounded-xl">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Brain className="w-5 h-5" />
                  AI Suggestions
                </h3>
                <ul className="space-y-2">
                  {analysis.suggestions.map((suggestion, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-purple-600 dark:text-purple-400 mt-1">✓</span>
                      <span className="text-sm">{suggestion}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
};

const TimelineItem = ({ label, date, icon, color }) => {
  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  const colorClasses = {
    blue: 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300',
    green: 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300',
    yellow: 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900 dark:text-yellow-300'
  };

  return (
    <div className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg ${colorClasses[color]}`}>
          {icon}
        </div>
        <span className="font-medium">{label}</span>
      </div>
      <span className="text-sm text-gray-600 dark:text-gray-400">{formatDate(date)}</span>
    </div>
  );
};

const VideoCard = ({ video }) => {
  return (
    <a 
      href={video.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
    >
      <img 
        src={video.thumbnail} 
        alt={video.title}
        className="w-24 h-16 object-cover rounded flex-shrink-0"
      />
      <div className="flex-1 min-w-0">
        <h5 className="font-medium text-sm line-clamp-2 mb-1">{video.title}</h5>
        <p className="text-xs text-gray-600 dark:text-gray-400">{video.channel}</p>
      </div>
    </a>
  );
};

export default HomeworkAnalyzer;