import React, { useState, useEffect } from 'react';
import { AlertTriangle, CheckCircle, Clock, AlertCircle } from 'lucide-react';

function IncidentManagement() {
  const [incidents, setIncidents] = useState([]);
  const [filter, setFilter] = useState('all');
  const currentUser = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    const storedIncidents = JSON.parse(localStorage.getItem('incidents') || '[]');
    setIncidents(storedIncidents);
  }, []);

  const handleStatusChange = (incidentId, newStatus) => {
    const updatedIncidents = incidents.map(incident => {
      if (incident.id === incidentId) {
        return {
          ...incident,
          status: newStatus,
          resolvedBy: newStatus === 'resolved' ? currentUser.email : undefined,
          resolvedAt: newStatus === 'resolved' ? new Date().toISOString() : undefined
        };
      }
      return incident;
    });

    setIncidents(updatedIncidents);
    localStorage.setItem('incidents', JSON.stringify(updatedIncidents));
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'in_progress':
        return <AlertCircle className="h-5 w-5 text-blue-500" />;
      case 'resolved':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      default:
        return <AlertTriangle className="h-5 w-5 text-gray-500" />;
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-100 text-red-800';
      case 'high':
        return 'bg-orange-100 text-orange-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredIncidents = incidents.filter(incident => {
    if (filter === 'all') return true;
    return incident.status === filter;
  });

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="h-6 w-6 text-yellow-500" />
            <h2 className="text-lg font-semibold text-gray-900">Incident Management</h2>
          </div>
          <div>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
            >
              <option value="all">All Incidents</option>
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>
        </div>

        <div className="space-y-4">
          {filteredIncidents.map((incident) => (
            <div key={incident.id} className="border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  {getStatusIcon(incident.status)}
                  <h3 className="text-lg font-medium text-gray-900">{incident.title}</h3>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getSeverityColor(incident.severity)}`}>
                  {incident.severity.charAt(0).toUpperCase() + incident.severity.slice(1)}
                </span>
              </div>
              
              <p className="text-sm text-gray-600 mb-4">{incident.description}</p>
              
              <div className="flex items-center justify-between text-sm text-gray-500">
                <div>
                  Reported by: {incident.reportedBy}
                  <br />
                  {new Date(incident.reportedAt).toLocaleString()}
                </div>
                
                {currentUser.role === 'admin' && (
                  <div className="flex space-x-2">
                    <select
                      value={incident.status}
                      onChange={(e) => handleStatusChange(incident.id, e.target.value)}
                      className="rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                    >
                      <option value="pending">Pending</option>
                      <option value="in_progress">In Progress</option>
                      <option value="resolved">Resolved</option>
                    </select>
                  </div>
                )}
              </div>
            </div>
          ))}

          {filteredIncidents.length === 0 && (
            <div className="text-center py-6 text-gray-500">
              No incidents found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default IncidentManagement;