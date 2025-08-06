import React, { useState } from 'react';
import { AlertTriangle, Send } from 'lucide-react';

function IncidentReporting() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    severity: 'low',
    category: 'suspicious_email'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Get existing incidents or initialize empty array
    const existingIncidents = JSON.parse(localStorage.getItem('incidents') || '[]');
    
    const newIncident = {
      id: Date.now(),
      ...formData,
      status: 'pending',
      reportedBy: JSON.parse(localStorage.getItem('user')).email,
      reportedAt: new Date().toISOString(),
    };

    // Add new incident to storage
    localStorage.setItem('incidents', JSON.stringify([...existingIncidents, newIncident]));

    // Reset form
    setFormData({
      title: '',
      description: '',
      severity: 'low',
      category: 'suspicious_email'
    });

    alert('Incident reported successfully!');
  };

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="p-6">
        <div className="flex items-center space-x-2 mb-6">
          <AlertTriangle className="h-6 w-6 text-yellow-500" />
          <h2 className="text-lg font-semibold text-gray-900">Report Security Incident</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700">
              Incident Title
            </label>
            <input
              type="text"
              id="title"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
            />
          </div>

          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700">
              Category
            </label>
            <select
              id="category"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
            >
              <option value="suspicious_email">Suspicious Email</option>
              <option value="unauthorized_access">Unauthorized Access</option>
              <option value="data_breach">Data Breach</option>
              <option value="malware">Malware</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="severity" className="block text-sm font-medium text-gray-700">
              Severity
            </label>
            <select
              id="severity"
              value={formData.severity}
              onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">
              Description
            </label>
            <textarea
              id="description"
              rows={4}
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
              placeholder="Please provide detailed information about the incident..."
            />
          </div>

          <div>
            <button
              type="submit"
              className="flex items-center justify-center w-full px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <Send className="h-4 w-4 mr-2" />
              Submit Report
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default IncidentReporting;