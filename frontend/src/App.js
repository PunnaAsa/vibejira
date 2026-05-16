import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import NetworkTopology from './components/NetworkTopology';
import { CContainer } from '@coreui/react';

const TABS = [
  { id: 'dashboard', label: 'JIRA Dashboard' },
  { id: 'network', label: 'L3 Network Topology' },
];

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <CContainer className="mt-4">
      <div style={{ display: 'flex', gap: 0, marginBottom: 20 }}>
        {TABS.map(t => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            style={{
              padding: '10px 24px',
              border: '1px solid #cbd5e0',
              borderBottom: activeTab === t.id ? '2px solid #3182ce' : '1px solid #cbd5e0',
              background: activeTab === t.id ? '#ebf8ff' : '#fff',
              color: activeTab === t.id ? '#2b6cb0' : '#4a5568',
              fontWeight: activeTab === t.id ? 700 : 400,
              cursor: 'pointer',
              fontSize: 14,
              borderRadius: t.id === 'dashboard' ? '8px 0 0 0' : '0 8px 0 0',
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {activeTab === 'dashboard' && <Dashboard />}
      {activeTab === 'network' && <NetworkTopology />}
    </CContainer>
  );
}

export default App;
