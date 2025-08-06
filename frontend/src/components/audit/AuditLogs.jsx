import React, { useState, useEffect } from 'react';
import { Clock, AlertCircle, CheckCircle, AlertTriangle, Filter } from 'lucide-react';

function AuditLogs() {
  const [auditLogs, setAuditLogs] = useState([]);
  const [filter, setFilter] = useState('all');
  const currentUser = JSON.parse(localStorage.getItem('user'));
  const isAdmin = currentUser?.role === 'admin';

  useEffect(() => {
    // Simulated audit logs with more detailed information
    const mockAuditLogs = [
      { 
        id: 1, 
        timestamp: '2024-03-10 15:45:00', 
        action: 'Login Success', 
        user: 'Sarah Johnson', 
        userId: 'EMP001',
        ipAddress: '192.168.1.100',
        details: 'Successful login from Chrome browser'
      },
      { 
        id: 2, 
        timestamp: '2024-03-10 14:30:00', 
        action: 'Security Assessment Complete', 
        user: 'Mike Chen',
        userId: 'EMP002', 
        ipAddress: '192.168.1.101',
        details: 'Completed quarterly security assessment with score 85%'
      },
      { 
        id: 3, 
        timestamp: '2024-03-10 13:15:00', 
        action: 'Failed Login Attempt', 
        user: 'employee@project.com',
        userId: 'EMP003', 
        ipAddress: '192.168.1.102',
        details: 'Multiple failed login attempts detected'
      },
      { 
        id: 4, 
        timestamp: '2024-03-10 12:00:00', 
        action: 'Password Changed', 
        user: 'Sarah Johnson',
        userId: 'EMP001', 
        ipAddress: '192.168.1.100',
        details: 'Password updated successfully'
      },
      { 
        id: 5, 
        timestamp: '2024-03-10 11:30:00', 
        action: 'Training Module Completed', 
        user: 'Mike Chen',
        userId: 'EMP002', 
        ipAddress: '192.168.1.101',
        details: 'Completed Phishing Awareness Training'
      }
    ];

    // Filter logs based on user role
    const filteredLogs = isAdmin 
      ? mockAuditLogs 
      : mockAuditLogs.filter(log => 
          log.userId === currentUser.id || 
          log.user === currentUser.email
        );

    setAuditLogs(filteredLogs);
  }, [isAdmin, currentUser]);

  const getActionIcon = (action) => {
    if (action.includes('Login Success') || action.includes('Complete')) {
      return <CheckCircle className="h-5 w-5 text-green-500" />;
    } else if (action.includes('Failed')) {
      return <AlertTriangle className="h-5 w-5 text-red-500" />;
    } else if (action.includes('Changed') || action.includes('Updated')) {
      return <Clock className="h-5 w-5 text-blue-500" />;
    } else {
      return <AlertCircle className="h-5 w-5 text-gray-500" />;
    }
  };

  const getActionColor = (action) => {
    if (action.includes('Success') || action.includes('Complete')) {
      return 'text-green-800 bg-green-100';
    } else if (action.includes('Failed')) {
      return 'text-red-800 bg-red-100';
    } else if (action.includes('Changed') || action.includes('Updated')) {
      return 'text-blue-800 bg-blue-100';
    } else {
      return 'text-gray-800 bg-gray-100';
    }
  };

  const filteredAuditLogs = auditLogs.filter(log => {
    if (filter === 'all') return true;
    return log.action.toLowerCase().includes(filter.toLowerCase());
  });

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <AlertCircle className="h-6 w-6 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-900">
              {isAdmin ? 'System Audit Logs' : 'My Activity Logs'}
            </h2>
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-gray-400" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
            >
              <option value="all">All Activities</option>
              <option value="login">Login Activities</option>
              <option value="security">Security Events</option>
              <option value="training">Training Activities</option>
              <option value="password">Password Changes</option>
            </select>
          </div>
        </div>

        <div className="space-y-4">
          {filteredAuditLogs.map((log) => (
            <div key={log.id} className="border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  {getActionIcon(log.action)}
                  <span className={`px-2 py-1 text-sm font-medium rounded-full ${getActionColor(log.action)}`}>
                    {log.action}
                  </span>
                </div>
                <span className="text-sm text-gray-500">{log.timestamp}</span>
              </div>
              
              <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">User:</span> {log.user}
                  </p>
                  {isAdmin && (
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">IP Address:</span> {log.ipAddress}
                    </p>
                  )}
                </div>
                <div>
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Details:</span> {log.details}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {filteredAuditLogs.length === 0 && (
            <div className="text-center py-6">
              <p className="text-gray-500">No audit logs found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AuditLogs;