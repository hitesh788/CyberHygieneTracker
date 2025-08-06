import React, { useState, useEffect } from 'react';
import { ClipboardCheck, AlertTriangle, CheckCircle2, Info } from 'lucide-react';

function ComplianceChecklist() {
  const [nistFramework] = useState({
    "Identity": [
      { id: "ID.AM-1", requirement: "Physical devices and systems inventory", description: "Maintain and regularly update inventory of all physical devices and systems" },
      { id: "ID.AM-2", requirement: "Software platforms and applications inventory", description: "Maintain inventory of software platforms and applications" },
      { id: "ID.BE-1", requirement: "Role and responsibilities defined", description: "Organization's role in the supply chain is identified and communicated" },
      { id: "ID.GV-1", requirement: "Security policy established", description: "Organizational cybersecurity policy is established and communicated" }
    ],
    "Protect": [
      { id: "PR.AC-1", requirement: "Access control policy", description: "Identities and credentials are issued, managed, verified, revoked, and audited" },
      { id: "PR.AT-1", requirement: "Security awareness training", description: "All users are informed and trained on cybersecurity risks" },
      { id: "PR.DS-1", requirement: "Data-at-rest protection", description: "Data-at-rest is protected from unauthorized access" },
      { id: "PR.IP-1", requirement: "Baseline configuration", description: "Standard baseline configurations are maintained for systems" }
    ],
    "Detect": [
      { id: "DE.AE-1", requirement: "Network operations baseline", description: "A baseline of network operations is established and managed" },
      { id: "DE.CM-1", requirement: "Network monitoring", description: "The network is monitored for potential cybersecurity events" },
      { id: "DE.DP-1", requirement: "Roles and responsibilities", description: "Detection roles and responsibilities are well defined" }
    ],
    "Respond": [
      { id: "RS.RP-1", requirement: "Response plan executed", description: "Response plan is executed during or after a cybersecurity incident" },
      { id: "RS.CO-1", requirement: "Personnel know their roles", description: "Personnel know their roles and order of operations when responding" },
      { id: "RS.AN-1", requirement: "Investigations support", description: "Notifications from detection systems are investigated" }
    ]
  });

  const [compliance, setCompliance] = useState({});
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    // Load saved compliance status
    const savedCompliance = localStorage.getItem('compliance');
    if (savedCompliance) {
      setCompliance(JSON.parse(savedCompliance));
    }

    // Check for missing requirements
    const checkCompliance = () => {
      const newAlerts = [];
      Object.entries(nistFramework).forEach(([category, requirements]) => {
        requirements.forEach(req => {
          if (!compliance[req.id] || !compliance[req.id].status) {
            newAlerts.push({
              id: req.id,
              message: `Missing compliance for ${req.requirement}`,
              category
            });
          }
        });
      });
      setAlerts(newAlerts);
    };

    checkCompliance();
  }, [nistFramework, compliance]);

  const handleStatusChange = (reqId, status, evidence) => {
    const newCompliance = {
      ...compliance,
      [reqId]: {
        status,
        evidence,
        lastUpdated: new Date().toISOString()
      }
    };
    setCompliance(newCompliance);
    localStorage.setItem('compliance', JSON.stringify(newCompliance));
  };

  const calculateProgress = (category) => {
    const requirements = nistFramework[category];
    const completed = requirements.filter(req => compliance[req.id]?.status === 'compliant').length;
    return Math.round((completed / requirements.length) * 100);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'compliant':
        return 'bg-green-100 text-green-800';
      case 'partial':
        return 'bg-yellow-100 text-yellow-800';
      case 'non-compliant':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Overview */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <ClipboardCheck className="h-6 w-6 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-900">NIST Cybersecurity Framework Compliance</h2>
          </div>
        </div>

        {/* Progress Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {Object.keys(nistFramework).map((category) => (
            <div key={category} className="bg-gray-50 rounded-lg p-4">
              <h3 className="text-sm font-medium text-gray-700 mb-2">{category}</h3>
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="h-2 bg-gray-200 rounded-full">
                    <div
                      className="h-2 bg-blue-600 rounded-full"
                      style={{ width: `${calculateProgress(category)}%` }}
                    />
                  </div>
                </div>
                <span className="ml-2 text-sm font-medium text-gray-900">
                  {calculateProgress(category)}%
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Alerts */}
        {alerts.length > 0 && (
          <div className="mb-6">
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
              <div className="flex items-center">
                <AlertTriangle className="h-5 w-5 text-yellow-400 mr-2" />
                <p className="text-sm text-yellow-700">
                  {alerts.length} compliance items require attention
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Detailed Checklist */}
      {Object.entries(nistFramework).map(([category, requirements]) => (
        <div key={category} className="bg-white rounded-lg shadow">
          <div className="p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">{category}</h3>
            <div className="space-y-4">
              {requirements.map((req) => (
                <div key={req.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium text-gray-500">{req.id}</span>
                      <h4 className="text-base font-medium text-gray-900">{req.requirement}</h4>
                    </div>
                    <select
                      value={compliance[req.id]?.status || ''}
                      onChange={(e) => handleStatusChange(req.id, e.target.value, compliance[req.id]?.evidence)}
                      className={`rounded-md text-sm ${getStatusColor(compliance[req.id]?.status)}`}
                    >
                      <option value="">Select Status</option>
                      <option value="compliant">Compliant</option>
                      <option value="partial">Partially Compliant</option>
                      <option value="non-compliant">Non-Compliant</option>
                    </select>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{req.description}</p>
                  {compliance[req.id]?.status && (
                    <div className="mt-2">
                      <textarea
                        placeholder="Add evidence or notes for compliance..."
                        value={compliance[req.id]?.evidence || ''}
                        onChange={(e) => handleStatusChange(req.id, compliance[req.id].status, e.target.value)}
                        className="w-full text-sm border rounded-md p-2"
                        rows="2"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Last updated: {compliance[req.id]?.lastUpdated ? new Date(compliance[req.id].lastUpdated).toLocaleString() : 'Never'}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ComplianceChecklist;