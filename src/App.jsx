import { useState, useEffect, createContext, useContext } from 'react';
import './App.css';

// Create Theme Context
const ThemeContext = createContext();

function App() {
  // Theme State
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  // Auth State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'signup'
  const [authData, setAuthData] = useState({ email: '', password: '', name: '' });
  const [authError, setAuthError] = useState('');
  
  // User Data
  const [user, setUser] = useState(null);
  
  // Forum State
  const [showForumModal, setShowForumModal] = useState(false);
  const [forumPosts, setForumPosts] = useState([
    {
      id: 1,
      author: "Sarah Johnson",
      avatar: "👩‍💻",
      title: "Tips for learning React hooks?",
      content: "I'm struggling with useEffect dependency array. Any tips or resources?",
      likes: 12,
      replies: 5,
      timestamp: "2026-06-05",
      tags: ["react", "hooks"]
    },
    {
      id: 2,
      author: "Mike Chen",
      avatar: "👨‍💻",
      title: "Best practices for MongoDB schema design",
      content: "What's the recommended approach for designing scalable MongoDB schemas?",
      likes: 8,
      replies: 3,
      timestamp: "2026-06-04",
      tags: ["mongodb", "database"]
    },
    {
      id: 3,
      author: "Emma Watson",
      avatar: "👩‍🎓",
      title: "Node.js vs Python for backend?",
      content: "Which one would you recommend for a learning management system?",
      likes: 15,
      replies: 7,
      timestamp: "2026-06-03",
      tags: ["nodejs", "python"]
    }
  ]);
  const [newPost, setNewPost] = useState({ title: '', content: '', tags: '' });
  const [selectedPost, setSelectedPost] = useState(null);

  // Quiz State (same as before)
  const [currentQuiz, setCurrentQuiz] = useState(null);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  
  // Progress tracking state
  const [userProgress, setUserProgress] = useState({
    completedCourses: 2,
    totalCourses: 3,
    completedQuizzes: 3,
    totalQuizzes: 5,
    averageScore: 78,
    studyStreak: 5,
    certificates: 1,
    recentActivity: [
      { id: 1, activity: "Completed Web Development Module 3", date: "2026-06-05", points: 100 },
      { id: 2, activity: "Scored 85% on React Quiz", date: "2026-06-04", points: 85 },
      { id: 3, activity: "Started UI/UX Design Course", date: "2026-06-03", points: 50 }
    ]
  });

  // Toggle Theme
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark-mode');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Auth Handlers
  const handleAuth = (e) => {
    e.preventDefault();
    if (authMode === 'signup') {
      // Simple signup validation
      if (authData.name && authData.email && authData.password) {
        localStorage.setItem('user', JSON.stringify({ name: authData.name, email: authData.email }));
        setUser({ name: authData.name, email: authData.email });
        setIsLoggedIn(true);
        setShowAuthModal(false);
        setAuthError('');
        setAuthData({ email: '', password: '', name: '' });
      } else {
        setAuthError('Please fill all fields');
      }
    } else {
      // Simple login (demo purpose)
      const savedUser = localStorage.getItem('user');
      if (savedUser && JSON.parse(savedUser).email === authData.email) {
        setUser(JSON.parse(savedUser));
        setIsLoggedIn(true);
        setShowAuthModal(false);
        setAuthError('');
      } else if (authData.email === 'demo@example.com' && authData.password === 'demo123') {
        setUser({ name: 'Demo User', email: 'demo@example.com' });
        setIsLoggedIn(true);
        setShowAuthModal(false);
        setAuthError('');
      } else {
        setAuthError('Invalid credentials. Try demo@example.com / demo123');
      }
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
  };

  // Forum Handlers
  const handleCreatePost = (e) => {
    e.preventDefault();
    if (newPost.title && newPost.content) {
      const post = {
        id: Date.now(),
        author: user?.name || "Anonymous",
        avatar: "👤",
        title: newPost.title,
        content: newPost.content,
        likes: 0,
        replies: 0,
        timestamp: new Date().toISOString().split('T')[0],
        tags: newPost.tags.split(',').map(tag => tag.trim())
      };
      setForumPosts([post, ...forumPosts]);
      setNewPost({ title: '', content: '', tags: '' });
      setShowForumModal(false);
    }
  };

  const handleLikePost = (postId) => {
    setForumPosts(forumPosts.map(post => 
      post.id === postId ? { ...post, likes: post.likes + 1 } : post
    ));
  };

  const quizData = {
    title: "Web Development Quiz",
    questions: [
      {
        id: 1,
        text: "What does React use to create interactive UIs?",
        options: ["HTML templates", "Components", "Directives", "Controllers"],
        correct: 1
      },
      {
        id: 2,
        text: "Which hook is used for state management in functional components?",
        options: ["useEffect", "useContext", "useState", "useReducer"],
        correct: 2
      },
      {
        id: 3,
        text: "What does API stand for?",
        options: ["Application Programming Interface", "Application Program Integration", "Advanced Programming Interface", "Application Protocol Interface"],
        correct: 0
      },
      {
        id: 4,
        text: "Which database is commonly used with Node.js for LMS platforms?",
        options: ["MySQL", "PostgreSQL", "MongoDB", "SQLite"],
        correct: 2
      }
    ]
  };

  const startQuiz = () => {
    setCurrentQuiz(quizData);
    setSelectedAnswers({});
    setQuizSubmitted(false);
    setQuizScore(0);
  };

  const handleAnswerSelect = (questionId, answerIndex) => {
    if (!quizSubmitted) {
      setSelectedAnswers({
        ...selectedAnswers,
        [questionId]: answerIndex
      });
    }
  };

  const submitQuiz = () => {
    let correctCount = 0;
    currentQuiz.questions.forEach(question => {
      if (selectedAnswers[question.id] === question.correct) {
        correctCount++;
      }
    });
    const score = (correctCount / currentQuiz.questions.length) * 100;
    setQuizScore(score);
    setQuizSubmitted(true);
    
    setUserProgress(prev => ({
      ...prev,
      completedQuizzes: prev.completedQuizzes + 1,
      averageScore: Math.round((prev.averageScore + score) / 2),
      recentActivity: [
        {
          id: Date.now(),
          activity: `Completed Quiz: ${currentQuiz.title} - Scored ${Math.round(score)}%`,
          date: new Date().toISOString().split('T')[0],
          points: Math.round(score)
        },
        ...prev.recentActivity.slice(0, 4)
      ]
    }));
  };

  const closeQuiz = () => {
    setCurrentQuiz(null);
  };

  return (
    <ThemeContext.Provider value={{ darkMode, setDarkMode }}>
      <div className={`app ${darkMode ? 'dark-theme' : 'light-theme'}`}>
        {/* Navigation Bar */}
        <nav className="navbar">
          <div className="nav-container">
            <div className="logo">LMS Platform</div>
            <ul className="nav-menu">
              <li><a href="#" className="nav-link">Home</a></li>
              <li><a href="#" className="nav-link">Courses</a></li>
              <li><a href="#" className="nav-link">Dashboard</a></li>
              <li><a href="#" className="nav-link" onClick={(e) => { e.preventDefault(); setShowForumModal(true); }}>Forum</a></li>
              <li><a href="#" className="nav-link">Contact</a></li>
            </ul>
            <div className="nav-actions">
              <button 
                className="theme-toggle"
                onClick={() => setDarkMode(!darkMode)}
              >
                {darkMode ? '☀️' : '🌙'}
              </button>
              {!isLoggedIn ? (
                <button className="login-btn" onClick={() => setShowAuthModal(true)}>Login</button>
              ) : (
                <div className="user-menu">
                  <span className="user-name">👋 {user?.name}</span>
                  <button className="logout-btn" onClick={handleLogout}>Logout</button>
                </div>
              )}
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <div className="hero-section">
          <div className="hero-card">
            <h1 className="title">LMS Platform</h1>
            <p className="description">
              Online courses, quizzes and progress tracking
            </p>
            <div className="tech-stack">
              <span className="tech-badge react">React</span>
              <span className="tech-badge node">Node.js</span>
              <span className="tech-badge mongodb">MongoDB</span>
            </div>
            <button className="cta-button">View Project</button>
          </div>
        </div>

        {/* Progress Dashboard Section */}
        <section className="dashboard-section">
          <h2 className="section-title">Your Learning Dashboard</h2>
          <div className="dashboard-container">
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">📚</div>
                <div className="stat-info">
                  <h3>{userProgress.completedCourses}/{userProgress.totalCourses}</h3>
                  <p>Courses Completed</p>
                </div>
                <div className="stat-progress">
                  <div className="stat-progress-fill" style={{ width: `${(userProgress.completedCourses / userProgress.totalCourses) * 100}%` }}></div>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">📝</div>
                <div className="stat-info">
                  <h3>{userProgress.completedQuizzes}/{userProgress.totalQuizzes}</h3>
                  <p>Quizzes Taken</p>
                </div>
                <div className="stat-progress">
                  <div className="stat-progress-fill" style={{ width: `${(userProgress.completedQuizzes / userProgress.totalQuizzes) * 100}%` }}></div>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">⭐</div>
                <div className="stat-info">
                  <h3>{userProgress.averageScore}%</h3>
                  <p>Average Score</p>
                </div>
                <div className="stat-progress">
                  <div className="stat-progress-fill" style={{ width: `${userProgress.averageScore}%` }}></div>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">🔥</div>
                <div className="stat-info">
                  <h3>{userProgress.studyStreak} days</h3>
                  <p>Study Streak</p>
                </div>
                <div className="stat-progress">
                  <div className="stat-progress-fill" style={{ width: `${(userProgress.studyStreak / 30) * 100}%` }}></div>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">🎓</div>
                <div className="stat-info">
                  <h3>{userProgress.certificates}</h3>
                  <p>Certificates Earned</p>
                </div>
                <div className="stat-progress">
                  <div className="stat-progress-fill" style={{ width: `${(userProgress.certificates / 5) * 100}%` }}></div>
                </div>
              </div>
            </div>

            <div className="activity-section">
              <h3 className="activity-title">Recent Activity</h3>
              <div className="activity-timeline">
                {userProgress.recentActivity.map((activity, index) => (
                  <div key={activity.id} className="activity-item">
                    <div className="activity-dot"></div>
                    <div className="activity-content">
                      <p className="activity-text">{activity.activity}</p>
                      <div className="activity-meta">
                        <span className="activity-date">📅 {activity.date}</span>
                        <span className="activity-points">🏆 +{activity.points} points</span>
                      </div>
                    </div>
                    {index < userProgress.recentActivity.length - 1 && <div className="activity-line"></div>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Quiz Section */}
        <section className="quiz-section">
          <div className="quiz-container">
            <h2 className="section-title">Test Your Knowledge</h2>
            <div className="quiz-card">
              <div className="quiz-icon">📝</div>
              <h3>Weekly Web Development Quiz</h3>
              <p>Test your understanding of React, Node.js and MongoDB</p>
              <p className="quiz-info">⏱️ 4 questions • 🎯 Multiple choice</p>
              <button className="start-quiz-btn" onClick={startQuiz}>
                Start Quiz
              </button>
            </div>
          </div>
        </section>

        {/* Courses Section */}
        <section className="courses-section">
          <h2 className="section-title">Featured Courses</h2>
          <div className="courses-grid">
            <div className="course-card">
              <div className="course-image">📚</div>
              <h3 className="course-title">Web Development Bootcamp</h3>
              <p className="course-description">Learn HTML, CSS, JavaScript, React and Node.js from scratch</p>
              <div className="course-progress">
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '75%' }}></div>
                </div>
                <span className="progress-text">75% Complete</span>
              </div>
              <button className="course-btn">Continue Learning</button>
            </div>

            <div className="course-card">
              <div className="course-image">🎨</div>
              <h3 className="course-title">UI/UX Design Fundamentals</h3>
              <p className="course-description">Master design principles, Figma, and create stunning user interfaces</p>
              <div className="course-progress">
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '40%' }}></div>
                </div>
                <span className="progress-text">40% Complete</span>
              </div>
              <button className="course-btn">Continue Learning</button>
            </div>

            <div className="course-card">
              <div className="course-image">📊</div>
              <h3 className="course-title">Data Science & Analytics</h3>
              <p className="course-description">Python, Pandas, Machine Learning and data visualization</p>
              <div className="course-progress">
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '15%' }}></div>
                </div>
                <span className="progress-text">15% Complete</span>
              </div>
              <button className="course-btn">Start Course</button>
            </div>
          </div>
        </section>

        {/* Auth Modal */}
        {showAuthModal && (
          <div className="modal-overlay" onClick={() => setShowAuthModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>{authMode === 'login' ? 'Login' : 'Sign Up'}</h2>
                <button className="close-modal" onClick={() => setShowAuthModal(false)}>✕</button>
              </div>
              <form onSubmit={handleAuth}>
                {authMode === 'signup' && (
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={authData.name}
                    onChange={(e) => setAuthData({ ...authData, name: e.target.value })}
                    required
                  />
                )}
                <input
                  type="email"
                  placeholder="Email"
                  value={authData.email}
                  onChange={(e) => setAuthData({ ...authData, email: e.target.value })}
                  required
                />
                <input
                  type="password"
                  placeholder="Password"
                  value={authData.password}
                  onChange={(e) => setAuthData({ ...authData, password: e.target.value })}
                  required
                />
                {authError && <p className="error-text">{authError}</p>}
                <button type="submit" className="auth-submit">
                  {authMode === 'login' ? 'Login' : 'Create Account'}
                </button>
              </form>
              <p className="auth-switch">
                {authMode === 'login' ? "Don't have an account? " : "Already have an account? "}
                <button onClick={() => { setAuthMode(authMode === 'login' ? 'signup' : 'login'); setAuthError(''); }}>
                  {authMode === 'login' ? 'Sign Up' : 'Login'}
                </button>
              </p>
            </div>
          </div>
        )}

        {/* Forum Modal */}
        {showForumModal && (
          <div className="modal-overlay" onClick={() => setShowForumModal(false)}>
            <div className="modal-content forum-modal" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>Discussion Forum</h2>
                <button className="close-modal" onClick={() => setShowForumModal(false)}>✕</button>
              </div>
              
              {isLoggedIn && (
                <div className="create-post">
                  <h3>Create New Post</h3>
                  <form onSubmit={handleCreatePost}>
                    <input
                      type="text"
                      placeholder="Post Title"
                      value={newPost.title}
                      onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                      required
                    />
                    <textarea
                      placeholder="Share your thoughts or questions..."
                      value={newPost.content}
                      onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                      rows="3"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Tags (comma-separated, e.g., react, javascript)"
                      value={newPost.tags}
                      onChange={(e) => setNewPost({ ...newPost, tags: e.target.value })}
                    />
                    <button type="submit">Post to Forum</button>
                  </form>
                </div>
              )}
              
              <div className="forum-posts">
                <h3>Recent Discussions</h3>
                {forumPosts.map(post => (
                  <div key={post.id} className="forum-post">
                    <div className="post-author">
                      <span className="author-avatar">{post.avatar}</span>
                      <div>
                        <strong>{post.author}</strong>
                        <small>{post.timestamp}</small>
                      </div>
                    </div>
                    <h4>{post.title}</h4>
                    <p>{post.content}</p>
                    <div className="post-tags">
                      {post.tags.map(tag => (
                        <span key={tag} className="tag">#{tag}</span>
                      ))}
                    </div>
                    <div className="post-actions">
                      <button onClick={() => handleLikePost(post.id)}>❤️ {post.likes}</button>
                      <button>💬 {post.replies} Replies</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Quiz Modal */}
        {currentQuiz && (
          <div className="quiz-modal">
            <div className="quiz-modal-content">
              <div className="quiz-header">
                <h2>{currentQuiz.title}</h2>
                <button className="close-modal" onClick={closeQuiz}>✕</button>
              </div>
              
              {!quizSubmitted ? (
                <div className="quiz-questions">
                  {currentQuiz.questions.map((question, qIndex) => (
                    <div key={question.id} className="question-card">
                      <h4>Question {qIndex + 1}: {question.text}</h4>
                      <div className="options">
                        {question.options.map((option, optIndex) => (
                          <label key={optIndex} className="option-label">
                            <input
                              type="radio"
                              name={`question-${question.id}`}
                              value={optIndex}
                              checked={selectedAnswers[question.id] === optIndex}
                              onChange={() => handleAnswerSelect(question.id, optIndex)}
                              disabled={quizSubmitted}
                            />
                            <span>{option}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                  <button 
                    className="submit-quiz-btn"
                    onClick={submitQuiz}
                    disabled={Object.keys(selectedAnswers).length !== currentQuiz.questions.length}
                  >
                    Submit Quiz
                  </button>
                  {Object.keys(selectedAnswers).length !== currentQuiz.questions.length && (
                    <p className="warning-text">⚠️ Please answer all questions before submitting</p>
                  )}
                </div>
              ) : (
                <div className="quiz-results">
                  <div className="score-circle">
                    <span className="score-number">{Math.round(quizScore)}%</span>
                  </div>
                  <h3>Quiz Completed!</h3>
                  <p>You got {Math.round((quizScore / 100) * currentQuiz.questions.length)} out of {currentQuiz.questions.length} correct</p>
                  <div className="results-feedback">
                    {quizScore === 100 && <p>🎉 Perfect! Excellent work!</p>}
                    {quizScore >= 70 && quizScore < 100 && <p>👍 Good job! Keep learning!</p>}
                    {quizScore < 70 && <p>📚 Keep practicing! Review the course material.</p>}
                  </div>
                  <button className="retake-quiz" onClick={startQuiz}>
                    Retake Quiz
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </ThemeContext.Provider>
  );
}

export default App;