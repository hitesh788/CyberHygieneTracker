import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Shield, Settings, UserCircle, LogOut, AlertTriangle, Bell, ClipboardCheck } from 'lucide-react';

function DashboardLayout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    // Get user data from localStorage
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/login');
      return;
    }
    setCurrentUser(JSON.parse(userData));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (!currentUser) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <Shield className="h-8 w-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">Cyber Hygiene Tracker</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 pr-4 border-r border-gray-200">
                <UserCircle className="h-6 w-6 text-gray-400" />
                <span className="text-sm font-medium text-gray-700">{currentUser.name}</span>
                {currentUser.role === 'admin' && (
                  <span className="px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800">
                    Admin
                  </span>
                )}
              </div>
              <button 
                onClick={() => navigate('/dashboard/report-incident')}
                className="p-2 rounded-full hover:bg-red-100 text-red-600"
                title="Report Incident"
              >
                <AlertTriangle className="h-6 w-6" />
              </button>
              <button className="p-2 rounded-full hover:bg-gray-100">
                <Settings className="h-6 w-6 text-gray-600" />
              </button>
              <button onClick={handleLogout} className="p-2 rounded-full hover:bg-gray-100">
                <LogOut className="h-6 w-6 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            <button
              onClick={() => navigate('/dashboard')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                location.pathname === '/dashboard'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => navigate('/dashboard/employees')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                location.pathname === '/dashboard/employees'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Employees
            </button>
            <button
              onClick={() => navigate('/dashboard/training')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                location.pathname === '/dashboard/training'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Training
            </button>
            <button
              onClick={() => navigate('/dashboard/incidents')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                location.pathname === '/dashboard/incidents'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Incidents
            </button>
            <button
              onClick={() => navigate('/dashboard/compliance')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                location.pathname === '/dashboard/compliance'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Compliance
            </button>
            <button
              onClick={() => navigate('/dashboard/audit')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                location.pathname === '/dashboard/audit'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Audit Logs
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}

export default DashboardLayout;