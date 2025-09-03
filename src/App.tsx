import React, { useState } from 'react';
import { HomePage } from './components/HomePage';
import { PostQuizHome } from './components/PostQuizHome';
import { QuizPage } from './components/QuizPage';
import { StatsScreen } from './components/StatsScreen';
import { Dashboard } from './components/Dashboard';
import { CalmDownSession } from './components/CalmDownSession';
import { Journal } from './components/Journal';
import { Chatbot } from './components/Chatbot';

export type Screen = 'home' | 'post-quiz-home' | 'quiz' | 'stats' | 'dashboard' | 'calm-down' | 'journal' | 'chatbot';

export interface UserData {
  quizCompleted: boolean;
  currentQuizQuestion: number;
  quizAnswers: number[];
  overallScore: number;
  metrics: {
    stress: number;
    sleep: number;
    happiness: number;
    productivity: number;
    activity: number;
    phq9: number;
    gad7: number;
  };
  streaks: {
    current: number;
    longest: number;
  };
  milestones: string[];
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [userData, setUserData] = useState<UserData>({
    quizCompleted: false,
    currentQuizQuestion: 0,
    quizAnswers: [],
    overallScore: 75,
    metrics: {
      stress: 45,
      sleep: 78,
      happiness: 82,
      productivity: 65,
      activity: 70,
      phq9: 3,
      gad7: 5
    },
    streaks: {
      current: 7,
      longest: 21
    },
    milestones: ['First Week Complete', 'Mood Tracker Champion', 'Mindful Moment Master']
  });

  const navigateTo = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const updateUserData = (data: Partial<UserData>) => {
    setUserData(prev => ({ ...prev, ...data }));
  };

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'home':
        // Show post-quiz home if quiz is completed
        return userData.quizCompleted ? 
          <PostQuizHome navigateTo={navigateTo} userData={userData} /> :
          <HomePage navigateTo={navigateTo} userData={userData} />;
      case 'post-quiz-home':
        return <PostQuizHome navigateTo={navigateTo} userData={userData} />;
      case 'quiz':
        return <QuizPage navigateTo={navigateTo} userData={userData} updateUserData={updateUserData} />;
      case 'stats':
        return <StatsScreen navigateTo={navigateTo} userData={userData} />;
      case 'dashboard':
        return <Dashboard navigateTo={navigateTo} userData={userData} />;
      case 'calm-down':
        return <CalmDownSession navigateTo={navigateTo} />;
      case 'journal':
        return <Journal navigateTo={navigateTo} />;
      case 'chatbot':
        return <Chatbot navigateTo={navigateTo} />;
      default:
        return userData.quizCompleted ? 
          <PostQuizHome navigateTo={navigateTo} userData={userData} /> :
          <HomePage navigateTo={navigateTo} userData={userData} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {renderCurrentScreen()}
    </div>
  );
}