import React, { useState } from 'react';

function PhishingSimulation() {
  const [currentTest, setCurrentTest] = useState({
    id: 1,
    type: 'email',
    content: {
      from: 'IT-Support@company-security.net',
      subject: 'Urgent: Password Reset Required',
      body: `Dear Employee,

We've detected unusual activity on your account. Please click the link below to reset your password immediately:

[Reset Password Now]

Best regards,
IT Support Team`
    },
    options: [
      { id: 1, text: 'Click the link and reset password', isPhishing: true },
      { id: 2, text: 'Check the sender\'s email domain', isPhishing: false },
      { id: 3, text: 'Forward to IT department', isPhishing: false },
      { id: 4, text: 'Delete the email', isPhishing: false }
    ]
  });

  const [selectedOption, setSelectedOption] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const handleSubmit = () => {
    if (selectedOption !== null) {
      setShowFeedback(true);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Phishing Simulation Test</h2>
        
        {/* Email Viewer */}
        <div className="border rounded-lg p-4 mb-6 bg-gray-50">
          <div className="mb-4">
            <p className="text-sm text-gray-600">From: {currentTest.content.from}</p>
            <p className="text-sm text-gray-600">Subject: {currentTest.content.subject}</p>
          </div>
          <div className="whitespace-pre-wrap text-gray-800">{currentTest.content.body}</div>
        </div>

        {/* Options */}
        <div className="space-y-4 mb-6">
          <p className="font-medium text-gray-700">What action would you take?</p>
          {currentTest.options.map((option) => (
            <div key={option.id} className="flex items-center">
              <input
                type="radio"
                id={`option-${option.id}`}
                name="phishing-response"
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                checked={selectedOption === option.id}
                onChange={() => setSelectedOption(option.id)}
              />
              <label htmlFor={`option-${option.id}`} className="ml-3 block text-sm text-gray-700">
                {option.text}
              </label>
            </div>
          ))}
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={selectedOption === null}
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          Submit Answer
        </button>

        {/* Feedback */}
        {showFeedback && (
          <div className={`mt-4 p-4 rounded-md ${
            currentTest.options.find(o => o.id === selectedOption)?.isPhishing
              ? 'bg-red-50 text-red-800'
              : 'bg-green-50 text-green-800'
          }`}>
            <p className="font-medium">
              {currentTest.options.find(o => o.id === selectedOption)?.isPhishing
                ? 'This was not the safest choice.'
                : 'Good job! You made a safe choice.'}
            </p>
            <p className="mt-2 text-sm">
              Always verify the sender's email domain and never click on unexpected password reset links.
              When in doubt, contact IT support directly using known contact information.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default PhishingSimulation;