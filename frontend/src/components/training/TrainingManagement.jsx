import React, { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';

function TrainingManagement() {
  const [activeTab, setActiveTab] = useState('phishing');
  const [phishingTests] = useState([
    {
      id: 1,
      title: 'Password Reset Scam',
      type: 'email',
      difficulty: 'medium',
      completions: 12,
      avgScore: 85
    },
    {
      id: 2,
      title: 'CEO Fraud Attempt',
      type: 'email',
      difficulty: 'hard',
      completions: 8,
      avgScore: 72
    }
  ]);

  const [quizzes] = useState([
    {
      id: 1,
      title: 'Basic Security Awareness',
      questions: 10,
      difficulty: 'easy',
      completions: 15,
      avgScore: 88
    },
    {
      id: 2,
      title: 'Advanced Security Practices',
      questions: 15,
      difficulty: 'hard',
      completions: 6,
      avgScore: 75
    }
  ]);

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-green-100 text-green-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'hard':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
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
            Phishing Tests
          </button>
          <button
            onClick={() => setActiveTab('quiz')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'quiz'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Security Quizzes
          </button>
        </nav>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-medium text-gray-900">
            {activeTab === 'phishing' ? 'Phishing Simulations' : 'Security Quizzes'}
          </h3>
          <button className="flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Create New {activeTab === 'phishing' ? 'Test' : 'Quiz'}
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {activeTab === 'phishing' ? 'Type' : 'Questions'}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Difficulty</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Completions</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Avg. Score</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {(activeTab === 'phishing' ? phishingTests : quizzes).map((item) => (
                <tr key={item.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{item.title}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {activeTab === 'phishing' ? item.type : `${item.questions} questions`}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getDifficultyColor(item.difficulty)}`}>
                      {item.difficulty}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.completions}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.avgScore}%</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900">
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button className="text-red-600 hover:text-red-900">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default TrainingManagement;