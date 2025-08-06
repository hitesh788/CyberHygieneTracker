import React, { useState, useEffect } from 'react';

function SecurityQuiz() {
  const [currentQuiz] = useState({
    questions: [
      {
        id: 1,
        question: 'What is the best practice for creating a strong password?',
        options: [
          { id: 'a', text: 'Use a single word with special characters', correct: false },
          { id: 'b', text: 'Use a long passphrase with numbers and special characters', correct: true },
          { id: 'c', text: 'Use your birthday and name', correct: false },
          { id: 'd', text: 'Use sequential numbers and letters', correct: false }
        ]
      },
      {
        id: 2,
        question: 'What should you do if you receive a suspicious email?',
        options: [
          { id: 'a', text: 'Open any attachments to check them', correct: false },
          { id: 'b', text: 'Click links to verify they work', correct: false },
          { id: 'c', text: 'Forward it to all colleagues', correct: false },
          { id: 'd', text: 'Report it to IT security and delete it', correct: true }
        ]
      }
    ]
  });

  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const user = JSON.parse(localStorage.getItem('user'));

  const handleAnswer = (questionId, optionId) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: optionId
    }));
  };

  const handleSubmit = () => {
    if (Object.keys(answers).length === currentQuiz.questions.length) {
      const score = calculateScore();
      
      // Save quiz results
      const quizResults = JSON.parse(localStorage.getItem('quizResults') || '[]');
      quizResults.push({
        userId: user.id,
        userName: user.name,
        date: new Date().toISOString(),
        score,
        type: 'quiz'
      });
      localStorage.setItem('quizResults', JSON.stringify(quizResults));
      
      setShowResults(true);
    }
  };

  const calculateScore = () => {
    let correct = 0;
    currentQuiz.questions.forEach(question => {
      const selectedOption = question.options.find(opt => opt.id === answers[question.id]);
      if (selectedOption?.correct) correct++;
    });
    return Math.round((correct / currentQuiz.questions.length) * 100);
  };

  return (
    <div className="space-y-6">
      {currentQuiz.questions.map((question) => (
        <div key={question.id} className="border-b border-gray-200 pb-6">
          <p className="font-medium text-gray-900 mb-4">{question.question}</p>
          <div className="space-y-3">
            {question.options.map((option) => (
              <div key={option.id} className="flex items-center">
                <input
                  type="radio"
                  id={`q${question.id}-${option.id}`}
                  name={`question-${question.id}`}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                  checked={answers[question.id] === option.id}
                  onChange={() => handleAnswer(question.id, option.id)}
                  disabled={showResults}
                />
                <label
                  htmlFor={`q${question.id}-${option.id}`}
                  className={`ml-3 block text-sm ${
                    showResults
                      ? option.correct
                        ? 'text-green-700'
                        : answers[question.id] === option.id
                          ? 'text-red-700'
                          : 'text-gray-700'
                      : 'text-gray-700'
                  }`}
                >
                  {option.text}
                </label>
              </div>
            ))}
          </div>
        </div>
      ))}

      {!showResults ? (
        <button
          onClick={handleSubmit}
          disabled={Object.keys(answers).length !== currentQuiz.questions.length}
          className="mt-6 w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          Submit Quiz
        </button>
      ) : (
        <div className="mt-6 p-4 bg-blue-50 rounded-md">
          <p className="text-blue-800 font-medium">Quiz Complete!</p>
          <p className="text-blue-600">Your score: {calculateScore()}%</p>
        </div>
      )}
    </div>
  );
}

export default SecurityQuiz;