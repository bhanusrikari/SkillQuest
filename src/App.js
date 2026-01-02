import React, { useState, useCallback } from 'react';

import { Home, Target, Award, TrendingUp, Settings, Send, BookOpen, Code, Palette, Users, Trophy, Star, Zap } from 'lucide-react';

const SkillQuestUI = () => {
  const [theme, setTheme] = useState('light'); // 'light' | 'dark'
  const [currentPage, setCurrentPage] = useState('landing');
  // const [chatMessages, setChatMessages] = useState([
  //   { type: 'ai', text: "Hey there! 👋 I'm your AI learning companion. What skill would you like to level up today?" },
  //   { type: 'user', text: "I want to learn web development" },
  //   { type: 'ai', text: "Awesome choice! Let's start with HTML & CSS fundamentals. I've prepared a personalized learning path for you. Ready to begin?" }
  // ]);
  const [topics, setTopics] = useState([
    {
      id: 'web-dev',
      name: 'Web Development',
      icon: '💻',
      color: '#3B82F6',
      chats: [
        {
          id: 'chat-1',
          title: 'HTML & CSS Basics',
          createdAt: Date.now(),
          messages: [
            { type: 'ai', text: "Hey there! 👋 I'm your AI learning companion. What skill would you like to level up today?" },
            { type: 'user', text: "I want to learn web development" },
            { type: 'ai', text: "Awesome choice! Let's start with HTML & CSS fundamentals. I've prepared a personalized learning path for you. Ready to begin?" }
          ]
        }
      ]
    },
    {
      id: 'ui-ux',
      name: 'UI/UX Design',
      icon: '🎨',
      color: '#8B5CF6',
      chats: []
    }
  ]);

  const [selectedTopicId, setSelectedTopicId] = useState(null);
  const [selectedChatId, setSelectedChatId] = useState(null);
  const [view, setView] = useState('topics'); // 'topics' | 'chats' | 'chat'
  // const [messageInput, setMessageInput] = useState('');
  const [showConfetti, setShowConfetti] = useState(false);

  const handleCreateTopic = useCallback((topicName, topicIcon = '📚') => {
    const newTopic = {
      id: `topic-${Date.now()}`,
      name: topicName,
      icon: topicIcon,
      color: ['#3B82F6', '#8B5CF6', '#10B981', '#F59E0B'][Math.floor(Math.random() * 4)],
      chats: []
    };
    setTopics(prev => [...prev, newTopic]);
    setSelectedTopicId(newTopic.id);
    setView('chats');
  }, []);

  const handleSelectTopic = useCallback((topicId) => {
    setSelectedTopicId(topicId);
    setView('chats');
  }, []);

  const handleCreateChat = useCallback(() => {
    const newChat = {
      id: `chat-${Date.now()}`,
      title: 'New Chat',
      createdAt: Date.now(),
      messages: []
    };

    setTopics(prev => prev.map(topic =>
      topic.id === selectedTopicId
        ? { ...topic, chats: [...topic.chats, newChat] }
        : topic
    ));

    setSelectedChatId(newChat.id);
    setView('chat');
  }, [selectedTopicId]);

  const handleSelectChat = useCallback((chatId) => {
    setSelectedChatId(chatId);
    setView('chat');
  }, []);

  const handleSendMessage = (text) => {
    if (!text.trim()) return;

    const newMessage = {
      type: 'user',
      text: text
    };

    setTopics(prev => prev.map(topic =>
      topic.id === selectedTopicId
        ? {
          ...topic,
          chats: topic.chats.map(chat =>
            chat.id === selectedChatId
              ? { ...chat, messages: [...chat.messages, newMessage] }
              : chat
          )
        }
        : topic
    ));
  };

  const handleBackToTopics = useCallback(() => {
    setSelectedTopicId(null);
    setSelectedChatId(null);
    setView('topics');
  }, []);

  const handleBackToChats = useCallback(() => {
    setSelectedChatId(null);
    setView('chats');
  }, []);


  // Derived data
  const selectedTopic = topics.find(t => t.id === selectedTopicId);
  const selectedChat = selectedTopic?.chats.find(c => c.id === selectedChatId);
  const currentMessages = selectedChat?.messages || [];

  const skills = [
    { name: 'Web Development', icon: <Code />, progress: 65, color: '#3B82F6', level: 'Intermediate' },
    { name: 'UI/UX Design', icon: <Palette />, progress: 40, color: '#8B5CF6', level: 'Beginner' },
    { name: 'Data Analysis', icon: <TrendingUp />, progress: 25, color: '#10B981', level: 'Beginner' },
    { name: 'Communication', icon: <Users />, progress: 80, color: '#F59E0B', level: 'Advanced' }
  ];

  const badges = [
    { name: 'First Steps', icon: <Star />, earned: true },
    { name: 'Week Warrior', icon: <Zap />, earned: true },
    { name: 'Skill Master', icon: <Trophy />, earned: false },
    { name: 'Team Player', icon: <Users />, earned: true }
  ];

  const CircularProgress = ({ progress, size = 120, color = '#3B82F6' }) => {
    const radius = (size - 12) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (progress / 100) * circumference;

    return (
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#E5E7EB"
            strokeWidth="8"
            fill="none"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={color}
            strokeWidth="8"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-1000"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-bold" style={{ color }}>{progress}%</span>
        </div>
      </div>
    );
  };
  const ChatInput = ({ onSendMessage }) => {
    const [localInput, setLocalInput] = useState('');

    const handleSubmit = (e) => {
      e.preventDefault();
      if (localInput.trim()) {
        onSendMessage(localInput);
        setLocalInput('');
      }
    };

    return (
      <div className="bg-white border-t border-gray-200 px-8 py-6">
        <form onSubmit={handleSubmit} className="flex gap-3">
          <input
            type="text"
            value={localInput}
            onChange={(e) => setLocalInput(e.target.value)}
            placeholder="Type your message..."
            autoFocus
            className="flex-1 px-6 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-blue-500 transition-all duration-300"
          />
          <button
            type="submit"
            className="px-6 py-4 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 transition-all duration-300"
          >
            <Send size={20} />
          </button>
        </form>
      </div>
    );
  };
  const LeaderboardPage = () => (
  <div className="flex h-screen bg-gray-50">
    
    {/* Sidebar stays SAME as others */}
    

    <div className="w-72 bg-white border-r border-gray-200 p-6 flex flex-col">
      <div className="flex items-center justify-between mb-8">
  <div className="flex items-center gap-3">
    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
      <Target className="text-white" size={20} />
    </div>
    <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
      SkillQuest
    </span>
  </div>

  {/* THEME TOGGLE */}
  <button
    onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
    className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition"
    title="Toggle theme"
  >
    {theme === 'light' ? '🌙' : '☀️'}
  </button>
</div>

      <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-4 rounded-2xl mb-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
              JD
            </div>
            <div>
              <div className="font-semibold text-gray-800">John Doe</div>
              <div className="text-sm text-gray-600">Level 7</div>
            </div>
          </div>
          <div className="mb-1 text-xs text-gray-600 font-medium">2,450 / 3,000 XP</div>
          <div className="h-2 bg-white rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full" style={{ width: '82%' }}></div>
          </div>
        </div>

      <nav className="flex-1 space-y-2">
        {[
          { icon: <Home size={20} />, label: 'Home', page: 'chat' },
          { icon: <Target size={20} />, label: 'Skills', page: 'skills' },
          { icon: <Award size={20} />, label: 'Rewards', page: 'rewards' },
          { icon: <TrendingUp size={20} />, label: 'Leaderboard', page: 'leaderboard' },
          { icon: <Settings size={20} />, label: 'Settings', page: 'settings' }
        ].map((item, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentPage(item.page)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
              currentPage === item.page
                ? 'bg-blue-50 text-blue-600'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            {item.icon}
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>

    {/* MAIN CONTENT */}
    <div className="flex-1 p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Leaderboard</h2>
      <p className="text-gray-600 mb-8">See how you stack up against others</p>

      {/* FAKE GRAPH */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-6">
        <div className="flex items-end gap-6 h-40">
          {[40, 70, 55, 90, 65].map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center">
              <div
                className="w-full rounded-xl bg-gradient-to-t from-blue-500 to-purple-500 transition-all duration-2000"
                style={{ height: `${h * 1.5}px` }}
              />
              <span className="text-xs text-gray-500 mt-2">User {i + 1}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center text-gray-500 text-lg">
        🚧 Sorry pookie, this feature is still under development
      </div>
    </div>
  </div>
);


  const LandingPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-6 bg-white/80 backdrop-blur-sm">
       <div className="flex items-center justify-between mb-8">
  <div className="flex items-center gap-3">
    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
      <Target className="text-white" size={20} />
    </div>
    <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
      SkillQuest
    </span>
  </div>

  {/* THEME TOGGLE */}
  <button
    onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
    className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition"
    title="Toggle theme"
  >
    {theme === 'light' ? '🌙' : '☀️'}
  </button>
</div>

        <button
          onClick={() => setCurrentPage('chat')}
          className="px-6 py-2.5 border-2 border-blue-500 text-blue-600 rounded-xl font-semibold hover:bg-blue-50 transition-all duration-300"
        >
          Sign In
        </button>
      </nav>

      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-8 py-20 text-center">
        <h1 className="text-6xl font-bold mb-6 leading-tight">
          <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
            Level Up Your Skills
          </span>
          <br />
          <span className="text-gray-800">for Your Dream Career</span>
        </h1>
        <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
          Transform your learning journey into an exciting adventure. Gain skills, earn rewards, and unlock your potential.
        </p>

        <div className="flex gap-4 justify-center mb-16">
          <button
            onClick={() => setCurrentPage('chat')}
            className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-2xl font-semibold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            Start Learning
          </button>
          <button className="px-8 py-4 bg-white text-gray-700 rounded-2xl font-semibold text-lg border-2 border-gray-200 hover:border-blue-500 hover:shadow-lg transition-all duration-300">
            Learn More
          </button>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
            <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
              <BookOpen className="text-blue-600" size={28} />
            </div>
            <h3 className="font-bold text-lg mb-2">Personalized Learning</h3>
            <p className="text-gray-600 text-sm">AI-powered paths tailored to your goals</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
            <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
              <Trophy className="text-purple-600" size={28} />
            </div>
            <h3 className="font-bold text-lg mb-2">Gamified Progress</h3>
            <p className="text-gray-600 text-sm">Earn XP, badges, and level up</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
            <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
              <TrendingUp className="text-green-600" size={28} />
            </div>
            <h3 className="font-bold text-lg mb-2">Track Growth</h3>
            <p className="text-gray-600 text-sm">Visualize your skill progression</p>
          </div>
        </div>
      </div>
    </div>
  );

  // ============================================
  // REPLACE ChatPage COMPONENT
  // ============================================

  // REPLACE THE ENTIRE ChatPage CONST WITH THIS:

  const ChatPage = () => (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar - NO CHANGES */}
      <div className="w-72 bg-white border-r border-gray-200 p-6 flex flex-col">
       <div className="flex items-center justify-between mb-8">
  <div className="flex items-center gap-3">
    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
      <Target className="text-white" size={20} />
    </div>
    <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
      SkillQuest
    </span>
  </div>

  {/* THEME TOGGLE */}
  <button
    onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
    className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition"
    title="Toggle theme"
  >
    {theme === 'light' ? '🌙' : '☀️'}
  </button>
</div>


        <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-4 rounded-2xl mb-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
              JD
            </div>
            <div>
              <div className="font-semibold text-gray-800">John Doe</div>
              <div className="text-sm text-gray-600">Level 7</div>
            </div>
          </div>
          <div className="mb-1 text-xs text-gray-600 font-medium">2,450 / 3,000 XP</div>
          <div className="h-2 bg-white rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full" style={{ width: '82%' }}></div>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          {[
            { icon: <Home size={20} />, label: 'Home', page: 'chat' },
            { icon: <Target size={20} />, label: 'Skills', page: 'skills' },
            { icon: <Award size={20} />, label: 'Rewards', page: 'rewards' },
           { icon: <TrendingUp size={20} />, label: 'Leaderboard', page: 'leaderboard' },
            { icon: <Settings size={20} />, label: 'Settings', page: 'settings' }
          ].map((item, idx) => (
            <button
              key={idx}
              onClick={() => {
                if (item.page === 'chat') {
                  handleBackToTopics();
                } else {
                  setCurrentPage(item.page);
                }
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${currentPage === item.page ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                }`}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <button
          onClick={() => setCurrentPage('landing')}
          className="w-full py-3 text-gray-600 hover:text-gray-800 font-medium transition-all duration-300"
        >
          Sign Out
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* TOPICS VIEW */}
        {view === 'topics' && (
          <>
            <div className="bg-white border-b border-gray-200 px-8 py-5">
              <h2 className="text-2xl font-bold text-gray-800">Learning Topics</h2>
              <p className="text-gray-600 text-sm">Choose a topic to continue learning</p>
            </div>

            <div className="flex-1 overflow-y-auto p-8">
              <div className="grid grid-cols-2 gap-6 mb-6">
                {topics.map((topic) => (
                  <button
                    key={topic.id}
                    onClick={() => handleSelectTopic(topic.id)}
                    className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 text-left"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div
                        className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl"
                        style={{ backgroundColor: `${topic.color}20` }}
                      >
                        {topic.icon}
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-gray-800">{topic.name}</h3>
                        <p className="text-sm text-gray-600">{topic.chats.length} chat{topic.chats.length !== 1 ? 's' : ''}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <button
                onClick={() => {
                  const topicName = prompt('Enter topic name:');
                  if (topicName) handleCreateTopic(topicName);
                }}
                className="w-full py-4 border-2 border-dashed border-gray-300 rounded-2xl text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-all duration-300 font-semibold"
              >
                + New Topic
              </button>
            </div>
          </>
        )}

        {/* CHATS VIEW */}
        {view === 'chats' && selectedTopic && (
          <>
            <div className="bg-white border-b border-gray-200 px-8 py-5 flex items-center justify-between">
              <div>
                <button
                  onClick={handleBackToTopics}
                  className="text-blue-600 hover:text-blue-700 mb-2 text-sm font-medium"
                >
                  ← Back to Topics
                </button>
                <h2 className="text-2xl font-bold text-gray-800">{selectedTopic.icon} {selectedTopic.name}</h2>
                <p className="text-gray-600 text-sm">Select a chat or start a new one</p>
              </div>
              <button
                onClick={handleCreateChat}
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
              >
                + New Chat
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8">
              {selectedTopic.chats.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <p className="mb-4">No chats yet</p>
                  <button
                    onClick={handleCreateChat}
                    className="px-6 py-3 bg-blue-50 text-blue-600 rounded-xl font-semibold hover:bg-blue-100 transition-all duration-300"
                  >
                    Start Your First Chat
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {selectedTopic.chats.map((chat) => (
                    <button
                      key={chat.id}
                      onClick={() => handleSelectChat(chat.id)}
                      className="w-full bg-white p-5 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 text-left"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-gray-800 mb-1">{chat.title}</h3>
                          <p className="text-sm text-gray-600">{chat.messages.length} message{chat.messages.length !== 1 ? 's' : ''}</p>
                        </div>
                        <div className="text-xs text-gray-500">
                          {new Date(chat.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {/* CHAT VIEW */}
        {view === 'chat' && selectedChat && (
          <>
            <div className="bg-white border-b border-gray-200 px-8 py-5">
              <button
                onClick={handleBackToChats}
                className="text-blue-600 hover:text-blue-700 mb-2 text-sm font-medium"
              >
                ← Back to Chats
              </button>
              <h2 className="text-2xl font-bold text-gray-800">{selectedChat.title}</h2>
              <p className="text-gray-600 text-sm">{selectedTopic?.name}</p>
            </div>

            <div className="flex-1 overflow-y-auto px-8 py-6 space-y-4">
              {currentMessages.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <p>Start the conversation...</p>
                </div>
              ) : (
                currentMessages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xl px-6 py-4 rounded-2xl ${msg.type === 'ai'
                        ? 'bg-blue-50 text-gray-800 rounded-tl-sm'
                        : 'bg-blue-600 text-white rounded-tr-sm'
                      }`}>
                      {msg.text}
                    </div>
                  </div>
                ))
              )}
            </div>

            <ChatInput onSendMessage={handleSendMessage} />
          </>
        )}
      </div>
    </div>
  );

  const SkillsPage = () => (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar (same as chat) */}
      <div className="w-72 bg-white border-r border-gray-200 p-6 flex flex-col">
        <div className="flex items-center justify-between mb-8">
  <div className="flex items-center gap-3">
    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
      <Target className="text-white" size={20} />
    </div>
    <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
      SkillQuest
    </span>
  </div>

  {/* THEME TOGGLE */}
  <button
    onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
    className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition"
    title="Toggle theme"
  >
    {theme === 'light' ? '🌙' : '☀️'}
  </button>
</div>


        <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-4 rounded-2xl mb-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
              JD
            </div>
            <div>
              <div className="font-semibold text-gray-800">John Doe</div>
              <div className="text-sm text-gray-600">Level 7</div>
            </div>
          </div>
          <div className="mb-1 text-xs text-gray-600 font-medium">2,450 / 3,000 XP</div>
          <div className="h-2 bg-white rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full" style={{ width: '82%' }}></div>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          {[
            { icon: <Home size={20} />, label: 'Home', page: 'chat' },
            { icon: <Target size={20} />, label: 'Skills', page: 'skills' },
            { icon: <Award size={20} />, label: 'Rewards', page: 'rewards' },
           { icon: <TrendingUp size={20} />, label: 'Leaderboard', page: 'leaderboard' },
           { icon: <Settings size={20} />, label: 'Settings', page: 'settings' }
          ].map((item, idx) => (
            <button
              key={idx}
              onClick={() => item.page !== 'skills' && setCurrentPage(item.page)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${currentPage === item.page ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                }`}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <button
          onClick={() => setCurrentPage('landing')}
          className="w-full py-3 text-gray-600 hover:text-gray-800 font-medium transition-all duration-300"
        >
          Sign Out
        </button>
      </div>

      {/* Skills Dashboard */}
      <div className="flex-1 overflow-y-auto">
        <div className="bg-white border-b border-gray-200 px-8 py-5">
          <h2 className="text-2xl font-bold text-gray-800">Your Skills Dashboard</h2>
          <p className="text-gray-600 text-sm">Track your progress across different skills</p>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-2 gap-6">
            {skills.map((skill, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${skill.color}20` }}>
                      <div style={{ color: skill.color }}>
                        {skill.icon}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-gray-800">{skill.name}</h3>
                      <span className="text-sm text-gray-600">{skill.level}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-center mb-6">
                  <CircularProgress progress={skill.progress} color={skill.color} />
                </div>

                <button
                  className="w-full py-3 rounded-xl font-semibold transition-all duration-300"
                  style={{
                    backgroundColor: `${skill.color}15`,
                    color: skill.color
                  }}
                  onMouseEnter={(e) => e.target.style.backgroundColor = `${skill.color}25`}
                  onMouseLeave={(e) => e.target.style.backgroundColor = `${skill.color}15`}
                >
                  Continue Learning
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const RewardsPage = () => (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-72 bg-white border-r border-gray-200 p-6 flex flex-col">
        <div className="flex items-center justify-between mb-8">
  <div className="flex items-center gap-3">
    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
      <Target className="text-white" size={20} />
    </div>
    <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
      SkillQuest
    </span>
  </div>

  {/* THEME TOGGLE */}
  <button
    onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
    className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition"
    title="Toggle theme"
  >
    {theme === 'light' ? '🌙' : '☀️'}
  </button>
</div>


        <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-4 rounded-2xl mb-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
              JD
            </div>
            <div>
              <div className="font-semibold text-gray-800">John Doe</div>
              <div className="text-sm text-gray-600">Level 7</div>
            </div>
          </div>
          <div className="mb-1 text-xs text-gray-600 font-medium">2,450 / 3,000 XP</div>
          <div className="h-2 bg-white rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full" style={{ width: '82%' }}></div>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          {[
            { icon: <Home size={20} />, label: 'Home', page: 'chat' },
            { icon: <Target size={20} />, label: 'Skills', page: 'skills' },
            { icon: <Award size={20} />, label: 'Rewards', page: 'rewards' },
           { icon: <TrendingUp size={20} />, label: 'Leaderboard', page: 'leaderboard' },
            { icon: <Settings size={20} />, label: 'Settings', page: 'settings' }
          ].map((item, idx) => (
            <button
              key={idx}
              onClick={() => item.page !== 'rewards' && setCurrentPage(item.page)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${currentPage === item.page ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                }`}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <button
          onClick={() => setCurrentPage('landing')}
          className="w-full py-3 text-gray-600 hover:text-gray-800 font-medium transition-all duration-300"
        >
          Sign Out
        </button>
      </div>

      {/* Rewards Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="bg-white border-b border-gray-200 px-8 py-5">
          <h2 className="text-2xl font-bold text-gray-800">Your Rewards</h2>
          <p className="text-gray-600 text-sm">Celebrate your achievements and milestones</p>
        </div>

        <div className="p-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-6 mb-8">
            <div className="
  bg-gradient-to-br from-yellow-50 to-orange-50
  dark:from-yellow-400/10 dark:to-orange-400/10
  p-6 rounded-2xl
  border border-yellow-200 dark:border-yellow-500/30
">
              <div className="text-4xl mb-2">💰</div>
              <div className="text-3xl font-bold text-gray-800 mb-1">1,250</div>
              <div className="text-sm text-gray-600">Total Coins</div>
            </div>
            <div className="
  bg-gradient-to-br from-yellow-50 to-orange-50
  dark:from-yellow-400/10 dark:to-orange-400/10
  p-6 rounded-2xl
  border border-yellow-200 dark:border-yellow-500/30
">
              <div className="text-4xl mb-2">⚡</div>
              <div className="text-3xl font-bold text-gray-800 mb-1">2,450 XP</div>
              <div className="text-sm text-gray-600">Experience Points</div>
            </div>
           <div className="
  bg-gradient-to-br from-yellow-50 to-orange-50
  dark:from-yellow-400/10 dark:to-orange-400/10
  p-6 rounded-2xl
  border border-yellow-200 dark:border-yellow-500/30
">
              <div className="text-4xl mb-2">🏆</div>
              <div className="text-3xl font-bold text-gray-800 mb-1">Level 7</div>
              <div className="text-sm text-gray-600">Current Level</div>
            </div>
          </div>

          {/* Level Progress */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-800">Level Progress</h3>
                <p className="text-sm text-gray-600">550 XP until Level 8</p>
              </div>
              <button
                onClick={() => setShowConfetti(!showConfetti)}
                className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
              >
                View Details
              </button>
            </div>
            <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full transition-all duration-1000" style={{ width: '82%' }}></div>
            </div>
          </div>

          {/* Badges */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-6">Your Badges</h3>
            <div className="grid grid-cols-4 gap-6">
              {badges.map((badge, idx) => (
                <div
                  key={idx}
                  className={`text-center p-6 rounded-2xl transition-all duration-300 ${badge.earned
                    ? 'bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200'
                    : 'bg-gray-50 border-2 border-gray-200 opacity-50'
                    }`}
                >
                  <div className={`w-16 h-16 mx-auto mb-3 rounded-full flex items-center justify-center ${badge.earned
                    ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white'
                    : 'bg-gray-300 text-gray-500'
                    }`}>
                    {badge.icon}
                  </div>
                  <div className={`font-semibold ${badge.earned ? 'text-gray-800' : 'text-gray-500'}`}>
                    {badge.name}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {showConfetti && (
            <div className="fixed inset-0 pointer-events-none z-50">
              {[...Array(50)].map((_, i) => (
                <div
                  key={i}
                  className="absolute text-2xl animate-bounce"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `-20px`,
                    animationDelay: `${Math.random() * 2}s`,
                    animationDuration: `${2 + Math.random() * 2}s`
                  }}
                >
                  {['🎉', '✨', '⭐', '🏆'][Math.floor(Math.random() * 4)]}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

const SettingsPage = () => (
  <div className="flex h-screen bg-gray-50">
    {/* Sidebar SAME PATTERN */}
    <div className="w-72 bg-white border-r border-gray-200 p-6 flex flex-col">
      <div className="flex items-center justify-between mb-8">
  <div className="flex items-center gap-3">
    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
      <Target className="text-white" size={20} />
    </div>
    <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
      SkillQuest
    </span>
  </div>

  {/* THEME TOGGLE */}
  <button
    onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
    className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition"
    title="Toggle theme"
  >
    {theme === 'light' ? '🌙' : '☀️'}
  </button>
</div>


      <nav className="flex-1 space-y-2">
        {[
          { icon: <Home size={20} />, label: 'Home', page: 'chat' },
          { icon: <Target size={20} />, label: 'Skills', page: 'skills' },
          { icon: <Award size={20} />, label: 'Rewards', page: 'rewards' },
          { icon: <TrendingUp size={20} />, label: 'Leaderboard', page: 'leaderboard' },
          { icon: <Settings size={20} />, label: 'Settings', page: 'settings' }
        ].map((item, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentPage(item.page)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
              currentPage === item.page
                ? 'bg-blue-50 text-blue-600'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            {item.icon}
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>

    {/* MAIN SETTINGS CONTENT */}
    <div className="flex-1 p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Settings</h2>

      {/* PROFILE SECTION */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-8">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Profile</h3>
        {/* PROFILE AVATAR */}
<div className="flex items-center gap-6 mb-8">
  <div className="relative">
    {/* Avatar Circle */}
    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
      JD
    </div>

    {/* Edit badge */}
    <button
      onClick={() => alert('Profile photo upload coming soon 👀')}
      className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-white border shadow flex items-center justify-center text-gray-600 hover:text-blue-600 transition"
    >
      ✏️
    </button>
  </div>

  <div>
    <h4 className="text-xl font-bold text-gray-800">John Doe</h4>
    <p className="text-gray-500 text-sm">Level 7 Learner</p>

    <button
      onClick={() => alert('Profile editing coming soon ✨')}
      className="mt-2 text-sm text-blue-600 hover:text-blue-700 font-medium"
    >
      Edit profile
    </button>
  </div>
</div>


        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-600">Name</label>
            <input
              value="John Doe"
              disabled
              className="w-full mt-1 px-4 py-3 border rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-100"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Email</label>
            <input
              value="john.doe@example.com"
              disabled
              className="w-full mt-1 px-4 py-3 border rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-100"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Level</label>
            <input
              value="Level 7"
              disabled
              className="w-full mt-1 px-4 py-3 border rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-100"
            />
          </div>
        </div>
      </div>

      {/* THEME + SIGN OUT COMING NEXT */}
      <div className="text-gray-500 text-sm">
        More settings coming soon 👀✨
      </div>
    </div>
  </div>
);

  return (
  <div className={`font-sans ${theme === 'dark' ? 'dark bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      {currentPage === 'landing' && <LandingPage />}
      {currentPage === 'chat' && <ChatPage />}
      {currentPage === 'skills' && <SkillsPage />}
      {currentPage === 'rewards' && <RewardsPage />}
      {currentPage === 'leaderboard' && <LeaderboardPage />}
      {currentPage === 'settings' && <SettingsPage />}
    </div>
  );
};

export default SkillQuestUI;