// YouTube Service - Enhanced learning resource discovery
const axios = require('axios');

class YouTubeService {
  constructor() {
    this.apiKey = process.env.YOUTUBE_API_KEY;
    this.baseUrl = 'https://www.googleapis.com/youtube/v3';
    this.enabled = !!this.apiKey && this.apiKey !== 'your-youtube-api-key-here';
    
    // Curated educational channels for better results
    this.educationalChannels = [
      'UC8butISFwT-Wl7EV0hUK0BQ', // freeCodeCamp
      'UCW5YeuERMmlnqo4oq8vwUpg', // The Net Ninja
      'UCsBjURrPoezykLs9EqgamOA', // Fireship
      'UC29ju8bIPH5as8OGnQzwJyA', // Traversy Media
    ];
    
    if (this.enabled) {
      console.log('✓ YouTube API service initialized');
    } else {
      console.log('⚠ YouTube API key not found - using curated demo videos');
    }
  }

  async searchVideos(query, maxResults = 8, options = {}) {
    if (!this.enabled) {
      return this.getCuratedVideos(query, maxResults);
    }

    try {
      const searchParams = {
        part: 'snippet',
        q: this.enhanceQuery(query, options),
        type: 'video',
        maxResults: maxResults * 2,
        videoDefinition: 'high',
        relevanceLanguage: 'en',
        safeSearch: 'strict',
        key: this.apiKey
      };

      const response = await axios.get(`${this.baseUrl}/search`, { params: searchParams });
      const videos = await this.enrichVideoData(response.data.items);
      const filtered = this.filterAndRankVideos(videos, query);
      
      return filtered.slice(0, maxResults);
    } catch (error) {
      console.error('YouTube API error:', error.message);
      return this.getCuratedVideos(query, maxResults);
    }
  }

  enhanceQuery(query, options = {}) {
    let enhanced = query;
    if (options.level === 'beginner') enhanced += ' tutorial for beginners';
    else if (options.level === 'advanced') enhanced += ' advanced tutorial';
    else enhanced += ' tutorial';
    return enhanced;
  }

  async enrichVideoData(items) {
    if (!items || items.length === 0) return [];
    const videoIds = items.map(item => item.id.videoId).join(',');
    
    try {
      const response = await axios.get(`${this.baseUrl}/videos`, {
        params: {
          part: 'contentDetails,statistics,snippet',
          id: videoIds,
          key: this.apiKey
        }
      });

      return response.data.items.map(video => ({
        id: video.id,
        title: video.snippet.title,
        description: video.snippet.description,
        thumbnail: video.snippet.thumbnails.high?.url || video.snippet.thumbnails.medium.url,
        channelTitle: video.snippet.channelTitle,
        duration: this.parseDuration(video.contentDetails.duration),
        viewCount: parseInt(video.statistics.viewCount),
        url: `https://www.youtube.com/watch?v=${video.id}`,
      }));
    } catch (error) {
      return items.map(item => this.basicVideoFormat(item));
    }
  }

  parseDuration(duration) {
    const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
    if (!match) return 0;
    const hours = parseInt(match[1] || 0);
    const minutes = parseInt(match[2] || 0);
    const seconds = parseInt(match[3] || 0);
    return hours * 3600 + minutes * 60 + seconds;
  }

  filterAndRankVideos(videos, query) {
    return videos
      .filter(v => v.duration >= 120 && v.duration <= 3600 && v.viewCount >= 1000)
      .map(v => ({ ...v, relevanceScore: this.calculateRelevance(v, query) }))
      .sort((a, b) => b.relevanceScore - a.relevanceScore);
  }

  calculateRelevance(video, query) {
    let score = 0;
    const titleLower = video.title.toLowerCase();
    if (titleLower.includes(query.toLowerCase())) score += 50;
    if (video.viewCount > 100000) score += 20;
    if (video.duration >= 600 && video.duration <= 1800) score += 15;
    return score;
  }

  basicVideoFormat(item) {
    return {
      id: item.id.videoId,
      title: item.snippet.title,
      description: item.snippet.description,
      thumbnail: item.snippet.thumbnails.medium.url,
      channelTitle: item.snippet.channelTitle,
      url: `https://www.youtube.com/watch?v=${item.id.videoId}`,
      duration: 900,
      viewCount: 100000
    };
  }

  getCuratedVideos(query, maxResults = 8) {
    const curated = [
      {
        id: 'v1',
        title: `${query} - Complete Tutorial`,
        description: 'Comprehensive tutorial covering fundamentals and advanced concepts',
        thumbnail: 'https://via.placeholder.com/480x360/4F46E5/ffffff?text=Tutorial',
        channelTitle: 'freeCodeCamp',
        duration: 1800,
        viewCount: 450000,
        url: 'https://youtube.com/watch?v=demo1'
      },
      {
        id: 'v2',
        title: `${query} Explained in 20 Minutes`,
        description: 'Quick and clear explanation perfect for beginners',
        thumbnail: 'https://via.placeholder.com/480x360/7C3AED/ffffff?text=Quick+Guide',
        channelTitle: 'Fireship',
        duration: 1200,
        viewCount: 320000,
        url: 'https://youtube.com/watch?v=demo2'
      },
      {
        id: 'v3',
        title: `${query} Crash Course`,
        description: 'Fast-paced overview with hands-on examples',
        thumbnail: 'https://via.placeholder.com/480x360/2563EB/ffffff?text=Crash+Course',
        channelTitle: 'Traversy Media',
        duration: 2100,
        viewCount: 580000,
        url: 'https://youtube.com/watch?v=demo3'
      },
      {
        id: 'v4',
        title: `${query} - Practice Problems`,
        description: 'Work through real problems step by step',
        thumbnail: 'https://via.placeholder.com/480x360/DC2626/ffffff?text=Practice',
        channelTitle: 'The Net Ninja',
        duration: 1500,
        viewCount: 280000,
        url: 'https://youtube.com/watch?v=demo4'
      },
      {
        id: 'v5',
        title: `Advanced ${query} Patterns`,
        description: 'Deep dive into professional techniques',
        thumbnail: 'https://via.placeholder.com/480x360/059669/ffffff?text=Advanced',
        channelTitle: 'Web Dev Simplified',
        duration: 2400,
        viewCount: 190000,
        url: 'https://youtube.com/watch?v=demo5'
      }
    ];
    return curated.slice(0, maxResults);
  }

  async getPlaylist(knowledgeAreas, difficulty = 'beginner') {
    const playlist = { title: `Learning ${knowledgeAreas.join(', ')}`, videos: [] };
    
    for (const area of knowledgeAreas) {
      const videos = await this.searchVideos(area, 3, { level: difficulty });
      playlist.videos.push({ category: area, videos });
    }
    
    return playlist;
  }
}

module.exports = new YouTubeService();