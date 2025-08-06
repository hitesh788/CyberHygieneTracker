import React, { useState } from 'react';
import { Activity, AlertTriangle, Users, FileText, Target, BrainCircuit, Shield, CheckCircle } from 'lucide-react';

function Dashboard() {
  const user = JSON.parse(localStorage.getItem('user'));
  const isAdmin = user?.role === 'admin';

  const [securityScore] = useState(78);
  const [metrics] = useState([
    {
      category: 'Access Control',
      score: 85,
      status: 'good',
      recommendations: [
        'Implement multi-factor authentication',
        'Review user access permissions quarterly'
      ]
    },
    {
      category: 'Data Protection',
      score: 70,
      status: 'warning',
      recommendations: [
        'Encrypt sensitive data at rest',
        'Update data classification policy'
      ]
    },
    {
      category: 'Network Security',
      score: 65,
      status: 'warning',
      recommendations: [
        'Configure firewall rules',
        'Implement network segmentation'
      ]
    },
    {
      category: 'Incident Response',
      score: 90,
      status: 'good',
      recommendations: [
        'Conduct quarterly IR drills',
        'Update incident response playbooks'
      ]
    }
  ]);

  const [employeeMetrics] = useState({
    trainingProgress: 75,
    phishingScore: 90,
    securityQuizScore: 85,
    incidentsReported: 2,
    lastTrainingDate: '2024-03-01',
    upcomingDeadlines: [
      { id: 1, task: 'Complete Advanced Security Quiz', due: '2024-03-20' },
      { id: 2, task: 'Phishing Simulation Test', due: '2024-03-25' }
    ],
    recentActivities: [
      { id: 1, type: 'quiz', name: 'Basic Security Quiz', date: '2024-03-05', score: 85 },
      { id: 2, type: 'phishing', name: 'Email Simulation', date: '2024-03-08', score: 90 },
      { id: 3, type: 'incident', name: 'Suspicious Email Report', date: '2024-03-10', status: 'submitted' }
    ]
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'good':
        return 'text-green-600';
      case 'warning':
        return 'text-yellow-600';
      case 'critical':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  if (!isAdmin) {
    return (
      <div className="space-y-6">
        {/* Employee Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Training Progress</p>
                <p className="text-2xl font-bold text-blue-600">{employeeMetrics.trainingProgress}%</p>
              </div>
              <Target className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Phishing Score</p>
                <p className="text-2xl font-bold text-green-600">{employeeMetrics.phishingScore}%</p>
              </div>
              <Shield className="h-8 w-8 text-green-600" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Security Quiz Score</p>
                <p className="text-2xl font-bold text-purple-600">{employeeMetrics.securityQuizScore}%</p>
              </div>
              <BrainCircuit className="h-8 w-8 text-purple-600" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Incidents Reported</p>
                <p className="text-2xl font-bold text-orange-600">{employeeMetrics.incidentsReported}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-orange-600" />
            </div>
          </div>
        </div>

        {/* Upcoming Deadlines */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Deadlines</h2>
            <div className="space-y-4">
              {employeeMetrics.upcomingDeadlines.map((deadline) => (
                <div key={deadline.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <FileText className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{deadline.task}</p>
                      <p className="text-sm text-gray-500">Due: {deadline.due}</p>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700">
                    Start
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activities</h2>
            <div className="space-y-4">
              {employeeMetrics.recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {activity.type === 'quiz' && <BrainCircuit className="h-5 w-5 text-purple-600" />}
                    {activity.type === 'phishing' && <Shield className="h-5 w-5 text-green-600" />}
                    {activity.type === 'incident' && <AlertTriangle className="h-5 w-5 text-orange-600" />}
                    <div>
                      <p className="text-sm font-medium text-gray-900">{activity.name}</p>
                      <p className="text-sm text-gray-500">{activity.date}</p>
                    </div>
                  </div>
                  {activity.score ? (
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                      Score: {activity.score}%
                    </span>
                  ) : (
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                      {activity.status}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Admin Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Overall Security Score</p>
              <p className="text-2xl font-bold text-blue-600">{securityScore}%</p>
            </div>
            <Activity className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Critical Alerts</p>
              <p className="text-2xl font-bold text-red-600">2</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-red-600" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Users</p>
              <p className="text-2xl font-bold text-green-600">3</p>
            </div>
            <Users className="h-8 w-8 text-green-600" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Last Assessment</p>
              <p className="text-2xl font-bold text-gray-800">2 days ago</p>
            </div>
            <FileText className="h-8 w-8 text-gray-600" />
          </div>
        </div>
      </div>

      {/* Security Metrics */}
      <div className="bg-white rounded-lg shadow mb-8">
        <div className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Security Metrics</h2>
          <div className="space-y-6">
            {metrics.map((metric, index) => (
              <div key={index} className="border-b border-gray-200 pb-4 last:border-0 last:pb-0">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className={`font-medium ${getStatusColor(metric.status)}`}>
                      {metric.category}
                    </span>
                  </div>
                  <span className="text-sm font-semibold">{metric.score}%</span>
                </div>
                <div className="relative pt-1">
                  <div className="overflow-hidden h-2 text-xs flex rounded bg-gray-200">
                    <div
                      style={{ width: `${metric.score}%` }}
                      className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center ${
                        metric.status === 'good' ? 'bg-green-500' : 
                        metric.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                    ></div>
                  </div>
                </div>
                <div className="mt-2">
                  <h4 className="text-sm font-medium text-gray-700 mb-1">Recommendations:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {metric.recommendations.map((rec, idx) => (
                      <li key={idx} className="flex items-center space-x-2">
                        <span>•</span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;