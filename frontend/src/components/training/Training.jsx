import React, { useState, useEffect } from 'react';
import { Target, BrainCircuit, GraduationCap, Plus } from 'lucide-react';
import PhishingSimulation from './PhishingSimulation';
import SecurityQuiz from './SecurityQuiz';
import TrainingManagement from './TrainingManagement';

function Training() {
  const [activeTab, setActiveTab] = useState('phishing');
  const user = JSON.parse(localStorage.getItem('user'));
  const isAdmin = user?.role === 'admin';
  const [trainingStats, setTrainingStats] = useState({
    totalEmployees: 0,
    completedTraining: 0,
    averageScore: 0,
    recentActivities: []
  });

  useEffect(() => {
    // Load training statistics from localStorage
    const employees = JSON.parse(localStorage.getItem('employees') || '[]');
    const quizResults = JSON.parse(localStorage.getItem('quizResults') || '[]');
    const phishingResults = JSON.parse(localStorage.getItem('phishingResults') || '[]');

    setTrainingStats({
      totalEmployees: employees.length,
      completedTraining: quizResults.length + phishingResults.length,
      averageScore: calculateAverageScore(quizResults, phishingResults),
      recentActivities: [...quizResults, ...phishingResults]
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 5)
    });
  }, []);

  const calculateAverageScore = (quizResults, phishingResults) => {
    const allResults = [...quizResults, ...phishingResults];
    if (allResults.length === 0) return 0;
    const totalScore = allResults.reduce((sum, result) => sum + result.score, 0);
    return Math.round(totalScore / allResults.length);
  };

  if (isAdmin) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Training Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-center mb-2">
                <Target className="h-6 w-6 text-blue-600 mr-2" />
                <h3 className="font-semibold text-blue-900">Total Employees</h3>
              </div>
              <p className="text-2xl font-bold text-blue-700">{trainingStats.totalEmployees}</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex items-center mb-2">
                <BrainCircuit className="h-6 w-6 text-green-600 mr-2" />
                <h3 className="font-semibold text-green-900">Completed Training</h3>
              </div>
              <p className="text-2xl font-bold text-green-700">{trainingStats.completedTraining}</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <div className="flex items-center mb-2">
                <GraduationCap className="h-6 w-6 text-purple-600 mr-2" />
                <h3 className="font-semibold text-purple-900">Average Score</h3>
              </div>
              <p className="text-2xl font-bold text-purple-700">{trainingStats.averageScore}%</p>
            </div>
          </div>
        </div>

        <TrainingManagement />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Training Overview */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Security Training & Awareness</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center mb-2">
              <Target className="h-6 w-6 text-blue-600 mr-2" />
              <h3 className="font-semibold text-blue-900">Phishing Tests</h3>
            </div>
            <p className="text-blue-700 text-sm">Practice identifying and responding to phishing attempts.</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <div className="flex items-center mb-2">
              <BrainCircuit className="h-6 w-6 text-green-600 mr-2" />
              <h3 className="font-semibold text-green-900">Security Quizzes</h3>
            </div>
            <p className="text-green-700 text-sm">Test your knowledge of security best practices.</p>
          </div>
        </div>
      </div>

      {/* Training Content */}
      <div className="bg-white rounded-lg shadow">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6" aria-label="Tabs">
            <button
              onClick={() => setActiveTab('phishing')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'phishing'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Phishing Simulation
            </button>
            <button
              onClick={() => setActiveTab('quiz')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'quiz'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Security Quiz
            </button>
          </nav>
        </div>
        <div className="p-6">
          {activeTab === 'phishing' ? <PhishingSimulation /> : <SecurityQuiz />}
        </div>
      </div>
    </div>
  );
}

export default Training;